import { Database, Lock, RefreshCw, ShieldCheck, WifiOff } from "lucide-react";

const NODES = [
  {
    id: "encrypt",
    label: "Encrypted",
    position: "top-4 left-4 sm:top-6 sm:left-6",
    Icon: Lock,
  },
  {
    id: "access",
    label: "Access Control",
    position: "top-4 right-4 sm:top-6 sm:right-6",
    Icon: ShieldCheck,
  },
  {
    id: "backups",
    label: "Auto Backups",
    position: "bottom-4 left-4 sm:bottom-6 sm:left-6",
    Icon: Database,
  },
  {
    id: "offline",
    label: "Offline Ready",
    position: "bottom-4 right-4 sm:bottom-6 sm:right-6",
    Icon: WifiOff,
  },
];

export function SecurityDiagram() {
  return (
    <div className="glass-panel relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl p-6 sm:min-h-[360px]">
      {/* Volumetric center halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,165,233,0.12)_0%,rgba(37,99,235,0.06)_40%,transparent_72%)] dark:bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.16)_0%,rgba(59,130,246,0.09)_38%,rgba(4,11,24,0)_72%)]"
      />

      {/* Precision SVG rings & node connectors */}
      <svg
        viewBox="0 0 480 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tsl-sec-line" x1="0" y1="0" x2="480" y2="340" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0284C7" stopOpacity="0.48" />
            <stop offset="0.5" stopColor="#22D3EE" stopOpacity="0.3" />
            <stop offset="1" stopColor="#2563EB" stopOpacity="0.48" />
          </linearGradient>
        </defs>

        <circle cx="240" cy="170" r="126" className="stroke-[#94A3B8]/35 dark:stroke-[#94A3B8]/[0.14]" strokeDasharray="4 6" />
        <circle cx="240" cy="170" r="88" stroke="url(#tsl-sec-line)" strokeWidth="1.2" />
        <circle cx="240" cy="170" r="52" className="stroke-[#0284C7]/25 dark:stroke-[#22D3EE]/[0.28]" strokeWidth="1" />

        {/* Connectors to 4 outer nodes */}
        <path d="M96 76 L190 138" className="stroke-[#0284C7]/30 dark:stroke-[#38BDF8]/[0.32]" strokeWidth="1.25" />
        <path d="M384 76 L290 138" className="stroke-[#0284C7]/30 dark:stroke-[#38BDF8]/[0.32]" strokeWidth="1.25" />
        <path d="M96 264 L190 202" className="stroke-[#0284C7]/30 dark:stroke-[#38BDF8]/[0.32]" strokeWidth="1.25" />
        <path d="M384 264 L290 202" className="stroke-[#0284C7]/30 dark:stroke-[#38BDF8]/[0.32]" strokeWidth="1.25" />

        <circle cx="190" cy="138" r="3" fill="#0891B2" />
        <circle cx="290" cy="138" r="3" fill="#0284C7" />
        <circle cx="190" cy="202" r="3" fill="#2563EB" />
        <circle cx="290" cy="202" r="3" fill="#0891B2" />
      </svg>

      {/* 4 Peripheral Architecture Nodes */}
      {NODES.map(({ id, label, position, Icon }) => (
        <div
          key={id}
          className={`absolute ${position} flex items-center gap-2 rounded-lg border border-[#D6E1EA] bg-white/95 px-3 py-2 shadow-sm backdrop-blur-md dark:border-white/[0.1] dark:bg-[#071326]/90 dark:shadow-lg`}
        >
          <Icon className="h-3.5 w-3.5 shrink-0 text-[#0284C7] dark:text-[#38BDF8]" />
          <span className="whitespace-nowrap text-[12px] font-medium text-[#0C243B] dark:text-[#E2E8F0]">
            {label}
          </span>
        </div>
      ))}

      {/* Central Shield Core */}
      <div className="relative z-10 flex flex-col items-center justify-center rounded-2xl border border-[#0284C7]/30 bg-white/95 px-6 py-5 shadow-[0_18px_46px_-18px_rgba(2,132,199,0.28)] dark:border-[#22D3EE]/35 dark:bg-[#07162C]/92 dark:shadow-[0_0_50px_-10px_rgba(34,211,238,0.42)]">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#E0F2FE] via-[#ECFEFF] to-[#DBEAFE] ring-1 ring-[#0284C7]/30 dark:from-[#38BDF8]/25 dark:via-[#22D3EE]/20 dark:to-[#3B82F6]/25 dark:ring-[#38BDF8]/40">
          <ShieldCheck className="h-6 w-6 text-[#0284C7] dark:text-[#67E8F9]" />
        </div>
        <p className="mt-3 text-[13px] font-semibold tracking-[-0.01em] text-[#0C243B] dark:text-[#F8FAFC]">
          Protected Core
        </p>
        <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-[#475569] dark:text-[#94A3B8]">
          <RefreshCw className="h-3 w-3 text-[#0284C7] dark:text-[#38BDF8]" />
          Continuous Resilience
        </p>
      </div>
    </div>
  );
}
