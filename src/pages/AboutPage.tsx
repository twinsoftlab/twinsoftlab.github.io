import { ArrowRight, ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteLayout } from "../components/SiteLayout";
import { BrandLockup } from "../components/BrandMark";
import { useTheme } from "../components/ThemeContext";
import { COMPANY, ENGINEERING_PRINCIPLES, PRODUCTS } from "../data/siteData";

export function AboutPage() {
  const { theme } = useTheme();

  return (
    <SiteLayout pageTitle="About | TwinSoft Lab">
      <section className="border-b border-[#D6E1EA] bg-white dark:border-white/[0.08] dark:bg-[#061224]">
        <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12 2xl:max-w-[1560px]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
              About TwinSoft Lab
            </p>
            <h1 className="mt-4 max-w-[760px] text-[clamp(2.3rem,4vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#102F4C] dark:text-[#F8FAFC]">
              Focused business software built around real daily work.
            </h1>
            <p className="mt-6 max-w-[600px] text-[16px] leading-7 text-[#50697D] dark:text-[#94A3B8]">
              TwinSoft Lab develops practical software products that help
              businesses sell, manage, connect, and grow—spanning retail shop
              counters, supermarkets, grain markets, pesticide stores, and
              remote support teams.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#12395C] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1B4D73] dark:bg-[#38BDF8] dark:text-[#031120] dark:hover:bg-[#7DD3FC]"
              >
                Explore our software
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#12395C] hover:text-[#227996] dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
              >
                Contact our office
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="flex items-center justify-center rounded-xl border border-[#D6E1EA] bg-[#F7FAFC] px-10 py-14 dark:border-white/[0.1] dark:bg-[#0B1B33]/80">
            <BrandLockup tone={theme} size="lg" />
          </div>
        </div>
      </section>

      <section className="border-b border-[#D6E1EA] bg-[#F4F7FA] dark:border-white/[0.08] dark:bg-[#040B18]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 2xl:max-w-[1560px]">
          <div className="mb-10 max-w-[640px]">
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
              Approach
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,2.8vw,2.5rem)] font-semibold tracking-[-0.035em] text-[#102F4C] dark:text-[#F8FAFC]">
              One company. Purpose-built tools.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {ENGINEERING_PRINCIPLES.map((principle) => (
              <article
                key={principle.number}
                className="border-t border-[#12395C] pt-6 dark:border-[#38BDF8]/45"
              >
                <span className="font-mono text-[12px] font-medium text-[#227996] dark:text-[#38BDF8]">
                  {principle.number}
                </span>
                <h3 className="mt-3 text-[20px] font-semibold tracking-[-0.025em] text-[#102F4C] dark:text-[#F8FAFC]">
                  {principle.title}
                </h3>
                <p className="mt-2.5 max-w-[560px] text-[15px] leading-7 text-[#50697D] dark:text-[#94A3B8]">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#D6E1EA] bg-white dark:border-white/[0.08] dark:bg-[#061224]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 2xl:max-w-[1560px]">
          <h2 className="text-[26px] font-semibold tracking-[-0.03em] text-[#102F4C] dark:text-[#F8FAFC]">
            Software lineup
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                to={`/products/${product.slug}`}
                className="group border-t border-[#D6E1EA] pt-5 transition-colors hover:border-[#12395C] dark:border-white/[0.1] dark:hover:border-[#38BDF8]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-[#227996] dark:text-[#38BDF8]">
                    {product.number} · {product.label}
                  </span>
                </div>
                <div className="mt-3 flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#E1EAF0] bg-[#F7FAFC] p-1.5 dark:border-white/15 dark:bg-white">
                  <img
                    src={product.logoMarkUrl}
                    alt={`${product.name} logo`}
                    className="h-full w-full object-contain"
                  />
                </div>
                <h3 className="mt-3 text-[19px] font-semibold text-[#102F4C] group-hover:text-[#24658F] dark:text-[#F8FAFC] dark:group-hover:text-[#38BDF8]">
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

      <section className="bg-[#102F4C] text-white dark:bg-[#0B1B33]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 2xl:max-w-[1560px]">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7FC7DA]">
              {COMPANY.officeLabel}
            </p>
            <h2 className="mt-3 text-[28px] font-semibold tracking-[-0.03em]">
              Reach TwinSoft Lab directly.
            </h2>
            <p className="mt-4 max-w-[460px] text-[15px] leading-7 text-[#C7DBE8]">
              Whether you are evaluating software for a single shop counter, a
              supermarket, or a grain market office, start a conversation by
              email or through our inquiry form.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="border-t border-white/20 pt-5">
              <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9DC8D8]">
                <MapPin className="h-4 w-4" />
                Address
              </p>
              <address className="mt-3 not-italic text-[14px] leading-6 text-[#E2ECF3]">
                {COMPANY.officeAddress}
              </address>
            </div>
            <div className="border-t border-white/20 pt-5">
              <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#9DC8D8]">
                <Mail className="h-4 w-4" />
                Email
              </p>
              <a
                href={`mailto:${COMPANY.email}`}
                className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-semibold text-white hover:text-[#7FC7DA]"
              >
                {COMPANY.email}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
