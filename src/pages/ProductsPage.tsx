import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteLayout } from "../components/SiteLayout";
import { AnyvixPreview } from "../components/previews/ProductPreviews";
import {
  REAL_APP_SCREENSHOTS,
  RealAppScreenshotFrame,
} from "../components/previews/RealAppScreenshotFrame";
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategory,
  type ProductSlug,
} from "../data/siteData";
import { filterProductsByCategory } from "../lib/siteLogic";

function renderProductPreview(slug: ProductSlug) {
  switch (slug) {
    case "salevix-one":
      return (
        <RealAppScreenshotFrame meta={REAL_APP_SCREENSHOTS["salevix-one"]} />
      );
    case "grainvix":
      return <RealAppScreenshotFrame meta={REAL_APP_SCREENSHOTS.grainvix} />;
    case "anyvix":
      return <AnyvixPreview />;
    case "retailvix-pos":
      return (
        <RealAppScreenshotFrame meta={REAL_APP_SCREENSHOTS["retailvix-pos"]} />
      );
    case "pestvix":
      return <RealAppScreenshotFrame meta={REAL_APP_SCREENSHOTS.pestvix} />;
  }
}

export function ProductsPage() {
  const [category, setCategory] = useState<ProductCategory>("all");
  const filteredProducts = filterProductsByCategory(PRODUCTS, category);

  return (
    <SiteLayout pageTitle="Products | TwinSoft Lab">
      <section className="border-b border-[#D6E1EA] bg-white dark:border-white/[0.08] dark:bg-[#061224]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20 2xl:max-w-[1560px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
            Product suite
          </p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
            <h1 className="max-w-[780px] text-[clamp(2.3rem,4vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#102F4C] dark:text-[#F8FAFC]">
              Five focused products built for everyday business work.
            </h1>
            <p className="max-w-[460px] text-[16px] leading-7 text-[#50697D] dark:text-[#94A3B8] lg:justify-self-end">
              From offline desktop ERP for retail shops and supermarkets to
              galla mandi suites, pesticide shop software, and remote support,
              each tool addresses one operational need cleanly.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter software by category"
            className="mt-10 flex flex-wrap gap-2 border-t border-[#D6E1EA] pt-6 dark:border-white/[0.08]"
          >
            {PRODUCT_CATEGORIES.map((item) => {
              const isActive = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(item.id)}
                  className={`whitespace-nowrap rounded-[3px] border px-4 py-2 text-[13px] font-semibold transition-colors ${
                    isActive
                      ? "border-[#12395C] bg-[#12395C] text-white dark:border-[#22D3EE] dark:bg-[#22D3EE] dark:text-[#031120]"
                      : "border-[#D6E1EA] bg-[#F7FAFC] text-[#2D485D] hover:border-[#24658F] hover:text-[#102F4C] dark:border-white/[0.12] dark:bg-white/[0.04] dark:text-[#CBD5E1] dark:hover:border-[#38BDF8]/50 dark:hover:text-[#F8FAFC]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-[#D6E1EA] bg-[#F4F7FA] dark:border-white/[0.08] dark:bg-[#040B18]">
        <div className="mx-auto w-full max-w-[1440px] divide-y divide-[#D6E1EA] px-5 dark:divide-white/[0.08] sm:px-8 lg:px-12 2xl:max-w-[1560px]">
          {filteredProducts.map((product) => (
            <article
              key={product.slug}
              className="grid gap-10 py-14 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-14 lg:py-20"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[#50697D] dark:text-[#94A3B8]">
                  <span className="font-mono font-medium text-[#227996] dark:text-[#38BDF8]">
                    {product.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold uppercase tracking-[0.12em]">
                    {product.label}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{product.platform}</span>
                </div>
                <div className="mt-4 flex items-center gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[10px] border border-[#D6E1EA] bg-white p-2 dark:border-white/15">
                    <img
                      src={product.logoMarkUrl}
                      alt={`${product.name} logo`}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <h2 className="text-[clamp(2rem,3vw,2.75rem)] font-semibold tracking-[-0.035em] text-[#102F4C] dark:text-[#F8FAFC]">
                    {product.name}
                  </h2>
                </div>
                <p className="mt-4 text-[16px] leading-7 text-[#2D485D] dark:text-[#CBD5E1]">
                  {product.summary}
                </p>
                <ul className="mt-6 space-y-2 border-t border-[#D6E1EA] pt-5 text-[14px] text-[#2D485D] dark:border-white/[0.08] dark:text-[#94A3B8]">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <span
                        className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#39A8C6] dark:bg-[#22D3EE]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/products/${product.slug}`}
                    className="inline-flex items-center gap-2 rounded-[3px] bg-[#12395C] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1B4D73] dark:bg-[#38BDF8] dark:text-[#031120] dark:hover:bg-[#7DD3FC]"
                  >
                    Open {product.name} details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to={`/contact?product=${product.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#12395C] hover:text-[#227996] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
                  >
                    Inquire
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="min-w-0 overflow-x-auto">{renderProductPreview(product.slug)}</div>
            </article>
          ))}
        </div>
      </section>

      {/* Suite Comparison Table */}
      <section className="bg-white dark:bg-[#061224]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 2xl:max-w-[1560px]">
          <div className="mb-8">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
              At a glance
            </p>
            <h2 className="mt-3 text-[clamp(1.8rem,2.6vw,2.4rem)] font-semibold tracking-[-0.035em] text-[#102F4C] dark:text-[#F8FAFC]">
              Compare the TwinSoft Lab lineup.
            </h2>
          </div>

          <div className="overflow-x-auto border border-[#D6E1EA] dark:border-white/[0.1]">
            <table className="w-full min-w-[760px] border-collapse text-left text-[14px]">
              <thead className="bg-[#F4F7FA] text-[12px] uppercase tracking-[0.1em] text-[#50697D] dark:bg-[#0B1B33] dark:text-[#94A3B8]">
                <tr>
                  <th className="border-b border-[#D6E1EA] px-5 py-3.5 font-semibold dark:border-white/[0.08]">
                    Product
                  </th>
                  <th className="border-b border-[#D6E1EA] px-5 py-3.5 font-semibold dark:border-white/[0.08]">
                    Category
                  </th>
                  <th className="border-b border-[#D6E1EA] px-5 py-3.5 font-semibold dark:border-white/[0.08]">
                    Platform
                  </th>
                  <th className="border-b border-[#D6E1EA] px-5 py-3.5 font-semibold dark:border-white/[0.08]">
                    Primary workflow
                  </th>
                  <th className="border-b border-[#D6E1EA] px-5 py-3.5 text-right font-semibold dark:border-white/[0.08]">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4ECF2] bg-white dark:divide-white/[0.07] dark:bg-[#071326]">
                {PRODUCTS.map((product) => (
                  <tr key={product.slug} className="hover:bg-[#F9FBFD] dark:hover:bg-white/[0.03]">
                    <td className="px-5 py-4 font-semibold text-[#102F4C] dark:text-[#F8FAFC]">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] border border-[#E1EAF0] bg-white p-1 dark:border-white/15">
                          <img
                            src={product.logoMarkUrl}
                            alt={`${product.name} logo`}
                            className="h-full w-full object-contain"
                          />
                        </span>
                        <span className="font-mono text-[12px] font-normal text-[#227996] dark:text-[#38BDF8]">
                          {product.number}
                        </span>
                        <span>{product.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-[#2D485D] dark:text-[#CBD5E1]">{product.label}</td>
                    <td className="px-5 py-4 text-[#2D485D] dark:text-[#CBD5E1]">
                      {product.platform} · {product.deploymentNote}
                    </td>
                    <td className="px-5 py-4 text-[#50697D] dark:text-[#94A3B8]">
                      {product.primaryWorkflow}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        to={`/products/${product.slug}`}
                        className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-[#12395C] hover:text-[#227996] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
                      >
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
