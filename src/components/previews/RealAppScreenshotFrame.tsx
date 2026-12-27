import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Maximize2, X } from "lucide-react";

export interface RealScreenshotMeta {
  slug: "salevix-one" | "grainvix" | "retailvix-pos" | "pestvix";
  title: string;
  windowLabel: string;
  badgeText: string;
  imageSrc: string;
  logoSrc: string;
  alt: string;
  caption: string;
}

export const REAL_APP_SCREENSHOTS: Record<
  RealScreenshotMeta["slug"],
  RealScreenshotMeta
> = {
  "salevix-one": {
    slug: "salevix-one",
    title: "Salevix ONE",
    windowLabel: "Salevix ONE — Retail Management System",
    badgeText: "Full HD · Original UI",
    imageSrc: "/assets/aistudio/Screenshot__2687__da60a25e.png",
    logoSrc: "/assets/logos/salevix-one-mark.png",
    alt: "Original SaleVix ONE splash screen for Retail Management System showing local services loading indicator",
    caption: "Original SaleVix ONE desktop application startup splash screen",
  },
  "retailvix-pos": {
    slug: "retailvix-pos",
    title: "Retailvix POS",
    windowLabel: "RetailVix — Retail Edition Workspace",
    badgeText: "Full HD · Original UI",
    imageSrc: "/assets/screenshots/retailvix-app.png",
    logoSrc: "/assets/logos/retailvix-mark.png",
    alt: "Original RetailVix Retail Edition desktop application startup screen",
    caption: "Original RetailVix Retail Edition desktop application screen",
  },
  grainvix: {
    slug: "grainvix",
    title: "Grainvix",
    windowLabel: "GrainVix — Galla Mandi Software",
    badgeText: "Full HD · Original UI",
    imageSrc: "/assets/screenshots/grainvix-app.jpg",
    logoSrc: "/assets/logos/grainvix-mark.png",
    alt: "Original GrainVix galla mandi desktop software screen showing version 1.3.2",
    caption: "Original GrainVix Software (v1.3.2) for galla mandi shops",
  },
  pestvix: {
    slug: "pestvix",
    title: "PestVix",
    windowLabel: "Pestvix ERP — Pest Control & Pesticide Software",
    badgeText: "Full HD · Original UI",
    imageSrc: "/assets/aistudio/WhatsApp_Image_2026-12-25_at_6.03.36_PM_e1625cbf.jpg",
    logoSrc: "/assets/logos/pestvix-mark.png",
    alt: "Original Pestvix ERP (Version 2.4.1) desktop software startup screen",
    caption: "Original Pestvix ERP (v2.4.1) — Pest Control Management, Simplified.",
  },
};

export function hasRealScreenshot(
  slug: string,
): slug is RealScreenshotMeta["slug"] {
  return slug in REAL_APP_SCREENSHOTS;
}

interface RealAppScreenshotFrameProps {
  meta: RealScreenshotMeta;
  showCaption?: boolean;
  priority?: boolean;
}

export function RealAppScreenshotFrame({
  meta,
  showCaption = true,
  priority = false,
}: RealAppScreenshotFrameProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) {
      return;
    }
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxOpen(false);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxOpen]);

  const mediaBg =
    meta.slug === "grainvix"
      ? "bg-[#FDFDF1]"
      : meta.slug === "salevix-one"
        ? "bg-[#020C16]"
        : meta.slug === "retailvix-pos"
          ? "bg-[#092136]"
          : "bg-[#F4F7F9]";

  return (
    <>
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-[0_14px_38px_-22px_rgba(15,34,54,0.22)] dark:border-[#24344B] dark:bg-[#0E1726] dark:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.72)]">
        {/* Clean Minimal Window Chrome */}
        <div className="flex items-center justify-between gap-3 border-b border-[#DCE3EB] bg-[#F1F5F9] px-4 py-2.5 dark:border-[#1E2D42] dark:bg-[#131F32]">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={meta.logoSrc}
              alt=""
              className="h-5 w-5 shrink-0 rounded bg-white p-0.5 object-contain"
            />
            <span className="truncate text-[12.5px] font-semibold text-[#0F2236] dark:text-[#E2E8F0]">
              {meta.windowLabel}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`View ${meta.title} screenshot in Full HD`}
            className="inline-flex shrink-0 items-center gap-1.5 rounded border border-[#CBD5E1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F2236] transition-colors hover:border-[#205F92] hover:text-[#205F92] dark:border-[#2A3C54] dark:bg-[#0B1320] dark:text-[#CBD5E1] dark:hover:border-[#5EC1DF] dark:hover:text-[#5EC1DF]"
          >
            <Maximize2 className="h-3 w-3" />
            <span>Full HD</span>
          </button>
        </div>

        {/* Exact Aspect-Preserved Cropped Full HD Image */}
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label={`Expand ${meta.title} screenshot`}
          className={`group relative flex flex-1 w-full items-center justify-center overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2CC5D2] ${mediaBg}`}
        >
          <img
            src={meta.imageSrc}
            alt={meta.alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </button>

        {showCaption && (
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE3EB] bg-[#F8FAFC] px-4 py-2 text-[11.5px] text-[#5B7083] dark:border-[#1E2D42] dark:bg-[#0B1320] dark:text-[#94A3B8]">
            <span>{meta.caption}</span>
            <span className="font-mono text-[11px] text-[#205F92] dark:text-[#5EC1DF]">
              {meta.badgeText}
            </span>
          </div>
        )}
      </div>

      {/* Full HD Lightbox Modal (portaled to body so parent transforms never clip it) */}
      {lightboxOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${meta.title} Full HD screenshot`}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#040B14]/92 p-4 backdrop-blur-sm sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-[1440px] flex-col overflow-hidden rounded-xl border border-white/15 bg-[#0A1624] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-4 py-3 text-white sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src={meta.logoSrc}
                    alt=""
                    className="h-6 w-6 shrink-0 rounded bg-white p-0.5 object-contain"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold">
                      {meta.windowLabel}
                    </p>
                    <p className="truncate text-[11.5px] text-[#94A3B8]">
                      {meta.caption}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close Full HD preview"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex items-center justify-center overflow-auto bg-[#040B14] p-2 sm:p-4">
                <img
                  src={meta.imageSrc}
                  alt={meta.alt}
                  className="max-h-[80vh] w-auto max-w-full rounded object-contain"
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
