import type { CoreProductItem } from "../../data/homeData";
import { PRODUCTS } from "../../data/siteData";
import {
  REAL_APP_SCREENSHOTS,
  RealAppScreenshotFrame,
  hasRealScreenshot,
} from "../previews/RealAppScreenshotFrame";

export type EcosystemSlug = CoreProductItem["slug"] | "pestvix";

export interface EcosystemTabItem {
  slug: EcosystemSlug;
  number: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  benefits: readonly string[];
  metrics: readonly { label: string; value: string }[];
}

interface EcosystemPreviewProps {
  product: EcosystemTabItem;
}

interface TablePreviewConfig {
  windowLabel: string;
  statusText: string;
  columns: [string, string, string, string];
  rows: [string, string, string, string][];
  footerLeft: string;
  footerRight: string;
}

const PREVIEW_DATA: Record<EcosystemSlug, TablePreviewConfig> = {
  "salevix-one": {
    windowLabel: "Salevix ONE — Counter Billing & Stock",
    statusText: "Local DB · Offline Ready",
    columns: ["Invoice", "Counter / Account", "Payment", "Total"],
    rows: [
      ["INV-4821", "Walk-in Cash Customer (6 items)", "Cash", "1,840.00"],
      ["INV-4820", "Al-Noor General Store (Credit)", "Ledger", "14,250.00"],
      ["INV-4819", "Counter 01 · Split Payment", "Cash / Card", "3,190.00"],
      ["PR-0194", "Supplier Purchase Return", "Credit Note", "−4,600.00"],
      ["RV-0882", "Receipt Voucher · Customer Dues", "Bank Transfer", "9,500.00"],
    ],
    footerLeft: "Illustrative desktop workspace layout",
    footerRight: "PDF · Excel · CSV export",
  },
  grainvix: {
    windowLabel: "Grainvix — Daily Galla Mandi Sheet",
    statusText: "Market Floor · Active",
    columns: ["Lot", "Commodity & Bags", "Party / Buyer", "Stage"],
    rows: [
      ["AR-104", "Wheat · 120 bags (50 kg)", "Grower Desk → Buyer A", "Deal closed"],
      ["AR-105", "Basmati Paddy · 85 bags", "Grower Desk → Mill Office", "Weighing"],
      ["AR-106", "Yellow Maize · 60 bags", "Trader Entry · Lot open", "Arrived"],
      ["DL-412", "Commission Settlement", "Linked to Party Ledger", "Verified"],
      ["CL-019", "End-of-Day Mandi Summary", "All lots & commissions", "Ready"],
    ],
    footerLeft: "Illustrative grain market desk layout",
    footerRight: "Arrivals · Deals · Commission",
  },
  anyvix: {
    windowLabel: "Anyvix — Remote Support Console",
    statusText: "Direct Session · Encrypted",
    columns: ["Session ID", "Workstation", "Support Task", "State"],
    rows: [
      ["482-910-304", "Branch 01 · POS Counter", "Thermal printer setup", "Connected"],
      ["719-402-118", "Warehouse Office PC", "Database backup check", "Active"],
      ["265-883-540", "Supermarket Register 02", "Barcode scanner mapping", "Ready"],
      ["590-124-776", "Mandi Trading Desk", "Report export template", "Standby"],
    ],
    footerLeft: "Illustrative remote desktop session list",
    footerRight: "Fast handoff · Team access",
  },
  "retailvix-pos": {
    windowLabel: "Retailvix POS — Checkout Register",
    statusText: "Shift 01 · Open",
    columns: ["SKU", "Item Description", "Qty", "Amount"],
    rows: [
      ["RT-1024", "Cotton Crew T-Shirt (Large)", "2 × 14.00", "28.00"],
      ["RT-2088", "Classic Leather Belt", "1 × 18.50", "18.50"],
      ["RT-3310", "Heavy Canvas Tote Bag", "1 × 9.75", "9.75"],
      ["RT-4092", "Hardcover Notebook Set", "3 × 6.25", "18.75"],
    ],
    footerLeft: "Illustrative point-of-sale receipt view",
    footerRight: "Subtotal: 75.00",
  },
  pestvix: {
    windowLabel: "PestVix — Batch, Expiry & Farmer Ledger",
    statusText: "Agri-Retail · Active",
    columns: ["Batch ID", "Product & Pack", "Account / Terms", "Expiry / Bal"],
    rows: [
      ["PV-2409", "Emamectin 1.9 EC · 500 ml", "Cash Counter · 6 bottles", "Nov 2027"],
      ["PV-2381", "Imidacloprid 200 SL · 1 L", "Kisan Agro Farm (Credit)", "18,400.00"],
      ["PV-2294", "Glyphosate 41% SL · 5 L", "Near-expiry alert · 14 cans", "Mar 2027"],
      ["DL-074", "Supplier Payment Voucher", "GreenCrop Distributors", "−42,000.00"],
    ],
    footerLeft: "Illustrative pesticide shop stock & credit sheet",
    footerRight: "Batch · Expiry · Khata",
  },
};

export function EcosystemPreview({ product }: EcosystemPreviewProps) {
  if (hasRealScreenshot(product.slug)) {
    return (
      <RealAppScreenshotFrame
        meta={REAL_APP_SCREENSHOTS[product.slug]}
        priority
      />
    );
  }

  const fullProduct = PRODUCTS.find((p) => p.slug === product.slug);
  const config = PREVIEW_DATA[product.slug];

  return (
    <div className="overflow-hidden rounded-lg border border-[#CBD5E1] bg-white shadow-[0_12px_32px_-20px_rgba(15,34,54,0.18)] dark:border-[#24344B] dark:bg-[#0E1726] dark:shadow-none">
      {/* Authentic Desktop Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE3EB] bg-[#F1F5F9] px-4 py-2.5 dark:border-[#1E2D42] dark:bg-[#131F32]">
        <div className="flex min-w-0 items-center gap-2.5">
          {fullProduct?.logoMarkUrl && (
            <img
              src={fullProduct.logoMarkUrl}
              alt=""
              className="h-5 w-5 shrink-0 rounded bg-white p-0.5 object-contain"
            />
          )}
          <span className="truncate text-[12.5px] font-semibold text-[#0F2236] dark:text-[#E2E8F0]">
            {config.windowLabel}
          </span>
        </div>
        <span className="whitespace-nowrap font-mono text-[11px] text-[#4A6073] dark:text-[#94A3B8]">
          {config.statusText}
        </span>
      </div>

      {/* Crisp KPI Strip */}
      <div className="grid grid-cols-3 divide-x divide-[#E6ECF2] border-b border-[#E6ECF2] bg-[#FAFBFD] dark:divide-[#1E2D42] dark:border-[#1E2D42] dark:bg-[#0B1320]">
        {product.metrics.map((metric) => (
          <div key={metric.label} className="px-4 py-3">
            <p className="text-[11px] font-medium text-[#5B7083] dark:text-[#94A3B8]">
              {metric.label}
            </p>
            <p className="mt-0.5 text-[15px] font-semibold tracking-[-0.015em] text-[#0F2236] tabular-nums dark:text-[#F1F5F9]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Real Tabular Ledger / Workflow Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[460px] border-collapse text-left text-[12.5px]">
          <thead>
            <tr className="border-b border-[#E6ECF2] bg-[#F8FAFC] text-[#5B7083] dark:border-[#1E2D42] dark:bg-[#101B2C] dark:text-[#94A3B8]">
              <th className="px-4 py-2.5 font-medium">{config.columns[0]}</th>
              <th className="px-4 py-2.5 font-medium">{config.columns[1]}</th>
              <th className="px-4 py-2.5 font-medium">{config.columns[2]}</th>
              <th className="px-4 py-2.5 text-right font-medium">{config.columns[3]}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EEF2F6] dark:divide-[#1A273B]">
            {config.rows.map((row) => (
              <tr
                key={row[0]}
                className="transition-colors hover:bg-[#F5F7FA] dark:hover:bg-[#142033]"
              >
                <td className="whitespace-nowrap px-4 py-2.5 font-mono text-[11.5px] font-medium text-[#123457] dark:text-[#5EC1DF]">
                  {row[0]}
                </td>
                <td className="px-4 py-2.5 text-[#0F2236] dark:text-[#E2E8F0]">
                  {row[1]}
                </td>
                <td className="whitespace-nowrap px-4 py-2.5 text-[#4A6073] dark:text-[#94A3B8]">
                  {row[2]}
                </td>
                <td className="whitespace-nowrap px-4 py-2.5 text-right font-mono text-[12px] font-medium text-[#0F2236] tabular-nums dark:text-[#F1F5F9]">
                  {row[3]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Realistic Status Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE3EB] bg-[#F5F7FA] px-4 py-2 text-[11px] text-[#5B7083] dark:border-[#1E2D42] dark:bg-[#0B1320] dark:text-[#94A3B8]">
        <span>{config.footerLeft}</span>
        <span className="font-mono">{config.footerRight}</span>
      </div>
    </div>
  );
}
