import express, { type NextFunction, type Request, type Response } from "express";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { createServer as createViteServer } from "vite";
import { z } from "zod";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === "production";
const DATA_DIR = path.resolve(__dirname, ".data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");
const MAX_STORED_INQUIRIES = 1000;
const MAX_URL_LENGTH = 2048;
const MAX_TRACKED_IPS = 10_000;
const MIN_COMPRESS_BYTES = 1024;

const ALLOWED_TOPICS = [
  "Product inquiry",
  "Salevix ONE",
  "Grainvix",
  "Anyvix",
  "Retailvix POS",
  "PestVix",
  "Career inquiry",
  "Other",
] as const;

const BLOCKED_PATH_PATTERNS = [
  /\/\.(env|git|htaccess|htpasswd|ssh|aws|data|npmrc|dockerenv)\b/i,
  /\/(wp-admin|wp-login\.php|xmlrpc\.php|phpmyadmin|adminer|cgi-bin)\b/i,
  /\/(server\.ts|package\.json|package-lock\.json|bun\.lock|tsconfig\.json)\b/i,
];

function stripControlChars(value: string): string {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

const cleanText = (max: number) =>
  z
    .string()
    .transform((s) => stripControlChars(s).trim())
    .pipe(z.string().max(max));

const inquiryRequestSchema = z.object({
  senderName: cleanText(120).pipe(z.string().min(2, "Please enter your name.")),
  senderEmail: cleanText(180).pipe(
    z.string().email("Please enter a valid email address."),
  ),
  companyName: cleanText(160).optional().default(""),
  topic: z.enum(ALLOWED_TOPICS).default("Product inquiry"),
  location: cleanText(160).optional().default(""),
  message: cleanText(3000).pipe(
    z.string().min(10, "Please add a little more detail to your message."),
  ),
});

interface StoredInquiry {
  id: string;
  createdAt: string;
  senderName: string;
  senderEmail: string;
  companyName: string;
  topic: (typeof ALLOWED_TOPICS)[number];
  location: string;
  message: string;
}

interface RateBucket {
  count: number;
  resetAt: number;
}

function createRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  message: string;
}) {
  const buckets = new Map<string, RateBucket>();

  const timer = setInterval(() => {
    const now = Date.now();
    for (const [key, bucket] of buckets) {
      if (bucket.resetAt <= now) {
        buckets.delete(key);
      }
    }
  }, Math.min(options.windowMs, 5 * 60_000));
  timer.unref?.();

  return (req: Request, res: Response, next: NextFunction): void => {
    const ip = (req.ip || req.socket.remoteAddress || "unknown").slice(0, 128);
    const now = Date.now();
    let bucket = buckets.get(ip);

    if (!bucket || bucket.resetAt <= now) {
      if (!bucket && buckets.size >= MAX_TRACKED_IPS) {
        const oldestKey = buckets.keys().next().value;
        if (oldestKey) {
          buckets.delete(oldestKey);
        }
      }
      bucket = { count: 1, resetAt: now + options.windowMs };
      buckets.set(ip, bucket);
      next();
      return;
    }

    bucket.count += 1;
    if (bucket.count > options.maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
      res.setHeader("Retry-After", String(retryAfterSec));
      res.status(429).json({
        ok: false,
        error: options.message,
      });
      return;
    }

    next();
  };
}

function buildCspHeader(): string {
  const scriptSrc = isProduction
    ? "'self' 'unsafe-inline'"
    : "'self' 'unsafe-inline' 'unsafe-eval'";
  const connectSrc = isProduction
    ? "'self' https:"
    : "'self' ws: wss: http: https:";

  return [
    "default-src 'self'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src ${connectSrc}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self' https://aistudio.google.com https://*.google.com https://*.run.app",
  ].join("; ");
}

function applySecurityHeaders(req: Request, res: Response, next: NextFunction): void {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()",
  );
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  res.setHeader("X-DNS-Prefetch-Control", "off");
  res.setHeader("X-Permitted-Cross-Domain-Policies", "none");
  res.setHeader("Content-Security-Policy", buildCspHeader());

  const forwardedProto = req.headers["x-forwarded-proto"];
  if (isProduction || forwardedProto === "https") {
    res.setHeader(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains; preload",
    );
  }
  next();
}

function requestFirewall(req: Request, res: Response, next: NextFunction): void {
  const rawUrl = req.originalUrl || req.url || "";
  if (rawUrl.length > MAX_URL_LENGTH) {
    res.status(414).end("Request URI Too Long");
    return;
  }

  if (rawUrl.includes("\0") || rawUrl.toLowerCase().includes("%00")) {
    res.status(400).end("Bad Request");
    return;
  }

  let decodedPath = rawUrl.split("?")[0] || "/";
  try {
    decodedPath = decodeURIComponent(decodedPath);
  } catch {
    res.status(400).end("Bad Request");
    return;
  }

  if (decodedPath.includes("..") || decodedPath.includes("\\")) {
    res.status(403).end("Forbidden");
    return;
  }

  for (const pattern of BLOCKED_PATH_PATTERNS) {
    if (pattern.test(decodedPath)) {
      res.status(403).end("Forbidden");
      return;
    }
  }

  next();
}

function verifySameOriginForMutations(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (!["POST", "PUT", "PATCH", "DELETE"].includes(req.method)) {
    next();
    return;
  }
  const originHeader = req.headers.origin;
  if (!originHeader) {
    next();
    return;
  }
  const forwardedHost = req.headers["x-forwarded-host"];
  const rawHost = Array.isArray(forwardedHost)
    ? forwardedHost[0]
    : forwardedHost || req.headers.host || "";
  const expectedHost = rawHost.split(",")[0]?.trim().toLowerCase();

  try {
    const originHost = new URL(originHeader).host.toLowerCase();
    if (expectedHost && originHost !== expectedHost) {
      res.status(403).json({
        ok: false,
        error: "Request origin is not permitted.",
      });
      return;
    }
  } catch {
    res.status(403).json({
      ok: false,
      error: "Invalid request origin.",
    });
    return;
  }
  next();
}

function isCompressibleContentType(contentType: string): boolean {
  return /^(text\/|application\/(json|javascript|xml|x-javascript|manifest\+json)|image\/svg\+xml)/i.test(
    contentType,
  );
}

function responseCompression(req: Request, res: Response, next: NextFunction): void {
  if (req.method === "HEAD" || req.path.startsWith("/@vite")) {
    next();
    return;
  }
  const acceptEncoding = String(req.headers["accept-encoding"] || "");
  const supportsBr = /\bbr\b/i.test(acceptEncoding);
  const supportsGzip = /\bgzip\b/i.test(acceptEncoding);
  if (!supportsBr && !supportsGzip) {
    next();
    return;
  }

  const originalEnd = res.end.bind(res) as Response["end"];
  const chunks: Buffer[] = [];
  const originalWrite = res.write.bind(res) as Response["write"];
  let decided = false;
  let passthrough = false;

  const canCompress = (): boolean => {
    if (res.headersSent) {
      return false;
    }
    if (res.getHeader("Content-Encoding")) {
      return false;
    }
    const contentType = String(res.getHeader("Content-Type") || "");
    if (!contentType || !isCompressibleContentType(contentType)) {
      return false;
    }
    return true;
  };

  res.write = ((chunk: unknown, encodingOrCb?: unknown, cb?: unknown) => {
    if (passthrough) {
      return originalWrite(chunk as never, encodingOrCb as never, cb as never);
    }
    if (!decided) {
      decided = true;
      if (!canCompress()) {
        passthrough = true;
        return originalWrite(chunk as never, encodingOrCb as never, cb as never);
      }
    }
    if (chunk !== undefined && chunk !== null) {
      const buf = Buffer.isBuffer(chunk)
        ? chunk
        : Buffer.from(
            String(chunk),
            typeof encodingOrCb === "string" ? (encodingOrCb as BufferEncoding) : "utf8",
          );
      chunks.push(buf);
    }
    const callback = typeof encodingOrCb === "function" ? encodingOrCb : cb;
    if (typeof callback === "function") {
      (callback as () => void)();
    }
    return true;
  }) as Response["write"];

  res.end = ((chunk?: unknown, encodingOrCb?: unknown, cb?: unknown) => {
    if (passthrough) {
      return originalEnd(chunk as never, encodingOrCb as never, cb as never);
    }
    if (!decided) {
      decided = true;
      if (!canCompress()) {
        return originalEnd(chunk as never, encodingOrCb as never, cb as never);
      }
    }
    if (chunk !== undefined && chunk !== null && typeof chunk !== "function") {
      const buf = Buffer.isBuffer(chunk)
        ? chunk
        : Buffer.from(
            String(chunk),
            typeof encodingOrCb === "string" ? (encodingOrCb as BufferEncoding) : "utf8",
          );
      chunks.push(buf);
    }

    const rawBody = Buffer.concat(chunks);
    const finishCallback =
      typeof chunk === "function"
        ? chunk
        : typeof encodingOrCb === "function"
          ? encodingOrCb
          : cb;

    if (rawBody.length < MIN_COMPRESS_BYTES) {
      res.setHeader("Content-Length", String(rawBody.length));
      return originalEnd(rawBody, finishCallback as never);
    }

    res.setHeader("Vary", "Accept-Encoding");
    const onCompressed = (err: Error | null, compressed: Buffer) => {
      if (err || compressed.length >= rawBody.length) {
        res.removeHeader("Content-Encoding");
        res.setHeader("Content-Length", String(rawBody.length));
        originalEnd(rawBody, finishCallback as never);
        return;
      }
      res.setHeader("Content-Length", String(compressed.length));
      originalEnd(compressed, finishCallback as never);
    };

    if (supportsBr) {
      res.setHeader("Content-Encoding", "br");
      zlib.brotliCompress(
        rawBody,
        {
          params: {
            [zlib.constants.BROTLI_PARAM_QUALITY]: 4,
          },
        },
        onCompressed,
      );
    } else {
      res.setHeader("Content-Encoding", "gzip");
      zlib.gzip(rawBody, { level: 6 }, onCompressed);
    }
    return res;
  }) as Response["end"];

  next();
}

function readInquiries(): StoredInquiry[] {
  try {
    if (!fs.existsSync(INQUIRIES_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(INQUIRIES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredInquiry[]) : [];
  } catch {
    return [];
  }
}

function saveInquiry(entry: StoredInquiry): void {
  fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  const existing = readInquiries();
  existing.push(entry);
  const trimmed =
    existing.length > MAX_STORED_INQUIRIES
      ? existing.slice(existing.length - MAX_STORED_INQUIRIES)
      : existing;
  const tmpFile = `${INQUIRIES_FILE}.${crypto.randomUUID()}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(trimmed, null, 2), {
    encoding: "utf8",
    mode: 0o600,
  });
  fs.renameSync(tmpFile, INQUIRIES_FILE);
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  app.use(applySecurityHeaders);
  app.use(requestFirewall);
  app.use(responseCompression);

  app.use(express.json({ limit: "24kb", strict: true }));

  const apiRateLimiter = createRateLimiter({
    windowMs: 60_000,
    maxRequests: 120,
    message: "Too many requests. Please wait a moment and try again.",
  });

  const inquiryRateLimiter = createRateLimiter({
    windowMs: 15 * 60_000,
    maxRequests: 10,
    message: "Too many inquiries sent recently. Please try again in 15 minutes.",
  });

  app.use("/api", apiRateLimiter);
  app.use("/api", verifySameOriginForMutations);

  app.get("/api/health", (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.json({ ok: true });
  });

  app.post("/api/inquiries", inquiryRateLimiter, (req, res) => {
    const parsed = inquiryRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      res.status(400).json({
        ok: false,
        error: firstIssue?.message ?? "Please review your inquiry fields.",
      });
      return;
    }

    const record: StoredInquiry = {
      id: `INQ-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      senderName: parsed.data.senderName,
      senderEmail: parsed.data.senderEmail,
      companyName: parsed.data.companyName,
      topic: parsed.data.topic,
      location: parsed.data.location,
      message: parsed.data.message,
    };

    try {
      saveInquiry(record);
      res.setHeader("Cache-Control", "no-store");
      res.status(201).json({
        ok: true,
        id: record.id,
        createdAt: record.createdAt,
        topic: record.topic,
      });
    } catch {
      res.status(500).json({
        ok: false,
        error:
          "Unable to record your inquiry right now. Please email twinsoftlab@gmail.com.",
      });
    }
  });

  app.use("/api", (_req, res) => {
    res.status(404).json({ ok: false, error: "Not found." });
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, "dist");
    app.use(
      express.static(distDir, {
        etag: true,
        lastModified: true,
        setHeaders(res, filePath) {
          const normalized = filePath.replace(/\\/g, "/");
          if (normalized.endsWith(".html")) {
            res.setHeader("Cache-Control", "no-cache");
          } else if (
            /\/assets\/.+-[A-Za-z0-9_-]{6,}\.(js|css|woff2?|png|jpe?g|webp|svg)$/i.test(
              normalized,
            )
          ) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          } else if (
            /\.(png|jpe?g|webp|svg|ico|woff2?)$/i.test(normalized)
          ) {
            res.setHeader(
              "Cache-Control",
              "public, max-age=2592000, stale-while-revalidate=86400",
            );
          }
        },
      }),
    );

    app.get("*", (_req, res) => {
      res.setHeader("Cache-Control", "no-cache");
      res.sendFile(path.join(distDir, "index.html"));
    });
  } else {
    // Allow browser caching of static public assets on slow dev connections
    app.use((req, res, next) => {
      if (/\.(png|jpe?g|webp|ico|woff2?)$/i.test(req.path)) {
        res.setHeader("Cache-Control", "public, max-age=3600");
      }
      next();
    });

    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  }

  // Handle malformed JSON & unexpected errors safely without exposing stack traces
  app.use(
    (err: Error & { status?: number; type?: string }, _req: Request, res: Response, _next: NextFunction) => {
      if (err.type === "entity.parse.failed" || err.status === 400) {
        res.status(400).json({ ok: false, error: "Invalid JSON request body." });
        return;
      }
      if (err.type === "entity.too.large" || err.status === 413) {
        res.status(413).json({ ok: false, error: "Request payload is too large." });
        return;
      }
      if (!res.headersSent) {
        res.status(500).json({ ok: false, error: "Request could not be processed." });
      }
    },
  );

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TwinSoft Lab server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
