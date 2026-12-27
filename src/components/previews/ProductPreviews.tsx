import { useState } from "react";
import {
  Archive,
  ArrowLeftRight,
  BarChart3,
  BookOpen,
  Check,
  Database,
  FileDown,
  MonitorSmartphone,
  Package,
  PauseCircle,
  Plus,
  Minus,
  ScanBarcode,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  Users,
  WifiOff,
} from "lucide-react";
import { calculateCartTotals, formatPosCurrency } from "../../lib/siteLogic";
import { BrandMark } from "../BrandMark";

type SalevixTab = "checkout" | "inventory" | "reports" | "ledgers" | "purchases" | "staff";

const SALEVIX_ITEMS = [
  { sku: "BR-4102", name: "Whole Wheat Flour 5kg", stock: 42, unit: "Bag", price: 6.4 },
  { sku: "DR-1089", name: "Cooking Oil 1L Bottle", stock: 68, unit: "Bottle", price: 3.85 },
  { sku: "ST-2214", name: "A4 Copy Paper Ream", stock: 19, unit: "Pack", price: 5.2 },
  { sku: "PR-3305", name: "Green Tea Box (100s)", stock: 27, unit: "Box", price: 4.5 },
];

const SALEVIX_TABS: { id: SalevixTab; label: string; icon: typeof ShoppingCart }[] = [
  { id: "checkout", label: "Checkout", icon: ShoppingCart },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "reports", label: "Reports", icon: BarChart3 },
  { id: "ledgers", label: "Ledgers", icon: BookOpen },
  { id: "purchases", label: "Purchases", icon: ArrowLeftRight },
  { id: "staff", label: "Staff & backups", icon: ShieldCheck },
];

export function SalevixOnePreview({ compact = false }: { compact?: boolean }) {
  const [activeTab, setActiveTab] = useState<SalevixTab>("checkout");
  const [cart, setCart] = useState<{ sku: string; name: string; price: number; qty: number }[]>([
    { sku: "BR-4102", name: "Whole Wheat Flour 5kg", price: 6.4, qty: 2 },
    { sku: "DR-1089", name: "Cooking Oil 1L Bottle", price: 3.85, qty: 1 },
  ]);
  const [heldNotice, setHeldNotice] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [paymentMode, setPaymentMode] = useState<"cash" | "split">("split");

  const totals = calculateCartTotals(cart);

  const addItem = (item: (typeof SALEVIX_ITEMS)[number]) => {
    setHeldNotice(false);
    setCart((prev) => {
      const existing = prev.find((row) => row.sku === item.sku);
      if (existing) {
        return prev.map((row) =>
          row.sku === item.sku ? { ...row, qty: row.qty + 1 } : row
        );
      }
      return [...prev, { sku: item.sku, name: item.name, price: item.price, qty: 1 }];
    });
  };

  const updateQty = (sku: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((row) => (row.sku === sku ? { ...row, qty: row.qty + delta } : row))
        .filter((row) => row.qty > 0)
    );
  };

  return (
    <div className="overflow-hidden rounded-[8px] border border-[#C4D4DF] bg-white text-[#102F4C] shadow-[0_18px_48px_-28px_rgba(12,36,59,0.28)] dark:border-white/[0.1] dark:bg-[#071326] dark:text-[#F8FAFC] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-between border-b border-[#D6E1EA] bg-[#EEF3F7] px-3.5 py-2.5 dark:border-white/[0.08] dark:bg-[#0B1B33]">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#C4D4DF] dark:bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#C4D4DF] dark:bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#C4D4DF] dark:bg-white/20" />
          </div>
          <span className="text-[12px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]">
            Salevix ONE · Counter Workspace
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">
          <WifiOff className="h-3.5 w-3.5 text-[#24658F] dark:text-[#38BDF8]" />
          Offline ready
        </span>
      </div>

      <div className={`grid ${compact ? "md:grid-cols-[152px_1fr]" : "lg:grid-cols-[176px_1fr]"}`}>
        <aside className="flex flex-wrap gap-1 border-b border-[#D6E1EA] bg-[#F7FAFC] p-2 md:flex-col md:flex-nowrap md:border-r md:border-b-0 dark:border-white/[0.08] dark:bg-[#050E1D]">
          {SALEVIX_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setExportNotice(null);
                }}
                className={`flex items-center gap-2 rounded-[4px] px-2.5 py-2 text-left text-[12px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-[#12395C] text-white dark:bg-[#38BDF8]/15 dark:text-[#38BDF8] dark:ring-1 dark:ring-[#38BDF8]/30"
                    : "text-[#38546A] hover:bg-[#E7EFF5] hover:text-[#102F4C] dark:text-[#94A3B8] dark:hover:bg-white/[0.06] dark:hover:text-[#F8FAFC]"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        <div className="min-h-[340px] p-4 sm:p-5">
          {activeTab === "checkout" && (
            <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="mb-3 flex items-center justify-between gap-2 rounded-[4px] border border-[#D6E1EA] bg-[#F7FAFC] px-3 py-2 text-[12px] text-[#50697D] dark:border-white/[0.08] dark:bg-[#0B1B33]/80 dark:text-[#94A3B8]">
                  <span className="inline-flex items-center gap-2">
                    <ScanBarcode className="h-4 w-4 text-[#24658F] dark:text-[#38BDF8]" />
                    Select an item to add to bill
                  </span>
                  <span className="font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">F2</span>
                </div>
                <div className="divide-y divide-[#E6EEF4] rounded-[4px] border border-[#D6E1EA] dark:divide-white/[0.06] dark:border-white/[0.08]">
                  {SALEVIX_ITEMS.map((item) => (
                    <button
                      key={item.sku}
                      type="button"
                      onClick={() => addItem(item)}
                      className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left transition-colors hover:bg-[#F2F9FB] dark:hover:bg-white/[0.04]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[13px] font-medium text-[#102F4C] dark:text-[#F8FAFC]">
                          {item.name}
                        </p>
                        <p className="font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">
                          {item.sku} · {item.stock} in stock
                        </p>
                      </div>
                      <span className="flex shrink-0 items-center gap-2 font-mono text-[12px] font-medium text-[#12395C] tabular-nums dark:text-[#E2E8F0]">
                        {formatPosCurrency(item.price)}
                        <Plus className="h-3.5 w-3.5 text-[#24658F] dark:text-[#38BDF8]" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col rounded-[4px] border border-[#D6E1EA] bg-[#F9FBFD] dark:border-white/[0.08] dark:bg-[#0B1B33]/65">
                <div className="flex items-center justify-between border-b border-[#D6E1EA] px-3 py-2.5 dark:border-white/[0.08]">
                  <span className="text-[12px] font-semibold text-[#102F4C] dark:text-[#F8FAFC]">
                    Current bill ({totals.itemCount})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      if (cart.length > 0) {
                        setHeldNotice(true);
                      }
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-[#24658F] hover:text-[#102F4C] dark:text-[#38BDF8] dark:hover:text-[#F8FAFC]"
                  >
                    <PauseCircle className="h-3.5 w-3.5" />
                    Hold sale
                  </button>
                </div>

                <div className="flex-1 divide-y divide-[#E6EEF4] px-3 py-1 dark:divide-white/[0.06]">
                  {cart.length === 0 ? (
                    <p className="py-8 text-center text-[12px] text-[#50697D] dark:text-[#94A3B8]">
                      Add products to preview checkout totals.
                    </p>
                  ) : (
                    cart.map((row) => (
                      <div key={row.sku} className="flex items-center justify-between gap-2 py-2">
                        <div className="min-w-0">
                          <p className="truncate text-[12px] font-medium text-[#102F4C] dark:text-[#F8FAFC]">
                            {row.name}
                          </p>
                          <p className="font-mono text-[11px] text-[#50697D] tabular-nums dark:text-[#94A3B8]">
                            {formatPosCurrency(row.price)} ea
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateQty(row.sku, -1)}
                            aria-label={`Decrease quantity for ${row.name}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-[3px] border border-[#D6E1EA] bg-white text-[#102F4C] hover:bg-[#EEF3F7] dark:border-white/[0.12] dark:bg-[#071326] dark:text-[#E2E8F0] dark:hover:bg-white/[0.08]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center font-mono text-[12px] tabular-nums dark:text-[#F8FAFC]">
                            {row.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(row.sku, 1)}
                            aria-label={`Increase quantity for ${row.name}`}
                            className="inline-flex h-6 w-6 items-center justify-center rounded-[3px] border border-[#D6E1EA] bg-white text-[#102F4C] hover:bg-[#EEF3F7] dark:border-white/[0.12] dark:bg-[#071326] dark:text-[#E2E8F0] dark:hover:bg-white/[0.08]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="border-t border-[#D6E1EA] bg-white p-3 dark:border-white/[0.08] dark:bg-[#071326]/90">
                  <div className="mb-2.5 grid grid-cols-2 gap-1.5 text-[11px] font-medium">
                    <button
                      type="button"
                      onClick={() => setPaymentMode("cash")}
                      className={`rounded-[3px] border px-2 py-1.5 transition-colors ${
                        paymentMode === "cash"
                          ? "border-[#12395C] bg-[#12395C] text-white dark:border-[#38BDF8]/50 dark:bg-[#38BDF8]/20 dark:text-[#38BDF8]"
                          : "border-[#D6E1EA] text-[#38546A] hover:bg-[#F4F7FA] dark:border-white/[0.1] dark:text-[#94A3B8] dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      Single cash
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMode("split")}
                      className={`rounded-[3px] border px-2 py-1.5 transition-colors ${
                        paymentMode === "split"
                          ? "border-[#12395C] bg-[#12395C] text-white dark:border-[#38BDF8]/50 dark:bg-[#38BDF8]/20 dark:text-[#38BDF8]"
                          : "border-[#D6E1EA] text-[#38546A] hover:bg-[#F4F7FA] dark:border-white/[0.1] dark:text-[#94A3B8] dark:hover:bg-white/[0.06]"
                      }`}
                    >
                      Split payment
                    </button>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-[12px] font-medium text-[#50697D] dark:text-[#94A3B8]">Sample total</span>
                    <span className="font-mono text-[18px] font-semibold text-[#102F4C] tabular-nums dark:text-[#F8FAFC]">
                      {formatPosCurrency(totals.total)}
                    </span>
                  </div>
                  {paymentMode === "split" && (
                    <div className="mt-1 flex justify-between font-mono text-[11px] text-[#50697D] tabular-nums dark:text-[#94A3B8]">
                      <span>Cash: {formatPosCurrency(totals.total * 0.5)}</span>
                      <span>Card: {formatPosCurrency(totals.total - totals.total * 0.5)}</span>
                    </div>
                  )}
                  {heldNotice && (
                    <p className="mt-2 rounded-[3px] bg-[#E7F4F8] px-2 py-1 text-[11px] font-medium text-[#12395C] dark:bg-[#38BDF8]/15 dark:text-[#7DD3FC]">
                      Sale held in queue — counter free for next customer.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === "inventory" && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-[13px] font-semibold text-[#102F4C] dark:text-[#F8FAFC]">
                  Stock ledger & adjustments
                </h4>
                <span className="font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">
                  Physical count ready
                </span>
              </div>
              <div className="overflow-x-auto rounded-[4px] border border-[#D6E1EA] dark:border-white/[0.08]">
                <table className="w-full min-w-[440px] border-collapse text-left text-[12px]">
                  <thead className="bg-[#F4F7FA] text-[#50697D] dark:bg-[#0B1B33] dark:text-[#94A3B8]">
                    <tr>
                      <th className="px-3 py-2 font-medium">SKU</th>
                      <th className="px-3 py-2 font-medium">Item</th>
                      <th className="px-3 py-2 font-medium">Unit</th>
                      <th className="px-3 py-2 text-right font-medium">On hand</th>
                      <th className="px-3 py-2 text-right font-medium">Condition</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6EEF4] dark:divide-white/[0.06]">
                    {SALEVIX_ITEMS.map((item, idx) => (
                      <tr key={item.sku} className="bg-white dark:bg-[#071326]">
                        <td className="px-3 py-2.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">
                          {item.sku}
                        </td>
                        <td className="px-3 py-2.5 font-medium text-[#102F4C] dark:text-[#F8FAFC]">{item.name}</td>
                        <td className="px-3 py-2.5 text-[#50697D] dark:text-[#94A3B8]">{item.unit}</td>
                        <td className="px-3 py-2.5 text-right font-mono tabular-nums text-[#102F4C] dark:text-[#E2E8F0]">
                          {item.stock}
                        </td>
                        <td className="px-3 py-2.5 text-right text-[11px] text-[#2D485D] dark:text-[#7DD3FC]">
                          {idx === 2 ? "1 damaged logged" : "Available"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[12px] text-[#50697D] dark:text-[#94A3B8]">
                Record damaged or expired items separately and adjust quantities after physical counts.
              </p>
            </div>
          )}

          {activeTab === "reports" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="text-[13px] font-semibold text-[#102F4C] dark:text-[#F8FAFC]">
                    Sales, expenses & product performance
                  </h4>
                  <p className="text-[12px] text-[#50697D] dark:text-[#94A3B8]">
                    Review daily summaries and export clean files for accounting.
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {["PDF", "Excel", "CSV"].map((format) => (
                    <button
                      key={format}
                      type="button"
                      onClick={() => setExportNotice(`${format} export layout previewed.`)}
                      className="inline-flex items-center gap-1 rounded-[3px] border border-[#C4D4DF] bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#12395C] hover:bg-[#F2F9FB] dark:border-white/[0.12] dark:bg-[#0B1B33] dark:text-[#E2E8F0] dark:hover:bg-white/[0.08]"
                    >
                      <FileDown className="h-3.5 w-3.5" />
                      {format}
                    </button>
                  ))}
                </div>
              </div>
              {exportNotice && (
                <p className="flex items-center gap-1.5 rounded-[4px] bg-[#E7F4F8] px-3 py-2 text-[12px] font-medium text-[#12395C] dark:bg-[#38BDF8]/15 dark:text-[#7DD3FC]">
                  <Check className="h-3.5 w-3.5" />
                  {exportNotice}
                </p>
              )}
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Sales register", note: "Item-level & daily totals" },
                  { label: "Expense sheet", note: "Store operating entries" },
                  { label: "Top-moving stock", note: "Quantity & margin view" },
                ].map((card) => (
                  <div
                    key={card.label}
                    className="rounded-[4px] border border-[#D6E1EA] bg-[#F7FAFC] p-3 dark:border-white/[0.08] dark:bg-[#0B1B33]/65"
                  >
                    <p className="text-[12px] font-semibold text-[#102F4C] dark:text-[#F8FAFC]">{card.label}</p>
                    <p className="mt-1 text-[11px] text-[#50697D] dark:text-[#94A3B8]">{card.note}</p>
                    <div className="mt-3 flex h-10 items-end gap-1" aria-hidden="true">
                      <span className="w-full rounded-t-[2px] bg-[#C4D4DF] dark:bg-[#1E3A5F]" style={{ height: "42%" }} />
                      <span className="w-full rounded-t-[2px] bg-[#8BBDD0] dark:bg-[#0284C7]/70" style={{ height: "64%" }} />
                      <span className="w-full rounded-t-[2px] bg-[#24658F] dark:bg-[#38BDF8]" style={{ height: "80%" }} />
                      <span className="w-full rounded-t-[2px] bg-[#12395C] dark:bg-[#22D3EE]" style={{ height: "58%" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "ledgers" && (
            <div className="space-y-3">
              <h4 className="text-[13px] font-semibold text-[#102F4C] dark:text-[#F8FAFC]">
                Customer credit & supplier vouchers
              </h4>
              <div className="overflow-x-auto rounded-[4px] border border-[#D6E1EA] dark:border-white/[0.08]">
                <table className="w-full min-w-[440px] border-collapse text-left text-[12px]">
                  <thead className="bg-[#F4F7FA] text-[#50697D] dark:bg-[#0B1B33] dark:text-[#94A3B8]">
                    <tr>
                      <th className="px-3 py-2 font-medium">Voucher</th>
                      <th className="px-3 py-2 font-medium">Account</th>
                      <th className="px-3 py-2 font-medium">Type</th>
                      <th className="px-3 py-2 text-right font-medium">Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6EEF4] bg-white dark:divide-white/[0.06] dark:bg-[#071326]">
                    <tr>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">RV-104</td>
                      <td className="px-3 py-2.5 font-medium dark:text-[#F8FAFC]">Sample Customer Account</td>
                      <td className="px-3 py-2.5 text-[#24658F] dark:text-[#38BDF8]">Receipt voucher</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[11px] dark:text-[#CBD5E1]">Credit settled</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">PV-087</td>
                      <td className="px-3 py-2.5 font-medium dark:text-[#F8FAFC]">Sample Supplier Account</td>
                      <td className="px-3 py-2.5 text-[#12395C] dark:text-[#7DD3FC]">Payment voucher</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[11px] dark:text-[#CBD5E1]">Purchase invoice</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">RV-105</td>
                      <td className="px-3 py-2.5 font-medium dark:text-[#F8FAFC]">Wholesale Walk-in Ledger</td>
                      <td className="px-3 py-2.5 text-[#24658F] dark:text-[#38BDF8]">Opening balance</td>
                      <td className="px-3 py-2.5 text-right font-mono text-[11px] dark:text-[#CBD5E1]">Pending due</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-[12px] text-[#50697D] dark:text-[#94A3B8]">
                Every credit entry and supplier payment ties directly back to a numbered voucher.
              </p>
            </div>
          )}

          {activeTab === "purchases" && (
            <div className="space-y-3">
              <h4 className="text-[13px] font-semibold text-[#102F4C] dark:text-[#F8FAFC]">
                Supplier purchases & returns workspace
              </h4>
              <div className="divide-y divide-[#E6EEF4] rounded-[4px] border border-[#D6E1EA] bg-white text-[12px] dark:divide-white/[0.06] dark:border-white/[0.08] dark:bg-[#0B1B33]/55">
                {[
                  { ref: "PO-312", flow: "Supplier purchase", desc: "Incoming stock added to store inventory" },
                  { ref: "PR-019", flow: "Purchase return", desc: "Short-dated carton returned to distributor" },
                  { ref: "SR-044", flow: "Sales return", desc: "Unopened item exchanged at counter" },
                ].map((entry) => (
                  <div key={entry.ref} className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-3">
                    <div>
                      <p className="font-semibold text-[#102F4C] dark:text-[#F8FAFC]">{entry.flow}</p>
                      <p className="text-[#50697D] dark:text-[#94A3B8]">{entry.desc}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[#24658F] dark:text-[#38BDF8]">{entry.ref}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "staff" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-[4px] border border-[#D6E1EA] bg-[#F7FAFC] p-3.5 dark:border-white/[0.08] dark:bg-[#0B1B33]/65">
                <div className="flex items-center gap-2 text-[#12395C] dark:text-[#38BDF8]">
                  <Users className="h-4 w-4" />
                  <h4 className="text-[12px] font-semibold dark:text-[#F8FAFC]">Cashier permissions</h4>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-[12px] text-[#2D485D] dark:text-[#94A3B8]">
                  <li>Counter billing & hold sale</li>
                  <li>Opening cash verification</li>
                  <li>Closing drawer count</li>
                </ul>
              </div>
              <div className="rounded-[4px] border border-[#D6E1EA] bg-[#F7FAFC] p-3.5 dark:border-white/[0.08] dark:bg-[#0B1B33]/65">
                <div className="flex items-center gap-2 text-[#12395C] dark:text-[#38BDF8]">
                  <Database className="h-4 w-4" />
                  <h4 className="text-[12px] font-semibold dark:text-[#F8FAFC]">Local data backups</h4>
                </div>
                <p className="mt-2.5 text-[12px] leading-5 text-[#2D485D] dark:text-[#94A3B8]">
                  Back up store records from the desktop app before closing the counter each day.
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-[#24658F] dark:text-[#7DD3FC]">
                  <Archive className="h-3.5 w-3.5" />
                  Store archive saved locally
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#D6E1EA] bg-[#F7FAFC] px-3.5 py-2 text-[11px] text-[#50697D] dark:border-white/[0.08] dark:bg-[#050E1D] dark:text-[#94A3B8]">
        <span>Illustrative interface preview</span>
        <span>Windows desktop workflow</span>
      </div>
    </div>
  );
}

export function GrainvixPreview() {
  const [view, setView] = useState<"arrivals" | "deals" | "daily">("arrivals");

  return (
    <div className="overflow-hidden rounded-[8px] border border-[#C4D4DF] bg-white text-[#102F4C] shadow-[0_18px_48px_-28px_rgba(12,36,59,0.28)] dark:border-white/[0.1] dark:bg-[#071326] dark:text-[#F8FAFC] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.7)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6E1EA] bg-[#EEF3F7] px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#0B1B33]">
        <span className="text-[12px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]">
          Grainvix · Galla Mandi Desk
        </span>
        <div className="flex items-center gap-1">
          {(
            [
              ["arrivals", "Arrivals"],
              ["deals", "Deals & commission"],
              ["daily", "Daily sheet"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              className={`rounded-[3px] px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                view === id
                  ? "bg-[#12395C] text-white dark:bg-[#38BDF8]/15 dark:text-[#38BDF8] dark:ring-1 dark:ring-[#38BDF8]/30"
                  : "text-[#38546A] hover:bg-[#DCE7EF] dark:text-[#94A3B8] dark:hover:bg-white/[0.06] dark:hover:text-[#F8FAFC]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {view === "arrivals" && (
          <div className="overflow-x-auto rounded-[4px] border border-[#D6E1EA] dark:border-white/[0.08]">
            <table className="w-full min-w-[440px] border-collapse text-left text-[12px]">
              <thead className="bg-[#F4F7FA] text-[#50697D] dark:bg-[#0B1B33] dark:text-[#94A3B8]">
                <tr>
                  <th className="px-3 py-2 font-medium">Lot</th>
                  <th className="px-3 py-2 font-medium">Commodity</th>
                  <th className="px-3 py-2 font-medium">Party</th>
                  <th className="px-3 py-2 text-right font-medium">Stage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EEF4] bg-white dark:divide-white/[0.06] dark:bg-[#071326]">
                <tr>
                  <td className="px-3 py-2.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">AR-01</td>
                  <td className="px-3 py-2.5 font-medium dark:text-[#F8FAFC]">Wheat (Bagged Lot)</td>
                  <td className="px-3 py-2.5 text-[#2D485D] dark:text-[#CBD5E1]">Sample Grower A</td>
                  <td className="px-3 py-2.5 text-right text-[#24658F] dark:text-[#38BDF8]">Recorded</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">AR-02</td>
                  <td className="px-3 py-2.5 font-medium dark:text-[#F8FAFC]">Basmati Paddy</td>
                  <td className="px-3 py-2.5 text-[#2D485D] dark:text-[#CBD5E1]">Sample Grower B</td>
                  <td className="px-3 py-2.5 text-right text-[#24658F] dark:text-[#38BDF8]">Ready for deal</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">AR-03</td>
                  <td className="px-3 py-2.5 font-medium dark:text-[#F8FAFC]">Yellow Maize</td>
                  <td className="px-3 py-2.5 text-[#2D485D] dark:text-[#CBD5E1]">Sample Grower C</td>
                  <td className="px-3 py-2.5 text-right text-[#24658F] dark:text-[#38BDF8]">Lot logged</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {view === "deals" && (
          <div className="space-y-2.5 text-[12px]">
            {[
              { ref: "DL-11", pair: "Sample Grower A → Buyer Office 1", detail: "Commodity deal & commission linked to party ledger" },
              { ref: "DL-12", pair: "Sample Grower B → Buyer Office 2", detail: "Party balance updated for end-of-day settlement" },
            ].map((deal) => (
              <div key={deal.ref} className="rounded-[4px] border border-[#D6E1EA] bg-[#F7FAFC] p-3.5 dark:border-white/[0.08] dark:bg-[#0B1B33]/65">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#102F4C] dark:text-[#F8FAFC]">{deal.pair}</span>
                  <span className="font-mono text-[11px] text-[#24658F] dark:text-[#38BDF8]">{deal.ref}</span>
                </div>
                <p className="mt-1 text-[#50697D] dark:text-[#94A3B8]">{deal.detail}</p>
              </div>
            ))}
          </div>
        )}

        {view === "daily" && (
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { title: "Arrivals logged", desc: "Grouped by lot and commodity for quick verification" },
              { title: "Deals finalized", desc: "Buyer, seller, and trade notes side by side" },
              { title: "Commission ledger", desc: "Clean daily totals without paper slips" },
            ].map((block) => (
              <div key={block.title} className="rounded-[4px] border border-[#D6E1EA] bg-[#F7FAFC] p-3.5 dark:border-white/[0.08] dark:bg-[#0B1B33]/65">
                <p className="text-[12px] font-semibold text-[#102F4C] dark:text-[#F8FAFC]">{block.title}</p>
                <p className="mt-1.5 text-[12px] leading-5 text-[#50697D] dark:text-[#94A3B8]">{block.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#D6E1EA] bg-[#F7FAFC] px-4 py-2 text-[11px] text-[#50697D] dark:border-white/[0.08] dark:bg-[#050E1D] dark:text-[#94A3B8]">
        <span>Illustrative interface preview</span>
        <span>Market operations layout</span>
      </div>
    </div>
  );
}

export function AnyvixPreview() {
  const [sessionState, setSessionState] = useState<"ready" | "connected">("ready");

  return (
    <div className="overflow-hidden rounded-[8px] border border-[#C4D4DF] bg-white text-[#102F4C] shadow-[0_18px_48px_-28px_rgba(12,36,59,0.28)] dark:border-white/[0.1] dark:bg-[#071326] dark:text-[#F8FAFC] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-between border-b border-[#D6E1EA] bg-[#EEF3F7] px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#0B1B33]">
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]">
          <MonitorSmartphone className="h-4 w-4 text-[#24658F] dark:text-[#38BDF8]" />
          Anyvix · Remote Support
        </span>
        <span className="font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">
          {sessionState === "connected" ? "Session active" : "Ready to connect"}
        </span>
      </div>

      <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-between rounded-[4px] border border-[#D6E1EA] bg-[#F7FAFC] p-4 dark:border-white/[0.08] dark:bg-[#0B1B33]/65">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#50697D] dark:text-[#94A3B8]">
              This workstation
            </p>
            <p className="mt-2 font-mono text-[22px] font-medium tracking-[0.06em] text-[#102F4C] tabular-nums dark:text-[#F8FAFC]">
              482 · 910 · 304
            </p>
            <p className="mt-1.5 text-[12px] text-[#50697D] dark:text-[#94A3B8]">
              Share this session code with a teammate when you need assistance.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              setSessionState((prev) => (prev === "ready" ? "connected" : "ready"))
            }
            className={`mt-5 w-full rounded-[3px] px-3 py-2 text-[12px] font-semibold transition-colors ${
              sessionState === "connected"
                ? "border border-[#C4D4DF] bg-white text-[#102F4C] hover:bg-[#EEF3F7] dark:border-white/[0.14] dark:bg-[#071326] dark:text-[#E2E8F0] dark:hover:bg-white/[0.08]"
                : "bg-[#12395C] text-white hover:bg-[#1B4D73] dark:bg-[#38BDF8] dark:text-[#04111D] dark:hover:bg-[#7DD3FC]"
            }`}
          >
            {sessionState === "connected" ? "End preview session" : "Preview support session"}
          </button>
        </div>

        <div className="flex min-h-[190px] flex-col justify-between rounded-[4px] border border-[#D6E1EA] bg-[#0F2D49] p-4 text-white dark:border-white/[0.08] dark:bg-[#050E1D]">
          <div className="flex items-center justify-between">
            <BrandMark className="h-4 w-auto" />
            <span className="font-mono text-[11px] text-[#9DC8D8]">
              {sessionState === "connected" ? "Counter Terminal 02" : "Remote desk view"}
            </span>
          </div>
          <div className="my-5 space-y-2">
            {sessionState === "connected" ? (
              <>
                <p className="text-[14px] font-semibold">Connected to remote workstation</p>
                <p className="text-[12px] leading-5 text-[#C5D8E5]">
                  Direct screen view and straightforward controls keep troubleshooting quick for both sides.
                </p>
              </>
            ) : (
              <>
                <p className="text-[14px] font-semibold">Simple sessions for busy teams</p>
                <p className="text-[12px] leading-5 text-[#C5D8E5]">
                  Connect to a remote counter or office PC without navigating cluttered support menus.
                </p>
              </>
            )}
          </div>
          <div className="flex items-center gap-3 border-t border-white/15 pt-3 text-[11px] text-[#B0C8D9]">
            <span>Fast connection</span>
            <span aria-hidden="true">·</span>
            <span>Team support</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#D6E1EA] bg-[#F7FAFC] px-4 py-2 text-[11px] text-[#50697D] dark:border-white/[0.08] dark:bg-[#050E1D] dark:text-[#94A3B8]">
        <span>Illustrative interface preview</span>
        <span>Remote desktop layout</span>
      </div>
    </div>
  );
}

export function RetailvixPosPreview() {
  const catalog = [
    { id: "p1", name: "Cotton T-Shirt", price: 14.0 },
    { id: "p2", name: "Leather Belt", price: 18.5 },
    { id: "p3", name: "Canvas Tote", price: 9.75 },
    { id: "p4", name: "Notebook Set", price: 6.25 },
  ];

  const [lines, setLines] = useState<{ id: string; name: string; price: number; qty: number }[]>([
    { id: "p1", name: "Cotton T-Shirt", price: 14.0, qty: 1 },
    { id: "p4", name: "Notebook Set", price: 6.25, qty: 2 },
  ]);

  const totals = calculateCartTotals(lines);

  const add = (product: (typeof catalog)[number]) => {
    setLines((prev) => {
      const hit = prev.find((l) => l.id === product.id);
      if (hit) {
        return prev.map((l) => (l.id === product.id ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  return (
    <div className="overflow-hidden rounded-[8px] border border-[#C4D4DF] bg-white text-[#102F4C] shadow-[0_18px_48px_-28px_rgba(12,36,59,0.28)] dark:border-white/[0.1] dark:bg-[#071326] dark:text-[#F8FAFC] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-between border-b border-[#D6E1EA] bg-[#EEF3F7] px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#0B1B33]">
        <span className="text-[12px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]">
          Retailvix POS · Checkout Register
        </span>
        <span className="font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">
          Fast billing view
        </span>
      </div>

      <div className="grid gap-4 p-4 sm:p-5 md:grid-cols-[1fr_0.9fr]">
        <div className="grid grid-cols-2 gap-2.5">
          {catalog.map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => add(product)}
              className="flex flex-col justify-between rounded-[4px] border border-[#D6E1EA] bg-[#F7FAFC] p-3 text-left transition-colors hover:border-[#39A8C6] hover:bg-[#F2F9FB] dark:border-white/[0.08] dark:bg-[#0B1B33]/65 dark:hover:border-[#38BDF8]/50 dark:hover:bg-[#0E2240]"
            >
              <span className="text-[13px] font-semibold text-[#102F4C] dark:text-[#F8FAFC]">{product.name}</span>
              <span className="mt-3 font-mono text-[12px] text-[#24658F] tabular-nums dark:text-[#38BDF8]">
                {formatPosCurrency(product.price)}
              </span>
            </button>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-[4px] border border-[#D6E1EA] bg-white p-3.5 dark:border-white/[0.08] dark:bg-[#0B1B33]/50">
          <div>
            <div className="flex items-center justify-between border-b border-[#E6EEF4] pb-2 dark:border-white/[0.08]">
              <span className="text-[12px] font-semibold dark:text-[#F8FAFC]">Receipt summary</span>
              <button
                type="button"
                onClick={() => setLines([])}
                aria-label="Clear sample receipt"
                className="inline-flex items-center gap-1 text-[11px] text-[#50697D] hover:text-[#102F4C] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]"
              >
                <Trash2 className="h-3 w-3" />
                Clear
              </button>
            </div>
            <div className="mt-2 space-y-1.5 text-[12px]">
              {lines.length === 0 ? (
                <p className="py-4 text-center text-[#50697D] dark:text-[#94A3B8]">Tap an item to begin checkout.</p>
              ) : (
                lines.map((line) => (
                  <div key={line.id} className="flex justify-between gap-2">
                    <span className="truncate text-[#2D485D] dark:text-[#CBD5E1]">
                      {line.qty}× {line.name}
                    </span>
                    <span className="font-mono text-[#102F4C] tabular-nums dark:text-[#F8FAFC]">
                      {formatPosCurrency(line.price * line.qty)}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="mt-4 flex items-baseline justify-between border-t border-[#D6E1EA] pt-2.5 dark:border-white/[0.08]">
            <span className="text-[12px] font-medium text-[#50697D] dark:text-[#94A3B8]">
              Total ({totals.itemCount} items)
            </span>
            <span className="font-mono text-[17px] font-semibold text-[#102F4C] tabular-nums dark:text-[#F8FAFC]">
              {formatPosCurrency(totals.total)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#D6E1EA] bg-[#F7FAFC] px-4 py-2 text-[11px] text-[#50697D] dark:border-white/[0.08] dark:bg-[#050E1D] dark:text-[#94A3B8]">
        <span>Illustrative interface preview</span>
        <span>Point-of-sale layout</span>
      </div>
    </div>
  );
}

export function PestvixPreview() {
  const [view, setView] = useState<"batches" | "billing" | "ledgers">("batches");

  return (
    <div className="overflow-hidden rounded-[8px] border border-[#C4D4DF] bg-white text-[#102F4C] shadow-[0_18px_48px_-28px_rgba(12,36,59,0.28)] dark:border-white/[0.1] dark:bg-[#071326] dark:text-[#F8FAFC] dark:shadow-[0_24px_60px_-28px_rgba(0,0,0,0.7)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D6E1EA] bg-[#EEF3F7] px-4 py-2.5 dark:border-white/[0.08] dark:bg-[#0B1B33]">
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]">
          <img
            src="/assets/logos/pestvix-mark.png"
            alt="PestVix logo"
            className="h-4 w-4 object-contain"
          />
          PestVix · Pesticide Shop Desk
        </span>
        <div className="flex items-center gap-1">
          {(
            [
              ["batches", "Batch & expiry"],
              ["billing", "Counter billing"],
              ["ledgers", "Farmer & dealer"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setView(id)}
              className={`rounded-[3px] px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                view === id
                  ? "bg-[#12395C] text-white dark:bg-[#38BDF8]/15 dark:text-[#38BDF8] dark:ring-1 dark:ring-[#38BDF8]/30"
                  : "text-[#38546A] hover:bg-[#DCE7EF] dark:text-[#94A3B8] dark:hover:bg-white/[0.06] dark:hover:text-[#F8FAFC]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {view === "batches" && (
          <div className="overflow-x-auto rounded-[4px] border border-[#D6E1EA] dark:border-white/[0.08]">
            <table className="w-full min-w-[440px] border-collapse text-left text-[12px]">
              <thead className="bg-[#F4F7FA] text-[#50697D] dark:bg-[#0B1B33] dark:text-[#94A3B8]">
                <tr>
                  <th className="px-3 py-2 font-medium">Batch</th>
                  <th className="px-3 py-2 font-medium">Product</th>
                  <th className="px-3 py-2 font-medium">Pack</th>
                  <th className="px-3 py-2 text-right font-medium">Expiry tracking</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6EEF4] bg-white dark:divide-white/[0.06] dark:bg-[#071326]">
                <tr>
                  <td className="px-3 py-2.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">BT-204</td>
                  <td className="px-3 py-2.5 font-medium dark:text-[#F8FAFC]">Sample Herbicide Pack</td>
                  <td className="px-3 py-2.5 text-[#2D485D] dark:text-[#CBD5E1]">500 ml bottle</td>
                  <td className="px-3 py-2.5 text-right text-[#1C7D5A] dark:text-emerald-400">Active batch</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">BT-209</td>
                  <td className="px-3 py-2.5 font-medium dark:text-[#F8FAFC]">Sample Insecticide</td>
                  <td className="px-3 py-2.5 text-[#2D485D] dark:text-[#CBD5E1]">1 L bottle</td>
                  <td className="px-3 py-2.5 text-right text-[#24658F] dark:text-[#38BDF8]">Tracked on shelf</td>
                </tr>
                <tr>
                  <td className="px-3 py-2.5 font-mono text-[11px] text-[#50697D] dark:text-[#94A3B8]">BT-214</td>
                  <td className="px-3 py-2.5 font-medium dark:text-[#F8FAFC]">Sample Fungicide</td>
                  <td className="px-3 py-2.5 text-[#2D485D] dark:text-[#CBD5E1]">250 g pouch</td>
                  <td className="px-3 py-2.5 text-right text-[#8A5A1A] dark:text-amber-300">Review near-expiry</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}

        {view === "billing" && (
          <div className="grid gap-3 sm:grid-cols-2 text-[12px]">
            {[
              {
                title: "Cash & credit counter sales",
                desc: "Prepare clean invoices by product name, company, pack size, and batch number.",
              },
              {
                title: "Purchase & distributor returns",
                desc: "Log incoming supplier stock and manage seasonal or damaged returns clearly.",
              },
            ].map((card) => (
              <div key={card.title} className="rounded-[4px] border border-[#D6E1EA] bg-[#F7FAFC] p-3.5 dark:border-white/[0.08] dark:bg-[#0B1B33]/65">
                <p className="font-semibold text-[#102F4C] dark:text-[#F8FAFC]">{card.title}</p>
                <p className="mt-1.5 leading-5 text-[#50697D] dark:text-[#94A3B8]">{card.desc}</p>
              </div>
            ))}
          </div>
        )}

        {view === "ledgers" && (
          <div className="grid gap-3 sm:grid-cols-3 text-[12px]">
            {[
              { title: "Farmer accounts", desc: "Seasonal credit sales & clear recovery entries" },
              { title: "Company ledgers", desc: "Track distributor purchases, payments & balances" },
              { title: "Daily summary", desc: "Sales, stock movement, and receivables in one view" },
            ].map((block) => (
              <div key={block.title} className="rounded-[4px] border border-[#D6E1EA] bg-[#F7FAFC] p-3.5 dark:border-white/[0.08] dark:bg-[#0B1B33]/65">
                <p className="font-semibold text-[#102F4C] dark:text-[#F8FAFC]">{block.title}</p>
                <p className="mt-1.5 leading-5 text-[#50697D] dark:text-[#94A3B8]">{block.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#D6E1EA] bg-[#F7FAFC] px-4 py-2 text-[11px] text-[#50697D] dark:border-white/[0.08] dark:bg-[#050E1D] dark:text-[#94A3B8]">
        <span>Illustrative interface preview</span>
        <span>Pesticide shop workflow</span>
      </div>
    </div>
  );
}

