import { useId } from "react";

interface BrandMarkProps {
  className?: string;
  variant?: "default" | "crystal";
}

/**
 * Exact vector reconstruction of the original TwinSoft Lab overlapping logo mark
 * sampled directly from the source artwork (#123457, #205F92, #38A8CD, 700x400 ratio).
 * Eliminates JPEG white-fringe artifacts and guarantees razor-smooth edges at any DPI.
 */
export function BrandMark({
  className = "h-8 w-auto",
}: BrandMarkProps) {
  const uid = useId().replace(/:/g, "");
  const clipId = `tsl-mark-clip-${uid}`;

  return (
    <svg
      viewBox="0 0 700 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="0" y="0" width="700" height="400" rx="54" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {/* Left rounded shape (deep navy) */}
        <path
          d="M0 0 H350 A117 117 0 0 1 467 117 V283 A117 117 0 0 1 350 400 H0 Z"
          fill="#123457"
        />
        {/* Right rounded shape (cyan) */}
        <path
          d="M700 0 H350 A117 117 0 0 0 233 117 V283 A117 117 0 0 0 350 400 H700 Z"
          fill="#38A8CD"
        />
        {/* Center overlapping capsule (steel blue) */}
        <rect x="233" y="0" width="234" height="400" rx="117" fill="#205F92" />
      </g>
    </svg>
  );
}

interface BrandLockupProps {
  tone?: "dark" | "light";
  size?: "md" | "lg";
  className?: string;
}

export function BrandLockup({
  tone = "dark",
  size = "md",
  className = "",
}: BrandLockupProps) {
  const isDark = tone === "dark";
  const markSize =
    size === "lg"
      ? "h-[96px] w-auto sm:h-[108px] 2xl:h-[124px]"
      : "h-[82px] w-auto sm:h-[92px]";
  const textSize =
    size === "lg"
      ? "mt-3.5 text-[30px] sm:text-[34px] 2xl:text-[38px]"
      : "mt-3 text-[26px] sm:text-[30px]";

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none ${className}`}
      role="img"
      aria-label="TwinSoft Lab"
    >
      <BrandMark variant="default" className={`relative z-10 ${markSize}`} />
      <div
        className={`relative z-10 ${textSize} leading-none tracking-[-0.03em] ${
          isDark ? "text-[#F8FAFC]" : "text-[#102F4C]"
        }`}
      >
        <strong className="font-bold">TwinSoft</strong>{" "}
        <span className={`font-normal ${isDark ? "text-[#CBD5E1]" : "text-[#2D485D]"}`}>
          Lab
        </span>
      </div>
    </div>
  );
}
