import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Database,
  FileSpreadsheet,
  Headphones,
  Lock,
  Mail,
  MapPin,
  Minus,
  ReceiptText,
  Scale,
  ShieldCheck,
  ShoppingCart,
  Wallet,
  WifiOff,
} from "lucide-react";
import { Link } from "react-router-dom";
import { SiteLayout } from "../components/SiteLayout";
import {
  EcosystemPreview,
  type EcosystemSlug,
  type EcosystemTabItem,
} from "../components/home/EcosystemPreview";
import {
  REAL_APP_SCREENSHOTS,
  RealAppScreenshotFrame,
} from "../components/previews/RealAppScreenshotFrame";
import { COMPANY, PRODUCTS } from "../data/siteData";
import {
  CORE_PRODUCTS,
  IMPLEMENTATION_STEPS,
  SECURITY_BADGES,
} from "../data/homeData";
import retailCheckoutImg from "../assets/images/retail_checkout_empty_1798124829743.webp";
import grainWarehouseImg from "../assets/images/grain_warehouse_empty_1798124830897.webp";
import agriStoreImg from "../assets/images/agri_store_empty_1798124829825.webp";
import bangkokOfficeImg from "../assets/images/bangkok_office_empty_1798124831553.webp";
import bangkokHqImg from "../assets/images/bangkok_hq_twilight_1798295099392.webp";

const PESTVIX_TAB_ITEM: EcosystemTabItem = {
  slug: "pestvix",
  number: "05",
  name: "PestVix",
  category: "Pesticide Shop Suite",
  tagline:
    "Manage batch numbers, expiry dates, seasonal farmer credit, and supplier ledgers built specifically for pesticide shops.",
  description:
    "Agri-retail software designed around real crop-protection counter work, batch alerts, and seasonal recovery tracking.",
  benefits: [
    "Track bottles, packs, and cartons by batch number and expiry date",
    "Handle fast cash bills and seasonal farmer credit accounts cleanly",
    "Maintain accurate supplier purchases, returns, and dealer ledgers",
  ],
  metrics: [
    { label: "Stock Control", value: "Batch + Expiry" },
    { label: "Billing Modes", value: "Cash / Credit" },
    { label: "Ledgers", value: "Farmer + Dealer" },
  ],
};

const ECOSYSTEM_PRODUCTS: readonly EcosystemTabItem[] = [
  ...CORE_PRODUCTS,
  PESTVIX_TAB_ITEM,
];

const SECURITY_ICONS: Record<string, typeof Lock> = {
  encryption: Lock,
  rbac: ShieldCheck,
  backups: Database,
  offline: WifiOff,
};

const MANUAL_WORKFLOW_POINTS = [
  "Scattered paper bills and manual daybooks prone to errors",
  "No live visibility into stock counts, batches, or near-expiry items",
  "Hours spent reconciling customer credit and mandi commissions",
  "Counters stall whenever internet drops or printers misbehave",
] as const;

const TWINSOFT_WORKFLOW_POINTS = [
  "Fast barcode checkout backed by offline-first local storage",
  "Clear batch, expiry, and lot arrival tracking from day one",
  "Linked cash, credit, farmer, and supplier ledgers always balanced",
  "Direct remote help over Anyvix without waiting on-site",
] as const;

const CORE_CAPABILITIES = [
  {
    title: "Counter Billing & POS",
    description:
      "Fast barcode scanning, split payments, held bills, and receipt printing for busy retail counters.",
    icon: ShoppingCart,
    to: "/products/retailvix-pos",
    cta: "Retailvix POS",
  },
  {
    title: "Offline Desktop ERP",
    description:
      "Full billing, purchases, returns, staff access, and accounts engineered to run without internet.",
    icon: WifiOff,
    to: "/products/salevix-one",
    cta: "Salevix ONE",
  },
  {
    title: "Galla Mandi Operations",
    description:
      "Structured arrival logs, buyer-seller deals, commission calculations, and end-of-day market sheets.",
    icon: Scale,
    to: "/products/grainvix",
    cta: "Grainvix",
  },
  {
    title: "Batch & Expiry Control",
    description:
      "Bottle, pack, and carton inventory with batch IDs and near-expiry alerts for pesticide shops.",
    icon: Boxes,
    to: "/products/pestvix",
    cta: "PestVix",
  },
  {
    title: "Cash & Credit Ledgers",
    description:
      "Clean customer dues, seasonal farmer credit khata, dealer balances, and payment vouchers.",
    icon: Wallet,
    to: "/products/salevix-one",
    cta: "Learn more",
  },
  {
    title: "Purchases & Returns",
    description:
      "Track supplier invoices, purchase returns, damaged stock, and linked payable balances.",
    icon: ReceiptText,
    to: "/products/salevix-one",
    cta: "Learn more",
  },
  {
    title: "Remote Desktop Support",
    description:
      "Connect directly to store registers and office PCs to set up hardware and solve issues fast.",
    icon: Headphones,
    to: "/products/anyvix",
    cta: "Anyvix",
  },
  {
    title: "Reports & Daily Closing",
    description:
      "Readable sales summaries, shift closings, and exportable PDF, Excel, and CSV business records.",
    icon: FileSpreadsheet,
    to: "/products",
    cta: "All products",
  },
] as const;

const AUTHORITY_METRICS = [
  { value: "5", suffix: "", label: "Core Business Products" },
  { value: "4", suffix: "", label: "Focused Industry Sectors" },
  { value: "100", suffix: "%", label: "Offline-First POS Ready" },
  { value: "Direct", suffix: "", label: "Remote Help via Anyvix" },
] as const;

const WORKFLOW_SPOTLIGHTS = [
  {
    id: "retail",
    badge: "RETAIL & SUPERMARKETS",
    title: "Fast counter checkout that stays accurate through peak hours",
    productLine: "SALEVIX ONE · RETAILVIX POS",
    image: retailCheckoutImg,
    imageAlt: "Empty modern supermarket checkout counter with POS terminal, barcode scanner, and receipt printer",
    to: "/products/salevix-one",
    cta: "Explore retail workflow",
  },
  {
    id: "grain",
    badge: "GALLA MANDIS & AGRI-TRADE",
    title: "Structured lot arrivals, deals, and commission tracking",
    productLine: "GRAINVIX MARKET SUITE",
    image: grainWarehouseImg,
    imageAlt: "Sunlit grain warehouse with stacked wheat sacks, brass weighing scale, and open ledger desk",
    to: "/products/grainvix",
    cta: "Explore mandi workflow",
  },
  {
    id: "agri-input",
    badge: "PESTICIDE & AGRI-INPUT SHOPS",
    title: "Batch numbers, expiry alerts, and seasonal farmer credit",
    productLine: "PESTVIX SHOP SUITE",
    image: agriStoreImg,
    imageAlt: "Clean agricultural supply and crop-protection retail store shelving and billing desk",
    to: "/products/pestvix",
    cta: "Explore pesticide workflow",
  },
  {
    id: "support",
    badge: "IT & REMOTE SUPPORT",
    title: "Direct remote access across counters, branches, and offices",
    productLine: "ANYVIX REMOTE DESKTOP",
    image: bangkokOfficeImg,
    imageAlt: "Empty modern Bangkok software office with dual-monitor workstations overlooking the city skyline",
    to: "/products/anyvix",
    cta: "Explore remote workflow",
  },
] as const;

const SUITE_BADGE_META: Record<string, { headline: string; sub: string }> = {
  "salevix-one": { headline: "ERP", sub: "Offline-First" },
  grainvix: { headline: "Mandi", sub: "Daily Sheet" },
  anyvix: { headline: "Remote", sub: "Fast Assist" },
  "retailvix-pos": { headline: "POS", sub: "Quick Billing" },
  pestvix: { headline: "Agri", sub: "Batch & Expiry" },
};

export function HomePage() {
  const [activeTab, setActiveTab] = useState<EcosystemSlug>("salevix-one");
  const activeProduct =
    ECOSYSTEM_PRODUCTS.find((item) => item.slug === activeTab) ??
    ECOSYSTEM_PRODUCTS[0];
  const activeProductMeta = PRODUCTS.find((p) => p.slug === activeProduct.slug);

  return (
    <SiteLayout theme="dark" pageTitle="TwinSoft Lab — Business Software for Shops & Markets">
      <div className="bg-white text-[#0F2236] dark:bg-[#0B1320] dark:text-[#F1F5F9]">
        {/* 1. Hero — Executive Full-Building Bangkok HQ Cinema + Interactive Suite Index Rail */}
        <section className="relative flex flex-col justify-between overflow-hidden border-b border-[#183552] bg-[#06182C] text-white dark:border-[#1E3A57] lg:h-[calc(100svh-68px)] lg:max-h-[650px] lg:min-h-[480px]">
          {/* Atmospheric twilight sky backdrop matching the exact blue-hour tone of the Bangkok HQ photograph */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#051424_0%,#0B2542_48%,#0E2D4F_78%,#071A2F_100%)]"
          />

          {/* Full-height authentic TwinSoft Lab Head Office twilight photograph positioned cleanly right-of-center */}
          <img
            src={bangkokHqImg}
            alt="TwinSoft Lab headquarters building in Bangkok, Thailand at twilight"
            referrerPolicy="no-referrer"
            fetchPriority="high"
            decoding="sync"
            className="pointer-events-none absolute inset-0 h-full w-full max-w-none object-cover object-[56%_22%] opacity-[0.44] saturate-[0.96] contrast-[1.04] lg:inset-y-0 lg:left-auto lg:right-[-5%] lg:h-full lg:w-auto lg:object-contain lg:object-bottom lg:opacity-[0.94] lg:[mask-image:linear-gradient(90deg,transparent_0%,#000_20%,#000_92%,transparent_100%)]"
          />

          {/* Directional executive scrim: high-contrast dark navy behind left typography, open window over Mahanakhon & full HQ facade */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,19,34,0.88)_0%,rgba(6,22,40,0.72)_55%,rgba(5,17,30,0.86)_100%)] lg:bg-[linear-gradient(95deg,rgba(5,19,34,0.96)_0%,rgba(6,22,40,0.86)_30%,rgba(8,28,50,0.44)_44%,rgba(8,28,50,0.08)_58%,rgba(6,20,36,0.14)_88%,rgba(5,17,30,0.52)_100%)]"
          />

          {/* Subtle top vignette blending softly with header edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-[linear-gradient(180deg,rgba(4,15,28,0.45)_0%,transparent_100%)]"
          />

          {/* Top Crisp Hairline Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
          />

          {/* Main Hero Editorial Stage — Left headline column + unobstructed right HQ architectural view */}
          <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 items-center px-5 pt-9 pb-7 sm:px-8 lg:px-10 lg:py-4">
            <div className="w-full max-w-[560px]">
              <p className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.09em] uppercase text-[#7CD4F1] whitespace-nowrap sm:gap-2.5 sm:text-[12px] sm:tracking-[0.12em]">
                <span className="hidden h-px w-6 bg-[#33A6CC] sm:inline-block" aria-hidden="true" />
                5 Business Applications · One Software Lab
              </p>

              <h1 className="mt-3 max-w-[540px] text-balance text-[clamp(2.25rem,3.95vw,3.95rem)] font-bold leading-[1.02] tracking-[-0.04em] text-white sm:mt-3.5">
                One company.
                <br />
                Every business.
              </h1>

              <p className="mt-3 max-w-[515px] text-[14.5px] leading-[1.56] text-[#C9D8E8] sm:mt-3.5 sm:text-[15px]">
                Enterprise-grade desktop systems built for retail counters,
                grain markets, agri-input dealerships, and remote IT
                teams—unifying billing, inventory, ledgers, and support in one
                dependable ecosystem.
              </p>

              {/* Signature TwinSoft Lab CTA Tile + Secondary Action */}
              <div className="mt-5 flex flex-wrap items-end gap-5 sm:mt-6">
                <a
                  href="#ecosystem"
                  className="group relative flex h-[64px] w-[174px] flex-col justify-between rounded-[2px] bg-[#33A6CC] p-3 text-[#041422] transition-colors duration-150 hover:bg-[#49BCE0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-[70px] sm:w-[186px] sm:p-3.5"
                >
                  <ArrowUpRight
                    className="ml-auto h-5 w-5 text-[#041422] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-[14px] font-bold tracking-[-0.01em] whitespace-nowrap">
                    Explore software
                  </span>
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 pb-1.5 text-[14px] font-semibold text-[#D6E3F0] underline decoration-white/30 underline-offset-4 transition-colors duration-150 hover:text-white hover:decoration-[#33A6CC] whitespace-nowrap sm:pb-2"
                >
                  <span>Book a free demo</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Quiet Headquarters Metadata */}
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/[0.15] pt-3 text-[12.5px] text-[#C2D4E6] sm:mt-5">
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <MapPin className="h-3.5 w-3.5 text-[#52C4E8]" aria-hidden="true" />
                  {COMPANY.officeCity}
                </span>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5 text-[#52C4E8]" aria-hidden="true" />
                  {COMPANY.email}
                </a>
              </div>
            </div>
          </div>

          {/* Grounded Architectural Suite Index Rail — sits cleanly over the asphalt base, zero logos/pills */}
          <nav
            aria-label="TwinSoft Lab software suite"
            className="relative z-10 shrink-0 border-t border-white/15 bg-[#051322]/82 backdrop-blur-md"
          >
            <div className="mx-auto grid w-full max-w-[1320px] grid-cols-2 divide-x divide-y divide-white/10 sm:grid-cols-3 lg:grid-cols-5 lg:divide-y-0">
              {PRODUCTS.map((product) => {
                const subtitle =
                  product.slug === "salevix-one"
                    ? "Offline Desktop ERP"
                    : product.slug === "grainvix"
                      ? "Galla Mandi Suite"
                      : product.slug === "anyvix"
                        ? "Remote IT Support"
                        : product.slug === "retailvix-pos"
                          ? "Counter POS Billing"
                          : "Batch & Expiry Agri";
                return (
                  <Link
                    key={product.slug}
                    to={`/products/${product.slug}`}
                    className="group flex min-w-0 items-center justify-between gap-3 px-4 py-2.5 transition-colors duration-150 hover:bg-white/[0.06] focus-visible:bg-white/[0.08] focus-visible:outline-none last:col-span-2 sm:px-5 sm:last:col-span-1 lg:px-6 lg:py-3"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="font-mono text-[11px] font-medium tabular-nums text-[#64C9E8]">
                          {product.number}
                        </span>
                        <span className="truncate text-[13.5px] font-semibold tracking-[-0.01em] text-white transition-colors group-hover:text-[#7CD4F1]">
                          {product.name}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[11.5px] text-[#A8BED4]">
                        {subtitle}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-[#8FA8C2] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7CD4F1]"
                      aria-hidden="true"
                    />
                  </Link>
                );
              })}
            </div>
          </nav>
        </section>

        {/* 2. Split Shift Comparison Card ("From Paper to System") — Inspired by Enterprise Ref */}
        <section className="border-b border-[#E6ECF2] bg-[#F5F7FA] py-14 dark:border-[#1E2D42] dark:bg-[#0F1A2A] sm:py-16">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="grid items-center gap-8 rounded-2xl border border-[#DCE3EB] bg-white p-6 shadow-[0_10px_32px_-24px_rgba(15,34,54,0.18)] dark:border-[#213247] dark:bg-[#101B2C] dark:shadow-none sm:p-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#205F92] dark:text-[#5EC1DF]">
                  The Shift
                </p>
                <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2236] dark:text-[#F8FAFC]">
                  The shift from paper registers to reliable software.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.68] text-[#4A6073] dark:text-[#94A3B8]">
                  Too many shops and grain markets still depend on loose slips,
                  manual tally books, and disconnected tools. TwinSoft Lab puts
                  every daily task inside focused software built for that exact
                  counter or office.
                </p>
              </div>

              <div className="grid overflow-hidden rounded-xl border border-[#DCE3EB] dark:border-[#263A52] sm:grid-cols-[1fr_auto_1fr]">
                {/* Manual Workflow Column */}
                <div className="bg-[#FAFBFD] p-6 dark:bg-[#131F32]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#64748B] dark:text-[#94A3B8]">
                    Manual Workflow
                  </p>
                  <h3 className="mt-2 text-[19px] font-bold tracking-[-0.02em] text-[#0F2236] dark:text-[#F1F5F9]">
                    Paper & guesswork
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {MANUAL_WORKFLOW_POINTS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] leading-5 text-[#4A6073] dark:text-[#94A3B8]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E6ECF2] text-[#64748B] dark:bg-white/[0.08] dark:text-[#94A3B8]">
                          <Minus className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Directional Bridge */}
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center bg-[#F1F5F9] px-2.5 dark:bg-[#0B1320] sm:flex"
                >
                  <ArrowRight className="h-5 w-5 text-[#205F92] dark:text-[#2CC5D2]" />
                </div>

                {/* TwinSoft Lab Column */}
                <div className="border-t-4 border-[#2CC5D2] bg-[#071A2B] p-6 text-white sm:border-t-0 sm:border-l-2">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5EC1DF]">
                    TwinSoft Lab Suite
                  </p>
                  <h3 className="mt-2 text-[19px] font-bold tracking-[-0.02em] text-white">
                    Structured control
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {TWINSOFT_WORKFLOW_POINTS.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] leading-5 text-[#CBD8E6]"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2CC5D2]/15 text-[#5EC1DF]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Core Capabilities 4x2 Card Grid — Inspired by Services Grid Ref */}
        <section className="border-b border-[#DCE3EB] bg-white py-16 dark:border-[#1E2D42] dark:bg-[#0B1320] sm:py-20">
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#205F92] dark:text-[#5EC1DF]">
                  Core Capabilities
                </p>
                <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2236] dark:text-[#F8FAFC]">
                  Focused modules built for real daily work.
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-[#CBD5E1] bg-white px-4 py-2.5 text-[13.5px] font-semibold text-[#0F2236] shadow-[0_2px_8px_rgba(15,34,54,0.04)] transition-colors hover:border-[#123457] hover:bg-[#F5F7FA] dark:border-[#2A3C54] dark:bg-[#101B2C] dark:text-[#F1F5F9] dark:hover:border-[#5EC1DF] sm:self-auto"
              >
                <ArrowUpRight className="h-4 w-4 text-[#205F92] dark:text-[#5EC1DF]" />
                <span>View all products</span>
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_CAPABILITIES.map((cap) => {
                const Icon = cap.icon;
                return (
                  <Link
                    key={cap.title}
                    to={cap.to}
                    className="group flex flex-col justify-between rounded-xl border border-[#DCE3EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#205F92]/50 hover:shadow-[0_14px_30px_-20px_rgba(15,34,54,0.22)] dark:border-[#1E2D42] dark:bg-[#101B2C] dark:hover:border-[#5EC1DF]/50"
                  >
                    <div>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#EBF5FA] text-[#1D7896] dark:bg-[#162C42] dark:text-[#5EC1DF]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="mt-5 text-[16.5px] font-bold tracking-[-0.02em] text-[#0F2236] dark:text-[#F8FAFC]">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5B7083] dark:text-[#94A3B8]">
                        {cap.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between pt-2">
                      <span className="text-[13px] font-semibold text-[#1D7896] transition-colors group-hover:text-[#123457] dark:text-[#5EC1DF] dark:group-hover:text-[#8CD4EB]">
                        {cap.cta}
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EBF5FA] text-[#1D7896] transition-colors group-hover:bg-[#123457] group-hover:text-white dark:bg-[#162C42] dark:text-[#5EC1DF] dark:group-hover:bg-[#5EC1DF] dark:group-hover:text-[#071625]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. Dark Full-Bleed Authority & Metrics Banner — Inspired by Ref */}
        <section className="relative overflow-hidden border-b border-[#142D45] bg-[#061624] py-16 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:64px_64px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(44,197,210,0.12)_0%,transparent_58%)]"
          />

          <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="max-w-[740px]">
              <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.035em] text-white">
                Partnering in Your{" "}
                <span className="text-[#2CC5D2]">
                  Everyday Business Operations
                </span>
              </h2>
              <p className="mt-4 max-w-[580px] text-[15.5px] leading-[1.68] text-[#B8CADE]">
                Software is only useful when your cashier, trader, or office
                team can rely on it all day. TwinSoft Lab focuses on fast
                counters, traceable records, offline continuity, and direct
                support.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-y-8 border-t border-white/[0.1] pt-10 lg:grid-cols-4 lg:divide-x lg:divide-white/[0.12]">
              {AUTHORITY_METRICS.map((metric, idx) => (
                <div
                  key={metric.label}
                  className={`${idx > 0 ? "lg:pl-8" : ""} pr-4`}
                >
                  <p className="text-[clamp(2.1rem,3.6vw,3.15rem)] font-bold leading-none tracking-[-0.03em] text-white tabular-nums">
                    {metric.value}
                    {metric.suffix && (
                      <span className="text-[#2CC5D2]">{metric.suffix}</span>
                    )}
                  </p>
                  <p className="mt-2.5 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8DA8C2]">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Interactive Product Workspace Preview (All 5 Products) */}
        <section
          id="ecosystem"
          className="scroll-mt-20 border-b border-[#DCE3EB] bg-white dark:border-[#1E2D42] dark:bg-[#0B1320]"
        >
          <div className="mx-auto w-full max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <div className="flex flex-col justify-between gap-4 border-b border-[#DCE3EB] pb-6 dark:border-[#1E2D42] lg:flex-row lg:items-end">
              <div className="max-w-[640px]">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#205F92] dark:text-[#5EC1DF]">
                  Software Overview
                </p>
                <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2236] dark:text-[#F8FAFC]">
                  Focused software for each daily workflow
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[#123457] transition-colors hover:text-[#205F92] dark:text-[#5EC1DF] dark:hover:text-[#8CD4EB]"
              >
                <span>View full product suite</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div
              role="tablist"
              aria-label="TwinSoft Lab product ecosystem"
              className="flex gap-1 overflow-x-auto border-b border-[#DCE3EB] dark:border-[#1E2D42]"
            >
              {ECOSYSTEM_PRODUCTS.map((product) => {
                const isSelected = activeTab === product.slug;
                const meta = PRODUCTS.find((p) => p.slug === product.slug);
                return (
                  <button
                    key={product.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(product.slug)}
                    className={`relative -mb-px flex shrink-0 items-center gap-2.5 whitespace-nowrap border-b-2 px-4 py-3.5 text-[14px] font-medium transition-colors ${
                      isSelected
                        ? "border-[#123457] font-semibold text-[#0F2236] dark:border-[#5EC1DF] dark:text-white"
                        : "border-transparent text-[#5B7083] hover:border-[#BAC7D5] hover:text-[#0F2236] dark:text-[#94A3B8] dark:hover:border-[#334A68] dark:hover:text-[#E2E8F0]"
                    }`}
                  >
                    {meta?.logoMarkUrl && (
                      <img
                        src={meta.logoMarkUrl}
                        alt=""
                        className="h-4 w-4 rounded-sm bg-white p-px object-contain"
                      />
                    )}
                    <span>{product.name}</span>
                  </button>
                );
              })}
            </div>

            <div
              key={activeProduct.slug}
              role="tabpanel"
              className="animate-panel-reveal mt-10 grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12"
            >
              <div>
                <div className="flex items-center gap-3">
                  {activeProductMeta?.logoMarkUrl && (
                    <span className="flex h-11 w-11 items-center justify-center rounded-md border border-[#DCE3EB] bg-white p-1.5 dark:border-[#24344B]">
                      <img
                        src={activeProductMeta.logoMarkUrl}
                        alt={`${activeProduct.name} logo`}
                        className="h-full w-full object-contain"
                      />
                    </span>
                  )}
                  <div>
                    <p className="font-mono text-[11.5px] font-medium text-[#205F92] dark:text-[#5EC1DF]">
                      {activeProduct.number} · {activeProduct.category}
                    </p>
                    <h3 className="text-[24px] font-bold leading-tight tracking-[-0.025em] text-[#0F2236] dark:text-[#F8FAFC]">
                      {activeProduct.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-[16px] leading-[1.65] text-[#0F2236] dark:text-[#E2E8F0]">
                  {activeProduct.tagline}
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#4A6073] dark:text-[#94A3B8]">
                  {activeProduct.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E6ECF2] pt-5 dark:border-[#1E2D42]">
                  {activeProduct.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-[14px] leading-6 text-[#3D5266] dark:text-[#CBD5E1]"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#205F92] dark:text-[#5EC1DF]" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    to={`/products/${activeProduct.slug}`}
                    className="btn-primary-glow inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-[13.5px] font-semibold"
                  >
                    <span>Explore {activeProduct.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/contact?product=${activeProduct.slug}`}
                    className="text-[13.5px] font-semibold text-[#3D5266] transition-colors hover:text-[#123457] dark:text-[#CBD5E1] dark:hover:text-[#5EC1DF]"
                  >
                    Request walkthrough →
                  </Link>
                </div>
              </div>

              <EcosystemPreview product={activeProduct} />
            </div>

            {/* Real Full HD Desktop Screenshots Gallery (2x2) */}
            <div className="mt-16 border-t border-[#DCE3EB] pt-12 dark:border-[#1E2D42]">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#205F92] dark:text-[#5EC1DF]">
                    Inside Our Software
                  </p>
                  <h3 className="mt-1.5 text-[clamp(1.4rem,2.4vw,1.9rem)] font-bold tracking-[-0.025em] text-[#0F2236] dark:text-[#F8FAFC]">
                    Original Full HD application screens
                  </h3>
                </div>
                <p className="text-[13px] text-[#5B7083] dark:text-[#94A3B8]">
                  Click any splash screen to inspect in Full HD
                </p>
              </div>

              <div className="mt-7 grid gap-6 md:grid-cols-2">
                {Object.values(REAL_APP_SCREENSHOTS).map((shot) => (
                  <RealAppScreenshotFrame key={shot.slug} meta={shot} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Workflow Spotlights — Real Photography Dark-Bottom Cards (Inspired by Ref #2675) */}
        <section
          id="solutions"
          className="scroll-mt-20 border-b border-[#DCE3EB] bg-[#F5F7FA] py-16 dark:border-[#1E2D42] dark:bg-[#0F1A2A] sm:py-20"
        >
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#205F92] dark:text-[#5EC1DF]">
                  Workflow Spotlights
                </p>
                <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[#0F2236] dark:text-[#F8FAFC]">
                  Real Workplaces. Practical Impact.
                </h2>
              </div>
              <Link
                to="/products"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-[#0D324D] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#16476B] dark:bg-[#5EC1DF] dark:text-[#071625] dark:hover:bg-[#84D2EA] sm:self-auto"
              >
                <ArrowUpRight className="h-4 w-4" />
                <span>Explore all solutions</span>
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {WORKFLOW_SPOTLIGHTS.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#10263A] bg-[#071A2B] text-white transition-transform duration-200 hover:-translate-y-0.5 dark:border-[#1F354D]"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#0D2236]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3.5 left-3.5 rounded bg-[#071A2B]/85 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-white backdrop-blur-sm">
                      {item.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="text-[20px] font-bold leading-[1.28] tracking-[-0.02em] text-white sm:text-[21px]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 font-mono text-[11.5px] uppercase tracking-[0.08em] text-[#8DA8C2]">
                        {item.productLine}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.1] pt-4">
                      <span className="text-[13px] font-medium text-[#CBD8E6] transition-colors group-hover:text-white">
                        {item.cta}
                      </span>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#2CC5D2] text-[#051826] transition-transform duration-200 group-hover:translate-x-0.5">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Framed Dark Suite Panel — All 5 Original Logo Cards (Inspired by Ref #2678) */}
        <section
          id="enterprise"
          className="scroll-mt-20 bg-white py-16 dark:bg-[#0B1320] sm:py-20"
        >
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-10">
            <div className="relative overflow-hidden rounded-2xl border border-[#14304A] bg-[#061A2B] p-7 text-white sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_82%_20%,rgba(44,197,210,0.16)_0%,transparent_52%)]"
              />

              <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-[620px]">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5EC1DF]">
                    The TwinSoft Lab Lineup
                  </p>
                  <h2 className="mt-3 text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
                    Built for daily work.
                    <br />
                    <span className="text-[#2CC5D2]">Backed by focused tools.</span>
                  </h2>
                  <p className="mt-3.5 text-[15px] leading-6 text-[#B8CADE]">
                    Five dedicated applications covering retail counters,
                    supermarkets, grain markets, pesticide shops, and remote
                    support desks.
                  </p>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-white px-5 py-3 text-[14px] font-semibold text-[#071A2B] transition-colors hover:bg-[#E7F1F7] lg:self-auto"
                >
                  <ArrowUpRight className="h-4 w-4" />
                  <span>Let&apos;s Work Together</span>
                </Link>
              </div>

              <div className="relative z-10 mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {PRODUCTS.map((product) => {
                  const badge = SUITE_BADGE_META[product.slug] ?? {
                    headline: product.label,
                    sub: "Business App",
                  };
                  return (
                    <Link
                      key={product.slug}
                      to={`/products/${product.slug}`}
                      className="group flex flex-col justify-between rounded-xl border border-white/[0.12] bg-white/[0.03] p-5 transition-colors hover:border-[#2CC5D2]/60 hover:bg-white/[0.06]"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-1.5">
                            <img
                              src={product.logoMarkUrl}
                              alt={`${product.name} logo`}
                              className="h-full w-full object-contain"
                            />
                          </span>
                          <div className="text-right">
                            <p className="text-[18px] font-bold leading-none text-[#2CC5D2]">
                              {badge.headline}
                            </p>
                            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8DA8C2]">
                              {badge.sub}
                            </p>
                          </div>
                        </div>

                        <h3 className="mt-5 text-[16px] font-bold tracking-[-0.015em] text-white">
                          {product.name}
                        </h3>
                        <p className="mt-1.5 text-[12.5px] leading-5 text-[#B8CADE]">
                          {product.primaryWorkflow}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-3 text-[12px] font-semibold text-[#5EC1DF]">
                        <span>View details</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* 8. Reliability & Bangkok Service Office */}
        <section
          id="security"
          className="scroll-mt-20 border-t border-[#DCE3EB] bg-[#F5F7FA] dark:border-[#1E2D42] dark:bg-[#0F1A2A]"
        >
          <div className="mx-auto grid w-full max-w-[1320px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:px-10">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#205F92] dark:text-[#5EC1DF]">
                Reliability & Support
              </p>
              <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.14] tracking-[-0.03em] text-[#0F2236] dark:text-[#F8FAFC]">
                Built to keep your counter open and records traceable
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[#4A6073] dark:text-[#94A3B8]">
                Shops and markets cannot afford downtime when internet connections
                drop. Our desktop tools prioritize offline continuity, clear
                cashier controls, local backups, and direct remote assistance.
              </p>

              <div className="mt-8 grid gap-x-6 gap-y-5 border-t border-[#DCE3EB] pt-6 dark:border-[#1E2D42] sm:grid-cols-2">
                {SECURITY_BADGES.map((badge) => {
                  const Icon = SECURITY_ICONS[badge.id] ?? ShieldCheck;
                  return (
                    <div key={badge.id} className="flex items-start gap-3">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#205F92] dark:text-[#5EC1DF]" />
                      <div>
                        <p className="text-[14px] font-semibold text-[#0F2236] dark:text-[#F1F5F9]">
                          {badge.label}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-5 text-[#5B7083] dark:text-[#94A3B8]">
                          {badge.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                to="/trust"
                className="mt-8 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#123457] transition-colors hover:text-[#205F92] dark:text-[#5EC1DF] dark:hover:text-[#8CD4EB]"
              >
                <span>Read security & reliability notes</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <figure className="overflow-hidden rounded-xl border border-[#DCE3EB] bg-white dark:border-[#1E2D42] dark:bg-[#101B2C]">
              <img
                src={bangkokOfficeImg}
                alt="Empty modern TwinSoft Lab office overlooking the Bangkok skyline"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-center"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E6ECF2] px-4 py-3 text-[12.5px] text-[#4A6073] dark:border-[#1E2D42] dark:text-[#94A3B8]">
                <span className="font-medium text-[#0F2236] dark:text-[#E2E8F0]">
                  Service Office · Bangkok, Thailand
                </span>
                <span>{COMPANY.officeAddress}</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* 9. Straightforward 3-Step Onboarding */}
        <section
          id="process"
          className="scroll-mt-20 border-t border-[#DCE3EB] bg-white dark:border-[#1E2D42] dark:bg-[#0B1320]"
        >
          <div className="mx-auto w-full max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
            <div className="max-w-[580px]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#205F92] dark:text-[#5EC1DF]">
                How We Get You Started
              </p>
              <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.35rem)] font-bold leading-[1.14] tracking-[-0.03em] text-[#0F2236] dark:text-[#F8FAFC]">
                Straightforward onboarding, step by step
              </h2>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
              {IMPLEMENTATION_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="border-t-2 border-[#123457] pt-5 dark:border-[#5EC1DF]"
                >
                  <span className="font-mono text-[12.5px] font-semibold text-[#205F92] tabular-nums dark:text-[#5EC1DF]">
                    {step.number}
                  </span>
                  <h3 className="mt-2 text-[19px] font-bold tracking-[-0.02em] text-[#0F2236] dark:text-[#F8FAFC]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-6 text-[#4A6073] dark:text-[#94A3B8]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Solid Authoritative Final Contact Band */}
        <section className="border-t border-[#123457] bg-[#071A2B] text-white dark:border-[#1E2D42] dark:bg-[#101B2C]">
          <div className="mx-auto flex w-full max-w-[1320px] flex-col items-start justify-between gap-8 px-5 py-14 sm:px-8 lg:flex-row lg:items-center lg:px-10 lg:py-16">
            <div className="max-w-[620px]">
              <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-bold leading-[1.12] tracking-[-0.03em] text-white">
                Talk to TwinSoft Lab about your business setup
              </h2>
              <p className="mt-3 text-[15.5px] leading-7 text-[#CBD8E6]">
                Share whether you run a retail counter, supermarket, grain
                market office, or pesticide store—and we will walk you through
                the right software directly.
              </p>
            </div>
            <div className="flex w-full flex-wrap items-center gap-3 lg:w-auto lg:justify-end">
              <Link
                to="/contact?topic=Product+inquiry"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-6 py-3 text-[14px] font-semibold text-[#071A2B] transition-colors hover:bg-[#EAF1F7] sm:w-auto"
              >
                <span>Request a Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/30 px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto"
              >
                <span>Contact Office</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
