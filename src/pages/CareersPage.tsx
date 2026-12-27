import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteLayout } from "../components/SiteLayout";
import { COMPANY, PRODUCTS } from "../data/siteData";

export function CareersPage() {
  return (
    <SiteLayout pageTitle="Careers | TwinSoft Lab">
      <section className="border-b border-[#D6E1EA] bg-white dark:border-white/[0.08] dark:bg-[#061224]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 2xl:max-w-[1560px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
            Careers at TwinSoft Lab
          </p>
          <h1 className="mt-4 max-w-[780px] text-[clamp(2.3rem,4vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#102F4C] dark:text-[#F8FAFC]">
            Good software starts with understanding how people work.
          </h1>
          <p className="mt-6 max-w-[640px] text-[16px] leading-7 text-[#50697D] dark:text-[#94A3B8]">
            TwinSoft Lab builds software for shops, retailers, grain markets,
            and support teams. We publish open roles on this page whenever
            positions are available.
          </p>
        </div>
      </section>

      <section className="border-b border-[#D6E1EA] bg-[#F4F7FA] dark:border-white/[0.08] dark:bg-[#040B18]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 2xl:max-w-[1560px]">
          <div className="grid gap-6 border-y border-[#12395C] py-10 dark:border-[#38BDF8]/40 lg:grid-cols-[200px_1fr] lg:gap-12">
            <span className="font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-[#227996] dark:text-[#38BDF8]">
              Current status
            </span>
            <div>
              <h2 className="text-[clamp(1.6rem,2.4vw,2.1rem)] font-semibold tracking-[-0.03em] text-[#102F4C] dark:text-[#F8FAFC]">
                No open positions are listed right now.
              </h2>
              <p className="mt-3 max-w-[640px] text-[15px] leading-7 text-[#50697D] dark:text-[#94A3B8]">
                The TwinSoft Lab website does not currently publish active
                vacancies. For future opportunities, you are welcome to
                introduce yourself directly by email or through our inquiry
                form.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${COMPANY.email}?subject=Career%20inquiry`}
                  className="inline-flex items-center gap-2 rounded-[3px] bg-[#12395C] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1B4D73] dark:bg-[#38BDF8] dark:text-[#031120] dark:hover:bg-[#7DD3FC]"
                >
                  <Mail className="h-4 w-4" />
                  Email {COMPANY.email}
                </a>
                <Link
                  to="/contact?topic=Career%20inquiry"
                  className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#BCCCD8] bg-white px-5 py-3 text-[14px] font-semibold text-[#102F4C] transition-colors hover:bg-[#F2F9FB] dark:border-white/[0.15] dark:bg-white/[0.04] dark:text-[#F8FAFC] dark:hover:bg-white/[0.08]"
                >
                  Send a career note
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-[#061224]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 2xl:max-w-[1560px]">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
                What we work on
              </p>
              <h2 className="mt-2.5 text-[26px] font-semibold tracking-[-0.03em] text-[#102F4C] dark:text-[#F8FAFC]">
                Products maintained by TwinSoft Lab
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#12395C] hover:text-[#227996] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
            >
              View product suite
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                to={`/products/${product.slug}`}
                className="group border-t border-[#D6E1EA] pt-5 transition-colors hover:border-[#12395C] dark:border-white/[0.1] dark:hover:border-[#38BDF8]"
              >
                <span className="font-mono text-[11px] font-medium text-[#227996] dark:text-[#38BDF8]">
                  {product.number} · {product.label}
                </span>
                <h3 className="mt-2 text-[18px] font-semibold text-[#102F4C] group-hover:text-[#24658F] dark:text-[#F8FAFC] dark:group-hover:text-[#38BDF8]">
                  {product.name}
                </h3>
                <p className="mt-2 text-[14px] leading-6 text-[#50697D] dark:text-[#94A3B8]">
                  {product.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
