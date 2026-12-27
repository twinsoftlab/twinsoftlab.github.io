import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteLayout } from "../components/SiteLayout";

export function NotFoundPage() {
  return (
    <SiteLayout pageTitle="Page not found | TwinSoft Lab">
      <section className="bg-white dark:bg-[#040B18]">
        <div className="mx-auto flex min-h-[60vh] w-full max-w-[1440px] flex-col items-start justify-center px-5 py-20 sm:px-8 lg:px-12 2xl:max-w-[1560px]">
          <p className="font-mono text-[13px] font-medium text-[#227996] dark:text-[#38BDF8]">404</p>
          <h1 className="mt-3 text-[clamp(2rem,3.6vw,3.2rem)] font-semibold tracking-[-0.04em] text-[#102F4C] dark:text-[#F8FAFC]">
            This page could not be found.
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-7 text-[#50697D] dark:text-[#94A3B8]">
            The link may be outdated or moved. Return to the main site or browse
            our software lineup.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-[3px] bg-[#12395C] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1B4D73] dark:bg-[#38BDF8] dark:text-[#031120] dark:hover:bg-[#7DD3FC]"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to home
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center rounded-[3px] border border-[#BCCCD8] px-5 py-3 text-[14px] font-semibold text-[#102F4C] transition-colors hover:bg-[#F2F9FB] dark:border-white/[0.15] dark:text-[#F8FAFC] dark:hover:bg-white/[0.06]"
            >
              View products
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
