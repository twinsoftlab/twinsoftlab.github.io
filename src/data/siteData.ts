export type ProductSlug =
  | "salevix-one"
  | "grainvix"
  | "anyvix"
  | "retailvix-pos"
  | "pestvix";

export type ProductCategory = "all" | "retail-erp" | "market-ops" | "remote-support";

export interface ProductCapability {
  id: string;
  number: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface ProductWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProductDefinition {
  slug: ProductSlug;
  number: string;
  category: Exclude<ProductCategory, "all">;
  categoryLabel: string;
  label: string;
  name: string;
  shortTagline: string;
  summary: string;
  longDescription: string;
  platform: string;
  deploymentNote: string;
  primaryWorkflow: string;
  details: string[];
  capabilities: ProductCapability[];
  workflow: ProductWorkflowStep[];
  idealFor: string[];
  accentColor: string;
  logoMarkUrl: string;
  logoFullUrl?: string;
}

export const COMPANY = {
  name: "TwinSoft Lab",
  tagline: "Software that runs your shop",
  headline: "One company. Every business.",
  eyebrow: "Software for the way you work",
  subline:
    "TwinSoft Lab creates focused software that helps businesses sell, manage, connect and grow—from the shop counter to the grain market and pesticide store.",
  shortPromise: "Built for real businesses. Simple to start.",
  email: "twinsoftlab@gmail.com",
  officeLabel: "Service Office",
  officeAddress: "Harindthorn Building, 9th Floor, Room 9C, Bangkok, Thailand",
  officeCity: "Bangkok, Thailand",
  logoUrl: "/assets/logos/twinsoftlab-logo.png",
  logoMarkUrl: "/assets/logos/twinsoftlab-mark.png",
} as const;

export const SALEVIX_BUSINESS_TYPES: string[] = [
  "Grocery & supermarkets",
  "Mall retailers",
  "Stationery shops",
  "Pharmacies & medical stores",
  "Hotel retail counters",
  "Boutiques & garments",
  "Wholesale shops",
  "Electronics & accessories",
  "Beauty & cosmetics",
];

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: "all", label: "All software" },
  { id: "retail-erp", label: "Retail & ERP" },
  { id: "market-ops", label: "Agri & market" },
  { id: "remote-support", label: "Remote support" },
];

export const PRODUCTS: ProductDefinition[] = [
  {
    slug: "salevix-one",
    number: "01",
    category: "retail-erp",
    categoryLabel: "Retail & ERP",
    label: "Complete ERP",
    name: "Salevix ONE",
    shortTagline: "One place to run your shop.",
    summary:
      "Offline-first ERP for shops and supermarkets. Billing, inventory, accounts, staff and reports in one place.",
    longDescription:
      "Everything your counter needs—billing, inventory, reports and staff—in a single Windows desktop app built to keep working even when the internet drops.",
    platform: "Windows desktop app",
    deploymentNote: "Offline-first",
    primaryWorkflow: "Counter billing, stock control, ledgers, purchases & staff management",
    logoMarkUrl: "/assets/logos/salevix-one-mark.png",
    logoFullUrl: "/assets/logos/salevix-one-icon.png",
    details: [
      "Offline billing & inventory",
      "Reports, ledgers & vouchers",
      "Windows desktop app",
    ],
    capabilities: [
      {
        id: "checkout",
        number: "01",
        title: "Checkout",
        description:
          "Scan barcodes, split payments, and hold a sale while you serve the next customer.",
        highlights: ["Barcode scanning", "Split payments", "Hold & resume sale"],
      },
      {
        id: "inventory",
        number: "02",
        title: "Inventory",
        description:
          "Track stock, record damaged or expired items, and adjust quantities after a physical count.",
        highlights: ["Live stock tracking", "Damaged & expired records", "Physical count adjustments"],
      },
      {
        id: "reports",
        number: "03",
        title: "Reports",
        description:
          "Review sales, expenses and product performance. Export to PDF, Excel or CSV.",
        highlights: ["Sales & expense summaries", "Product performance", "PDF, Excel & CSV export"],
      },
      {
        id: "ledgers",
        number: "04",
        title: "Ledgers & vouchers",
        description:
          "Manage customer credit and supplier balances with receipt and payment vouchers.",
        highlights: ["Customer credit balances", "Supplier payables", "Receipt & payment vouchers"],
      },
      {
        id: "purchases",
        number: "05",
        title: "Purchases & returns",
        description:
          "Record supplier purchases and handle sales and purchase returns from one workspace.",
        highlights: ["Supplier purchase entries", "Sales returns", "Purchase returns"],
      },
      {
        id: "staff",
        number: "06",
        title: "Staff & backups",
        description:
          "Set cashier permissions, check opening and closing cash, and back up store data.",
        highlights: ["Cashier permissions", "Opening & closing cash", "Store data backups"],
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Stock arrives",
        detail: "Record supplier purchases and update store inventory quantities immediately.",
      },
      {
        step: "02",
        title: "Sell at the counter",
        detail: "Scan barcodes, hold sales when queues build, and accept split payments offline.",
      },
      {
        step: "03",
        title: "Balance accounts",
        detail: "Track customer credit, supplier dues, and receipt or payment vouchers without spreadsheets.",
      },
      {
        step: "04",
        title: "Close the day",
        detail: "Check opening and closing cash, review sales reports, export files, and back up data.",
      },
    ],
    idealFor: SALEVIX_BUSINESS_TYPES,
    accentColor: "#12395C",
  },
  {
    slug: "grainvix",
    number: "02",
    category: "market-ops",
    categoryLabel: "Agri & market",
    label: "Galla Mandi Suite",
    name: "Grainvix",
    shortTagline: "Structured daily operations for grain markets.",
    summary:
      "A purpose-built platform for galla mandis to manage arrivals, deals, commission and daily market operations.",
    longDescription:
      "Built specifically around how galla mandis work day to day—replacing loose registers with clear records for arrivals, deals, parties, commissions, and daily summaries.",
    platform: "Business operations suite",
    deploymentNote: "Market workflow",
    primaryWorkflow: "Arrivals, market deals, party records, commission & daily reporting",
    logoMarkUrl: "/assets/logos/grainvix-mark.png",
    details: [
      "Market arrivals & deals",
      "Party and commission records",
      "Clear daily reporting",
    ],
    capabilities: [
      {
        id: "arrivals",
        number: "01",
        title: "Market arrivals",
        description:
          "Log daily arrivals clearly as goods reach the market floor so nothing is missed during peak hours.",
        highlights: ["Lot-level arrival entry", "Party attribution", "Daily arrival sheets"],
      },
      {
        id: "deals",
        number: "02",
        title: "Deals & trading records",
        description:
          "Record each finalized deal with transparent terms, linking buyer, seller, and commodity details.",
        highlights: ["Deal entry & lookup", "Buyer and seller links", "Structured trade history"],
      },
      {
        id: "commissions",
        number: "03",
        title: "Party & commission records",
        description:
          "Maintain clear party balances alongside commission records tied directly to market deals.",
        highlights: ["Party-wise statements", "Commission tracking", "Clean settlement reference"],
      },
      {
        id: "daily-reports",
        number: "04",
        title: "Clear daily reporting",
        description:
          "Review daily market activity in one organized view instead of piecing together paper slips.",
        highlights: ["End-of-day activity view", "Deal & arrival summaries", "Simple review workflow"],
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Log arrivals",
        detail: "Capture incoming lots and associate each arrival with the relevant party.",
      },
      {
        step: "02",
        title: "Record deals",
        detail: "Enter agreed market deals cleanly as trading moves through the day.",
      },
      {
        step: "03",
        title: "Track commissions",
        detail: "Keep party accounts and commission records connected to every transaction.",
      },
      {
        step: "04",
        title: "Review the daily sheet",
        detail: "Close out the mandi day with clear, easy-to-read reporting.",
      },
    ],
    idealFor: [
      "Galla mandi commission agents",
      "Grain market trading offices",
      "Daily arrival & dispatch desks",
      "Wholesale grain operations",
    ],
    accentColor: "#24658F",
  },
  {
    slug: "anyvix",
    number: "03",
    category: "remote-support",
    categoryLabel: "Remote support",
    label: "Remote Support",
    name: "Anyvix",
    shortTagline: "Connect, support, and solve problems from anywhere.",
    summary:
      "Secure, simple remote desktop software that helps your team connect, support and solve problems from anywhere.",
    longDescription:
      "Designed for practical business support teams that need fast, straightforward remote connections without bloated menus or complicated setup.",
    platform: "Remote desktop software",
    deploymentNote: "Team support",
    primaryWorkflow: "Fast remote connections & straightforward support sessions",
    logoMarkUrl: "/assets/logos/anyvix-mark.png",
    logoFullUrl: "/assets/logos/anyvix-logo.png",
    details: [
      "Fast remote connections",
      "Easy support sessions",
      "Designed for teams",
    ],
    capabilities: [
      {
        id: "connections",
        number: "01",
        title: "Fast remote connections",
        description:
          "Start remote sessions quickly when a counter, office desk, or teammate needs direct assistance.",
        highlights: ["Quick session start", "Responsive screen control", "Clean connection flow"],
      },
      {
        id: "sessions",
        number: "02",
        title: "Easy support sessions",
        description:
          "Keep troubleshooting straightforward for both the person asking for help and the person providing it.",
        highlights: ["Simple session handoff", "Clear active-session controls", "Uncluttered interface"],
      },
      {
        id: "teams",
        number: "03",
        title: "Designed for teams",
        description:
          "Built around day-to-day business support workflows where reliability and simplicity matter most.",
        highlights: ["Team-friendly layout", "Practical support workflow", "Focused desktop utility"],
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Open a session",
        detail: "Launch Anyvix on the support desk and prepare the connection.",
      },
      {
        step: "02",
        title: "Connect securely",
        detail: "Link directly to the remote workstation with a clean, straightforward workflow.",
      },
      {
        step: "03",
        title: "Resolve the issue",
        detail: "Assist staff, troubleshoot software, or verify settings without waiting for an on-site visit.",
      },
    ],
    idealFor: [
      "Software support desks",
      "Multi-counter retail teams",
      "Internal IT assistance",
      "Remote business operations",
    ],
    accentColor: "#227996",
  },
  {
    slug: "retailvix-pos",
    number: "04",
    category: "retail-erp",
    categoryLabel: "Retail & ERP",
    label: "Retail POS",
    name: "Retailvix POS",
    shortTagline: "Speed, accuracy, and control at the retail counter.",
    summary:
      "A modern point-of-sale experience for growing retail stores that need speed, accuracy and control.",
    longDescription:
      "Built for busy checkout counters that want fast billing, dependable product and stock control, and clear sales visibility without unnecessary complexity.",
    platform: "Point-of-sale software",
    deploymentNote: "Modern retail",
    primaryWorkflow: "Fast checkout, stock control & clear sales insights",
    logoMarkUrl: "/assets/logos/retailvix-mark.png",
    logoFullUrl: "/assets/logos/retailvix-logo.png",
    details: [
      "Fast checkout workflows",
      "Product and stock control",
      "Sales insights at a glance",
    ],
    capabilities: [
      {
        id: "fast-checkout",
        number: "01",
        title: "Fast checkout workflows",
        description:
          "Keep queues moving with clean item entry, quick adjustments, and clear payment totals.",
        highlights: ["Streamlined billing screen", "Quick quantity updates", "Clear receipt review"],
      },
      {
        id: "stock-control",
        number: "02",
        title: "Product & stock control",
        description:
          "Organize products cleanly and stay informed about what is available on the shelf.",
        highlights: ["Organized catalog", "Stock level visibility", "Consistent pricing records"],
      },
      {
        id: "sales-insights",
        number: "03",
        title: "Sales insights at a glance",
        description:
          "See how the store is performing through straightforward summaries designed for store owners.",
        highlights: ["Daily sales overview", "Item-level clarity", "Readable store summaries"],
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Set up products",
        detail: "Organize retail items with clear prices and stock quantities.",
      },
      {
        step: "02",
        title: "Ring up sales quickly",
        detail: "Use a distraction-free checkout layout designed for everyday counter speed.",
      },
      {
        step: "03",
        title: "Track store momentum",
        detail: "Review stock control and clear sales summaries whenever you step back from the counter.",
      },
    ],
    idealFor: [
      "Growing retail stores",
      "Boutiques & garments",
      "Stationery & gift shops",
      "Electronics & accessories",
      "Beauty & cosmetics",
    ],
    accentColor: "#1B4D73",
  },
  {
    slug: "pestvix",
    number: "05",
    category: "market-ops",
    categoryLabel: "Agri & market",
    label: "Pesticide Shop Suite",
    name: "PestVix",
    shortTagline: "Built for pesticide and agri-input shops.",
    summary:
      "Dedicated software for pesticide shops to manage batch and expiry stock, cash and credit billing, farmer accounts, and supplier ledgers.",
    longDescription:
      "Designed around the everyday workflow of pesticide and agricultural input dealers—keeping batches, expiry dates, seasonal farmer credit, company purchases, and returns organized in one place.",
    platform: "Agri-retail software",
    deploymentNote: "Pesticide shop workflow",
    primaryWorkflow: "Batch & expiry tracking, counter billing, farmer & dealer credit ledgers",
    logoMarkUrl: "/assets/logos/pestvix-mark.png",
    details: [
      "Batch & expiry stock tracking",
      "Cash & credit counter billing",
      "Farmer & dealer credit ledgers",
    ],
    capabilities: [
      {
        id: "batch-expiry",
        number: "01",
        title: "Batch & expiry tracking",
        description:
          "Track stock by batch number and expiry date so older pesticide lots are prioritized and expiring inventory is caught early.",
        highlights: ["Batch-level stock records", "Expiry date tracking", "Stock adjustment entries"],
      },
      {
        id: "billing",
        number: "02",
        title: "Cash & credit counter billing",
        description:
          "Create clear sales invoices for walk-in cash buyers and credit customers without slowing down seasonal rush hours.",
        highlights: ["Cash & credit invoicing", "Product & unit clarity", "Quick bill history lookup"],
      },
      {
        id: "ledgers",
        number: "03",
        title: "Farmer & dealer credit ledgers",
        description:
          "Maintain transparent account balances for farmers, repeat customers, distributors, and pesticide companies.",
        highlights: ["Farmer credit accounts", "Company & dealer payables", "Payment recovery records"],
      },
      {
        id: "purchases-returns",
        number: "04",
        title: "Purchases & returns",
        description:
          "Log incoming company stock alongside customer and supplier returns so quantities and balances stay accurate.",
        highlights: ["Supplier purchase entries", "Sales returns", "Purchase returns"],
      },
    ],
    workflow: [
      {
        step: "01",
        title: "Receive stock by batch",
        detail: "Record incoming pesticide purchases with batch numbers, quantities, and expiry dates.",
      },
      {
        step: "02",
        title: "Bill cash or credit sales",
        detail: "Serve farmers and dealers quickly while tagging invoices to cash or customer credit accounts.",
      },
      {
        step: "03",
        title: "Manage seasonal ledgers",
        detail: "Track farmer dues, supplier balances, and recoveries clearly across crop seasons.",
      },
      {
        step: "04",
        title: "Review stock & returns",
        detail: "Monitor expiring batches, process returns accurately, and keep daily summaries readable.",
      },
    ],
    idealFor: [
      "Pesticide & crop-protection shops",
      "Agri-input dealers & distributors",
      "Seed & fertilizer retail counters",
      "Seasonal farmer-credit stores",
    ],
    accentColor: "#1F7A54",
  },
];

export const ENGINEERING_PRINCIPLES = [
  {
    number: "01",
    title: "Built for real counters and markets",
    description:
      "Each product starts with a concrete daily job—ringing up a basket, tracking a damaged item, recording a grain arrival, or joining a remote support session.",
  },
  {
    number: "02",
    title: "Focused tools, not bloated suites",
    description:
      "Rather than burying everyday tasks inside generic menus, TwinSoft Lab designs separate software tailored to each industry workflow.",
  },
  {
    number: "03",
    title: "Offline reliability where it counts",
    description:
      "Shop counters cannot stop when the internet drops. Salevix ONE is built offline-first for Windows desktops with local backup controls.",
  },
  {
    number: "04",
    title: "Clear records over guesswork",
    description:
      "From customer credit ledgers and payment vouchers to mandi commissions and exportable reports, every figure stays traceable and readable.",
  },
];

export const INQUIRY_TOPICS = [
  "Product inquiry",
  "Salevix ONE",
  "Grainvix",
  "Anyvix",
  "Retailvix POS",
  "PestVix",
  "Career inquiry",
  "Other",
] as const;

export type InquiryTopic = (typeof INQUIRY_TOPICS)[number];
