import { ArrowLeft, ArrowRight, CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { SiteLayout } from "../components/SiteLayout";
import { EnterpriseBackdrop } from "../components/EnterpriseBackdrop";
import { COMPANY } from "../data/siteData";
import { SECURITY_BADGES } from "../data/homeData";

interface InfoPageProps {
  variant: "trust" | "privacy" | "terms";
}

const CONTENT = {
  trust: {
    pageTitle: "Trust Center & Security | TwinSoft Lab",
    eyebrow: "Trust Center",
    title: "Built for dependable daily operations.",
    summary:
      "Security, data protection, and offline reliability are core engineering priorities across the TwinSoft Lab product family.",
    sections: [
      {
        heading: "Operational resilience",
        body: "Critical retail counters and market desks cannot pause when connectivity fluctuates. Salevix ONE operates offline-first on Windows desktops while cloud-enabled workflows prioritize availability and predictable performance.",
      },
      {
        heading: "Access control & local backups",
        body: "Products include practical cashier and staff permissions, opening and closing cash reconciliation, and structured data backup controls so business owners retain clarity over store records.",
      },
      {
        heading: "Security inquiries",
        body: `For security reviews, deployment architecture questions, or operational readiness inquiries, contact TwinSoft Lab directly at ${COMPANY.email}.`,
      },
    ],
  },
  privacy: {
    pageTitle: "Privacy Policy | TwinSoft Lab",
    eyebrow: "Legal",
    title: "Privacy Policy",
    summary:
      "How TwinSoft Lab handles contact inquiries and business information shared through this website.",
    sections: [
      {
        heading: "Information you provide",
        body: "When you submit an inquiry through our contact form, we collect the name, email address, optional business details, and message you enter solely to respond to your request.",
      },
      {
        heading: "How information is used",
        body: "We use inquiry details to answer product questions, arrange software demonstrations, and route support requests. We do not sell contact information to third parties.",
      },
      {
        heading: "Contact regarding privacy",
        body: `To request correction or removal of your inquiry details, email us at ${COMPANY.email}.`,
      },
    ],
  },
  terms: {
    pageTitle: "Terms of Service | TwinSoft Lab",
    eyebrow: "Legal",
    title: "Terms of Service",
    summary:
      "General terms governing the use of the TwinSoft Lab corporate website and product inquiries.",
    sections: [
      {
        heading: "Informational content",
        body: "This website presents an overview of TwinSoft Lab software products—including Salevix ONE, Grainvix, Anyvix, and Retailvix POS. Specific licensing, support, and deployment agreements are provided separately during onboarding.",
      },
      {
        heading: "Illustrative previews",
        body: "Interface previews displayed on the website illustrate product workflows and sample layouts rather than live customer accounts or financial data.",
      },
      {
        heading: "Inquiries & correspondence",
        body: `Questions about terms, software agreements, or partnerships can be sent to ${COMPANY.email}.`,
      },
    ],
  },
};

export function InfoPage({ variant }: InfoPageProps) {
  const data = CONTENT[variant];

  return (
    <SiteLayout theme="dark" pageTitle={data.pageTitle}>
      <div className="relative overflow-x-clip">
        <EnterpriseBackdrop />
        <div className="relative z-10 mx-auto w-full max-w-[960px] px-5 py-16 sm:px-8 lg:py-24">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569] transition-colors hover:text-[#0284C7] dark:text-[#94A3B8] dark:hover:text-[#38BDF8]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to homepage
          </Link>

          <p className="mt-8 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#0284C7] dark:text-[#38BDF8]">
            {data.eyebrow}
          </p>
          <h1 className="mt-3 text-[clamp(2.1rem,3.6vw,3.2rem)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0C243B] dark:text-[#F8FAFC]">
            {data.title}
          </h1>
          <p className="mt-4 text-[16px] leading-7 text-[#475569] dark:text-[#94A3B8]">
            {data.summary}
          </p>

          {variant === "trust" && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {SECURITY_BADGES.map((badge) => (
                <div
                  key={badge.id}
                  className="glass-panel flex items-start gap-3 rounded-xl p-5"
                >
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0284C7] dark:text-[#22D3EE]" />
                  <div>
                    <h2 className="text-[15px] font-semibold text-[#0C243B] dark:text-[#F8FAFC]">
                      {badge.label}
                    </h2>
                    <p className="mt-1 text-[13.5px] text-[#475569] dark:text-[#94A3B8]">
                      {badge.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="glass-panel mt-10 divide-y divide-[#E2E8F0] rounded-2xl p-6 dark:divide-white/[0.08] sm:p-8">
            {data.sections.map((section) => (
              <section key={section.heading} className="py-6 first:pt-0 last:pb-0">
                <h2 className="flex items-center gap-2 text-[18px] font-semibold text-[#0C243B] dark:text-[#F8FAFC]">
                  {variant === "trust" ? (
                    <CheckCircle2 className="h-4 w-4 text-[#0284C7] dark:text-[#22D3EE]" />
                  ) : (
                    <Lock className="h-4 w-4 text-[#0284C7] dark:text-[#38BDF8]" />
                  )}
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-[15px] leading-7 text-[#334155] dark:text-[#CBD5E1]">
                  {section.body}
                </p>
              </section>
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/contact"
              className="btn-primary-glow inline-flex items-center gap-2 rounded-lg px-6 py-3 text-[14px] font-semibold"
            >
              <span>Contact TwinSoft Lab</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
}
