import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Mail,
  X,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { SiteLayout } from "../components/SiteLayout";
import { AnyvixPreview } from "../components/previews/ProductPreviews";
import {
  REAL_APP_SCREENSHOTS,
  RealAppScreenshotFrame,
} from "../components/previews/RealAppScreenshotFrame";
import { COMPANY, PRODUCTS, type ProductSlug } from "../data/siteData";
import { getProductBySlug } from "../lib/siteLogic";
import { NotFoundPage } from "./NotFoundPage";

interface WindowsDownloadInfo {
  installerFile: string;
  requirements: string;
  packageNote: string;
  releaseUrl?: string;
}

const WINDOWS_DOWNLOADS: Record<ProductSlug, WindowsDownloadInfo> = {
  "salevix-one": {
    installerFile: "Salevix-ONE-Setup-0.9.63-x64.exe",
    releaseUrl: "https://github.com/twinsoftlab/twinsoftlab.github.io/releases/download/v0.9.63/Salevix-ONE-Setup-0.9.63-x64.exe",
    requirements: "Windows 10 / 11 · 64-bit · Offline-first desktop app",
    packageNote:
      "Complete retail ERP with barcode POS billing, inventory, ledgers, and staff controls.",
  },
  grainvix: {
    installerFile: "GrainVix-Setup-1.3.1.exe",
    releaseUrl: "https://github.com/twinsoftlab/twinsoftlab.github.io/releases/download/v1.3.1/GrainVix-Setup-1.3.1.exe",
    requirements: "Windows 10 / 11 · 64-bit · Version 1.3.2",
    packageNote:
      "Galla mandi desktop suite for arrivals, deals, commissions, and daily market sheets.",
  },
  anyvix: {
    installerFile: "AnyVixSetup-win-x64-0.2.0.0.exe",
    releaseUrl: "https://github.com/twinsoftlab/twinsoftlab.github.io/releases/download/anyvix-v0.2.0.0/AnyVixSetup-win-x64-0.2.0.0.exe",
    requirements: "Windows 10 / 11 · 64-bit · Remote support client",
    packageNote:
      "Encrypted remote desktop connections for retail counters, branches, and office PCs.",
  },
  "retailvix-pos": {
    installerFile: "RetailvixPOS-Setup-x64.exe",
    requirements: "Windows 10 / 11 · 64-bit · Thermal printer & scanner ready",
    packageNote:
      "Dedicated point-of-sale checkout app with split payments and shift closings.",
  },
  pestvix: {
    installerFile: "PestvixERP-2.4.1-Setup-x64.exe",
    requirements: "Windows 10 / 11 · 64-bit · Version 2.4.1",
    packageNote:
      "Pesticide and pest control ERP with batch numbers, expiry alerts, and farmer credit.",
  },
};

function WindowsIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M3 5.5 10.6 4.4v7.2H3V5.5Zm8.6-1.25L21 2.9v8.7h-9.4V4.25ZM3 12.6h7.6v7.2L3 18.7v-6.1Zm8.6 0H21v8.7l-9.4-1.35V12.6Z" />
    </svg>
  );
}

function renderPreview(slug: ProductSlug) {
  switch (slug) {
    case "salevix-one":
      return (
        <RealAppScreenshotFrame
          meta={REAL_APP_SCREENSHOTS["salevix-one"]}
          priority
        />
      );
    case "grainvix":
      return (
        <RealAppScreenshotFrame meta={REAL_APP_SCREENSHOTS.grainvix} priority />
      );
    case "anyvix":
      return <AnyvixPreview />;
    case "retailvix-pos":
      return (
        <RealAppScreenshotFrame
          meta={REAL_APP_SCREENSHOTS["retailvix-pos"]}
          priority
        />
      );
    case "pestvix":
      return (
        <RealAppScreenshotFrame meta={REAL_APP_SCREENSHOTS.pestvix} priority />
      );
  }
}

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);
  const [downloadOpen, setDownloadOpen] = useState(false);

  useEffect(() => {
    setDownloadOpen(false);
  }, [slug]);

  useEffect(() => {
    if (!downloadOpen) {
      return;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDownloadOpen(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [downloadOpen]);

  if (!product) {
    return <NotFoundPage />;
  }

  const downloadInfo = WINDOWS_DOWNLOADS[product.slug];
  const otherProducts = PRODUCTS.filter((item) => item.slug !== product.slug);

  return (
    <SiteLayout pageTitle={`${product.name} | TwinSoft Lab`}>
      {/* Product Hero */}
      <section className="border-b border-[#D6E1EA] bg-white dark:border-white/[0.08] dark:bg-[#061224]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 2xl:max-w-[1560px]">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#50697D] transition-colors hover:text-[#102F4C] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" />
            All products
          </Link>

          <div className="mt-8 grid gap-12 xl:grid-cols-[0.82fr_1.18fr] xl:items-center xl:gap-14">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
                {product.number} · {product.label} · {product.platform}
              </p>
              <div className="mt-4 flex items-center gap-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[12px] border border-[#D6E1EA] bg-[#F7FAFC] p-2 dark:border-white/15 dark:bg-white">
                  <img
                    src={product.logoMarkUrl}
                    alt={`${product.name} logo`}
                    className="h-full w-full object-contain"
                  />
                </span>
                <h1 className="text-[clamp(2.4rem,4.2vw,4.1rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#102F4C] dark:text-[#F8FAFC]">
                  {product.name}
                </h1>
              </div>
              <p className="mt-3 text-[20px] font-medium tracking-[-0.02em] text-[#24658F] dark:text-[#7DD3FC]">
                {product.shortTagline}
              </p>
              <p className="mt-5 max-w-[540px] text-[16px] leading-7 text-[#50697D] dark:text-[#94A3B8]">
                {product.longDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={`/contact?product=${product.slug}`}
                  className="inline-flex items-center gap-2 rounded-[3px] bg-[#12395C] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1B4D73] dark:bg-[#38BDF8] dark:text-[#031120] dark:hover:bg-[#7DD3FC]"
                >
                  Ask about {product.name}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#capabilities"
                  className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#BCCCD8] px-5 py-3.5 text-[14px] font-semibold text-[#102F4C] transition-colors hover:bg-[#F2F9FB] dark:border-white/[0.15] dark:text-[#F8FAFC] dark:hover:bg-white/[0.06]"
                >
                  Review capabilities
                </a>
              </div>

              {/* Dedicated per-product Download for Windows action directly below Ask about CTA */}
              <div className="mt-4 flex flex-col items-start gap-2">
                {downloadInfo.releaseUrl ? (
                  <a
                    href={downloadInfo.releaseUrl}
                    download={downloadInfo.installerFile}
                    className="group inline-flex items-center gap-2.5 rounded-[3px] border border-[#12395C]/25 bg-[#F2F7FA] px-5 py-3 text-[14px] font-semibold text-[#102F4C] transition-colors hover:border-[#227996] hover:bg-[#E7F3F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#227996] dark:border-[#38BDF8]/35 dark:bg-[#0D223C] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8] dark:hover:bg-[#122D4E]"
                  >
                    <WindowsIcon className="h-4 w-4 shrink-0 text-[#0078D4] dark:text-[#38BDF8]" />
                    <span className="whitespace-nowrap">
                      Download for Windows
                    </span>
                    <Download className="h-4 w-4 shrink-0 text-[#227996] transition-transform duration-150 group-hover:translate-y-0.5 dark:text-[#7DD3FC]" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDownloadOpen(true)}
                    className="group inline-flex items-center gap-2.5 rounded-[3px] border border-[#12395C]/25 bg-[#F2F7FA] px-5 py-3 text-[14px] font-semibold text-[#102F4C] transition-colors hover:border-[#227996] hover:bg-[#E7F3F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#227996] dark:border-[#38BDF8]/35 dark:bg-[#0D223C] dark:text-[#F8FAFC] dark:hover:border-[#38BDF8] dark:hover:bg-[#122D4E]"
                  >
                    <WindowsIcon className="h-4 w-4 shrink-0 text-[#0078D4] dark:text-[#38BDF8]" />
                    <span className="whitespace-nowrap">
                      Download for Windows
                    </span>
                    <Download className="h-4 w-4 shrink-0 text-[#227996] transition-transform duration-150 group-hover:translate-y-0.5 dark:text-[#7DD3FC]" />
                  </button>
                )}
                <p className="text-[12px] text-[#50697D] dark:text-[#94A3B8]">
                  {downloadInfo.requirements}
                </p>
              </div>
            </div>

            <div>{renderPreview(product.slug)}</div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section
        id="capabilities"
        className="scroll-mt-20 border-b border-[#D6E1EA] bg-[#F4F7FA] dark:border-white/[0.08] dark:bg-[#040B18]"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 2xl:max-w-[1560px]">
          <div className="mb-10 max-w-[680px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
              Capabilities
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,2.8vw,2.6rem)] font-semibold tracking-[-0.035em] text-[#102F4C] dark:text-[#F8FAFC]">
              What {product.name} handles every day.
            </h2>
          </div>

          <div className="grid gap-x-10 gap-y-2 md:grid-cols-2 lg:grid-cols-3">
            {product.capabilities.map((cap) => (
              <article
                key={cap.id}
                className="flex flex-col border-t border-[#12395C] py-7 dark:border-[#38BDF8]/45"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[12px] font-medium text-[#227996] dark:text-[#38BDF8]">
                    {cap.number}
                  </span>
                  <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#102F4C] dark:text-[#F8FAFC]">
                    {cap.title}
                  </h3>
                </div>
                <p className="mt-3 text-[14px] leading-6 text-[#50697D] dark:text-[#94A3B8]">
                  {cap.description}
                </p>
                <ul className="mt-5 space-y-1.5 text-[13px] text-[#2D485D] dark:text-[#CBD5E1]">
                  {cap.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center gap-2">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#227996] dark:text-[#22D3EE]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow + Ideal For */}
      <section className="border-b border-[#D6E1EA] bg-white dark:border-white/[0.08] dark:bg-[#061224]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12 2xl:max-w-[1560px]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
              Workflow
            </p>
            <h2 className="mt-3 text-[clamp(1.8rem,2.6vw,2.4rem)] font-semibold tracking-[-0.035em] text-[#102F4C] dark:text-[#F8FAFC]">
              How it fits your day.
            </h2>
            <ol className="mt-8 divide-y divide-[#D6E1EA] border-y border-[#D6E1EA] dark:divide-white/[0.08] dark:border-white/[0.08]">
              {product.workflow.map((item) => (
                <li
                  key={item.step}
                  className="grid gap-3 py-5 sm:grid-cols-[56px_1fr] sm:items-start"
                >
                  <span className="font-mono text-[13px] font-medium text-[#227996] dark:text-[#38BDF8]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#102F4C] dark:text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[14px] leading-6 text-[#50697D] dark:text-[#94A3B8]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-[6px] border border-[#D6E1EA] bg-[#F7FAFC] p-6 dark:border-white/[0.1] dark:bg-[#0B1B33]/75 sm:p-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
              Ideal environments
            </p>
            <h2 className="mt-3 text-[22px] font-semibold tracking-[-0.025em] text-[#102F4C] dark:text-[#F8FAFC]">
              Built for teams like yours.
            </h2>
            <ul className="mt-6 divide-y divide-[#DDE7EE] dark:divide-white/[0.08]">
              {product.idealFor.map((entry) => (
                <li
                  key={entry}
                  className="py-3 text-[14px] font-medium text-[#2D485D] dark:text-[#CBD5E1]"
                >
                  {entry}
                </li>
              ))}
            </ul>
            <Link
              to={`/contact?product=${product.slug}`}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#12395C] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1B4D73] dark:bg-[#38BDF8] dark:text-[#031120] dark:hover:bg-[#7DD3FC]"
            >
              Send an inquiry about {product.name}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Sibling Products */}
      <section className="bg-[#F4F7FA] dark:bg-[#040B18]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 2xl:max-w-[1560px]">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="text-[24px] font-semibold tracking-[-0.03em] text-[#102F4C] dark:text-[#F8FAFC]">
              Other software from TwinSoft Lab
            </h2>
            <Link
              to="/products"
              className="text-[14px] font-semibold text-[#227996] hover:text-[#102F4C] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
            >
              View all
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {otherProducts.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="group flex flex-col justify-between rounded-[4px] border border-[#D6E1EA] bg-white p-6 transition-colors hover:border-[#24658F] dark:border-white/[0.1] dark:bg-[#071326] dark:hover:border-[#38BDF8]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-mono text-[11px] font-medium text-[#227996] dark:text-[#38BDF8]">
                      {item.number} · {item.label}
                    </p>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[7px] border border-[#E1EAF0] bg-[#F7FAFC] p-1 dark:border-white/15 dark:bg-white">
                      <img
                        src={item.logoMarkUrl}
                        alt={`${item.name} logo`}
                        className="h-full w-full object-contain"
                      />
                    </span>
                  </div>
                  <h3 className="mt-3 text-[20px] font-semibold text-[#102F4C] group-hover:text-[#24658F] dark:text-[#F8FAFC] dark:group-hover:text-[#38BDF8]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-6 text-[#50697D] dark:text-[#94A3B8]">
                    {item.summary}
                  </p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1 text-[13px] font-semibold text-[#12395C] dark:text-[#38BDF8]">
                  Explore {item.name}
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Product-specific Windows Installer Modal */}
      {downloadOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="windows-download-title"
            onClick={() => setDownloadOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040B14]/75 p-4 backdrop-blur-sm sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[480px] overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-2xl dark:border-[#24344B] dark:bg-[#0B1729]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-5 dark:border-white/[0.08]">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#D6E1EA] bg-[#F7FAFC] p-1.5 dark:border-white/15 dark:bg-white">
                    <img
                      src={product.logoMarkUrl}
                      alt={`${product.name} logo`}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <h2
                      id="windows-download-title"
                      className="truncate text-[17px] font-semibold tracking-[-0.015em] text-[#102F4C] dark:text-[#F8FAFC]"
                    >
                      Download {product.name}
                    </h2>
                    <p className="mt-0.5 flex items-center gap-1.5 text-[12.5px] text-[#50697D] dark:text-[#94A3B8]">
                      <WindowsIcon className="h-3.5 w-3.5 shrink-0 text-[#0078D4] dark:text-[#38BDF8]" />
                      <span>Windows Desktop Installer</span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setDownloadOpen(false)}
                  aria-label="Close download dialog"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#D6E1EA] text-[#50697D] transition-colors hover:bg-[#F1F5F9] hover:text-[#102F4C] dark:border-white/15 dark:text-[#94A3B8] dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="px-6 py-5">
                <p className="text-[14px] leading-6 text-[#3E586D] dark:text-[#CBD5E1]">
                  {downloadInfo.packageNote}
                </p>

                <dl className="mt-4 divide-y divide-[#E6ECF2] rounded-lg border border-[#DCE3EB] bg-[#F7FAFC] text-[13px] dark:divide-white/[0.08] dark:border-white/[0.1] dark:bg-[#071222]">
                  <div className="flex items-center justify-between gap-4 px-4 py-2.5">
                    <dt className="text-[#5B7083] dark:text-[#94A3B8]">
                      Package
                    </dt>
                    <dd className="truncate font-mono text-[12px] font-medium text-[#102F4C] dark:text-[#E2E8F0]">
                      {downloadInfo.installerFile}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 px-4 py-2.5">
                    <dt className="text-[#5B7083] dark:text-[#94A3B8]">
                      Platform
                    </dt>
                    <dd className="text-right font-medium text-[#102F4C] dark:text-[#E2E8F0]">
                      Windows 10 / 11 (64-bit)
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 text-[12.5px] leading-5 text-[#5B7083] dark:text-[#94A3B8]">
                  Direct setup files for {product.name} are shared by our team
                  so you receive the latest verified build and quick installation
                  help if needed.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    to={`/contact?product=${product.slug}`}
                    onClick={() => setDownloadOpen(false)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-[3px] bg-[#12395C] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1B4D73] whitespace-nowrap dark:bg-[#38BDF8] dark:text-[#031120] dark:hover:bg-[#7DD3FC]"
                  >
                    <span>Request {product.name} setup</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setDownloadOpen(false)}
                    className="rounded-[3px] border border-[#CBD5E1] px-4 py-2.5 text-[13.5px] font-semibold text-[#102F4C] transition-colors hover:bg-[#F1F5F9] dark:border-white/15 dark:text-[#E2E8F0] dark:hover:bg-white/[0.08]"
                  >
                    Close
                  </button>
                </div>

                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Windows installer request - ${product.name}`)}`}
                  className="mt-3.5 inline-flex items-center gap-1.5 text-[12px] font-medium text-[#227996] transition-colors hover:text-[#102F4C] dark:text-[#7DD3FC] dark:hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{COMPANY.email}</span>
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </SiteLayout>
  );
}
