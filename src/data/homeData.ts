export type CoreProductSlug =
  | "salevix-one"
  | "grainvix"
  | "anyvix"
  | "retailvix-pos";

export interface CoreProductItem {
  slug: CoreProductSlug;
  number: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  benefits: [string, string, string];
  dashboardTitle: string;
  dashboardBadge: string;
  metrics: { label: string; value: string; delta: string }[];
  bars: number[];
  barsLabel: string;
  rows: { name: string; meta: string; status: string; tone: "cyan" | "emerald" | "blue" }[];
}

export interface TrustMetric {
  value: string;
  label: string;
}

export interface IndustrySolution {
  id: string;
  sector: string;
  productName: string;
  productSlug: CoreProductSlug;
  summary: string;
}

export interface ValuePillar {
  id: string;
  title: string;
  description: string;
}

export interface SecurityBadgeItem {
  id: string;
  label: string;
  detail: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PartnerOutcome {
  id: string;
  quote: string;
  role: string;
  context: string;
}

export const CORE_PRODUCTS: CoreProductItem[] = [
  {
    slug: "salevix-one",
    number: "01",
    name: "Salevix ONE",
    category: "Complete ERP",
    tagline: "Run billing, inventory, accounts, and branches from one reliable desktop command center.",
    description:
      "Offline-first ERP engineered for high-volume retail stores, wholesalers, and growing multi-branch enterprises.",
    benefits: [
      "Fast barcode checkout with split payments and held bills",
      "Real-time stock control, purchases, returns, and batch tracking",
      "Customer & supplier ledgers, vouchers, and PDF/Excel/CSV exports",
    ],
    dashboardTitle: "Salevix ONE · ERP Workspace",
    dashboardBadge: "Offline-First Ready",
    metrics: [
      { label: "Active Modules", value: "6 Core", delta: "Unified" },
      { label: "Counter Speed", value: "< 2s", delta: "Scan flow" },
      { label: "Export Formats", value: "3 Types", delta: "PDF · XLS · CSV" },
    ],
    bars: [42, 58, 51, 72, 64, 83, 78, 94, 86, 91, 88, 97],
    barsLabel: "Daily checkout & ledger activity",
    rows: [
      { name: "Main Store Counter", meta: "Barcode POS & cash drawer", status: "Synced", tone: "emerald" },
      { name: "Supplier Purchases", meta: "Stock intake & return vouchers", status: "Active", tone: "cyan" },
      { name: "Closing Cash Ledger", meta: "Opening vs. closing balance", status: "Balanced", tone: "blue" },
    ],
  },
  {
    slug: "grainvix",
    number: "02",
    name: "Grainvix",
    category: "Galla Mandi Suite",
    tagline: "Replace scattered paper slips with structured arrival logs, deals, and commission tracking.",
    description:
      "Purpose-built market operations software for grain markets, commission agents, and agri-trading desks.",
    benefits: [
      "Capture daily arrivals with party attribution and lot records",
      "Link buyers, sellers, and commission entries to every deal",
      "Generate clean end-of-day market sheets and party balances",
    ],
    dashboardTitle: "Grainvix · Mandi Operations",
    dashboardBadge: "Market Workflow",
    metrics: [
      { label: "Workflow Stages", value: "4 Steps", delta: "End-to-end" },
      { label: "Party Ledgers", value: "Linked", delta: "Zero rework" },
      { label: "Daily Sheet", value: "1 View", delta: "Instant close" },
    ],
    bars: [38, 49, 66, 61, 74, 68, 82, 79, 92, 85, 90, 95],
    barsLabel: "Seasonal market arrival cadence",
    rows: [
      { name: "Morning Arrivals Log", meta: "Lot entry & commodity tags", status: "Open", tone: "cyan" },
      { name: "Trade & Commission Desk", meta: "Buyer-seller settlement link", status: "Verified", tone: "emerald" },
      { name: "End-of-Day Mandi Sheet", meta: "Consolidated trading summary", status: "Ready", tone: "blue" },
    ],
  },
  {
    slug: "anyvix",
    number: "03",
    name: "Anyvix",
    category: "Remote Support",
    tagline: "Connect instantly to counters, offices, and teammates to resolve issues from anywhere.",
    description:
      "Fast, uncluttered remote desktop software built for IT teams, software support desks, and multi-branch operators.",
    benefits: [
      "Start clean remote sessions in seconds with minimal setup",
      "Responsive screen control for troubleshooting and updates",
      "Streamlined handoff workflow designed for business support teams",
    ],
    dashboardTitle: "Anyvix · Support Console",
    dashboardBadge: "Remote Ready",
    metrics: [
      { label: "Session Setup", value: "Instant", delta: "Direct link" },
      { label: "Team Handoff", value: "Guided", delta: "Low friction" },
      { label: "Availability", value: "24/7", delta: "Support ready" },
    ],
    bars: [55, 62, 58, 70, 68, 76, 84, 80, 88, 91, 86, 93],
    barsLabel: "Remote assistance session reliability",
    rows: [
      { name: "Branch 01 · POS Desk", meta: "Receipt printer verification", status: "Connected", tone: "emerald" },
      { name: "Warehouse Office PC", meta: "Software configuration update", status: "In Session", tone: "cyan" },
      { name: "Support Queue", meta: "Unattended maintenance ready", status: "Standby", tone: "blue" },
    ],
  },
  {
    slug: "retailvix-pos",
    number: "04",
    name: "Retailvix POS",
    category: "Retail POS",
    tagline: "Keep queues moving with clean checkout flows, live stock visibility, and sharp sales insights.",
    description:
      "Modern point-of-sale software crafted for busy retail stores, boutiques, pharmacies, and supermarkets.",
    benefits: [
      "Distraction-free checkout screen built for speed and accuracy",
      "Organized product catalog with consistent pricing and stock alerts",
      "Readable daily sales summaries for owners on and off the floor",
    ],
    dashboardTitle: "Retailvix POS · Counter Flow",
    dashboardBadge: "Retail Suite",
    metrics: [
      { label: "Checkout Flow", value: "Streamlined", delta: "Queue-ready" },
      { label: "Stock Tracking", value: "Live", delta: "Shelf clarity" },
      { label: "Store Summary", value: "At a Glance", delta: "Daily view" },
    ],
    bars: [46, 52, 61, 74, 70, 86, 92, 81, 77, 89, 95, 91],
    barsLabel: "Peak counter throughput profile",
    rows: [
      { name: "Express Checkout Lane", meta: "Fast item entry & receipts", status: "Active", tone: "emerald" },
      { name: "Shelf Inventory Feed", meta: "Quantity & price consistency", status: "Updated", tone: "cyan" },
      { name: "Owner Sales Snapshot", meta: "Hourly & daily breakdown", status: "Live", tone: "blue" },
    ],
  },
];

export const TRUST_METRICS: TrustMetric[] = [
  { value: "4", label: "Core Business Products" },
  { value: "99.9%", label: "Target Cloud Uptime" },
  { value: "24/7", label: "Remote Support Ready" },
  { value: "Multi-Branch", label: "Built to Scale" },
];

export const INDUSTRY_SOLUTIONS: IndustrySolution[] = [
  {
    id: "retail",
    sector: "Retail & Supermarkets",
    productName: "Retailvix POS",
    productSlug: "retailvix-pos",
    summary: "Fast counter checkout, organized product catalogs, and readable daily sales visibility for busy storefronts.",
  },
  {
    id: "grain",
    sector: "Grain Markets & Agri-Trade",
    productName: "Grainvix",
    productSlug: "grainvix",
    summary: "Structured arrival logs, buyer-seller deals, commission records, and end-of-day market sheets.",
  },
  {
    id: "enterprise",
    sector: "Distribution & Enterprises",
    productName: "Salevix ONE",
    productSlug: "salevix-one",
    summary: "Offline-first ERP uniting billing, inventory, accounts, vouchers, purchases, and staff permissions.",
  },
  {
    id: "it-support",
    sector: "IT Teams & Support Desks",
    productName: "Anyvix",
    productSlug: "anyvix",
    summary: "Clean, responsive remote desktop access so teams solve counter and office issues without waiting on-site.",
  },
];

export const WHY_TWINSOFT_PILLARS: ValuePillar[] = [
  {
    id: "workflows",
    title: "Built for real workflows",
    description:
      "Designed around high-volume counters, markets, and real operational needs instead of generic templates.",
  },
  {
    id: "simple",
    title: "Simple to start",
    description:
      "Fast onboarding and clean interfaces without heavy training overhead so your staff stays productive on day one.",
  },
  {
    id: "ecosystem",
    title: "One connected ecosystem",
    description:
      "A cohesive software family backed by one reliable engineering and remote support team.",
  },
];

export const SECURITY_BADGES: SecurityBadgeItem[] = [
  { id: "encryption", label: "Encrypted Data", detail: "Protected in transit and at rest" },
  { id: "rbac", label: "Role-Based Access", detail: "Cashier, manager, and admin controls" },
  { id: "backups", label: "Automated Backups", detail: "Scheduled local & cloud safety copies" },
  { id: "offline", label: "Offline Resilience", detail: "Counters keep billing without internet" },
];

export const IMPLEMENTATION_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Demo",
    description: "Tailored walkthrough matched directly to your store, market, or branch workflow.",
  },
  {
    number: "02",
    title: "Quick Setup & Migration",
    description: "Smooth data import, user roles, counter configuration, and practical staff onboarding.",
  },
  {
    number: "03",
    title: "Ongoing Support",
    description: "Direct remote assistance via Anyvix alongside dependable updates as your business grows.",
  },
];

export const PARTNER_OUTCOMES: PartnerOutcome[] = [
  {
    id: "retail-partner",
    quote:
      "Checkout queues clear noticeably faster and every shift closes with a balanced cash summary—even when the local connection flickers.",
    role: "Operations Lead",
    context: "Retail Partner",
  },
  {
    id: "grain-partner",
    quote:
      "Moving arrivals, party accounts, and commissions out of paper registers gave our market desk a single clear sheet at the end of every trading day.",
    role: "Market Desk Coordinator",
    context: "Grain Trading Partner",
  },
  {
    id: "erp-partner",
    quote:
      "Having billing, purchases, ledgers, and remote support under one engineering team cut our onboarding time and removed tool sprawl across branches.",
    role: "Managing Director",
    context: "Distribution Partner",
  },
];

export function getCoreProductBySlug(slug: string | null | undefined): CoreProductItem {
  if (!slug) {
    return CORE_PRODUCTS[0];
  }
  const normalized = slug.trim().toLowerCase();
  return CORE_PRODUCTS.find((item) => item.slug === normalized) ?? CORE_PRODUCTS[0];
}

export function getSolutionProductSlugs(): CoreProductSlug[] {
  return INDUSTRY_SOLUTIONS.map((solution) => solution.productSlug);
}
