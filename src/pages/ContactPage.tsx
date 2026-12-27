import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { Check, CheckCircle2, Copy, Mail, MapPin } from "lucide-react";
import { SiteLayout } from "../components/SiteLayout";
import { COMPANY, INQUIRY_TOPICS, type InquiryTopic } from "../data/siteData";
import {
  resolveTopicFromQuery,
  validateInquiry,
  type FieldErrors,
} from "../lib/siteLogic";

interface Receipt {
  id: string;
  topic: string;
}

export function ContactPage() {
  const { search } = useLocation();
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [topic, setTopic] = useState<InquiryTopic>(() => resolveTopicFromQuery(search));
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTopic(resolveTopicFromQuery(search));
  }, [search]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    setFieldErrors({});

    const validation = validateInquiry({
      senderName,
      senderEmail,
      companyName,
      topic,
      location,
      message,
    });

    if (!validation.ok) {
      setFieldErrors(validation.fieldErrors);
      setFormError(validation.message);
      return;
    }

    setSubmitting(true);
    try {
      const fields = new URLSearchParams({
        shop: validation.data.companyName || validation.data.senderName,
        contact: validation.data.senderEmail,
        message: [
          `Name: ${validation.data.senderName}`,
          `Topic: ${validation.data.topic}`,
          validation.data.location ? `Location: ${validation.data.location}` : "",
          validation.data.message,
        ].filter(Boolean).join("\n\n"),
      });
      await fetch("https://script.google.com/macros/s/AKfycbzyUBCaR7pVOxmSwUk5nYAF27RcHTUz8IfbUzZ0imI0t9Np56PEhS7u1GLJ0O2n82ZNUA/exec", {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: fields.toString(),
      });
      setReceipt({
        id: `TW-${Date.now().toString(36).toUpperCase()}`,
        topic: validation.data.topic,
      });
    } catch {
      setFormError(
        `We couldn't reach the server right now. Please email us directly at ${COMPANY.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setReceipt(null);
    setMessage("");
    setFormError("");
    setFieldErrors({});
  };

  return (
    <SiteLayout pageTitle="Contact | TwinSoft Lab">
      <section className="border-b border-[#D6E1EA] bg-white dark:border-white/[0.08] dark:bg-[#061224]">
        <div className="mx-auto w-full max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14 2xl:max-w-[1560px]">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#227996] dark:text-[#38BDF8]">
            Get in touch
          </p>
          <h1 className="mt-3 max-w-[780px] text-[clamp(2.2rem,3.6vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.04em] text-[#102F4C] dark:text-[#F8FAFC]">
            Tell us what your business needs.
          </h1>
          <p className="mt-4 max-w-[650px] text-[15px] leading-7 text-[#50697D] dark:text-[#94A3B8]">
            Ask about Salevix ONE, Grainvix, Anyvix, or Retailvix POS. Share a
            little about your setup and we will direct your inquiry to the right
            place.
          </p>
        </div>
      </section>

      <section className="bg-[#F4F7FA] dark:bg-[#040B18]">
        <div className="mx-auto grid w-full max-w-[1440px] gap-10 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:px-12 2xl:max-w-[1560px]">
          <aside className="space-y-8">
            <div className="border-t border-[#12395C] pt-5 dark:border-[#38BDF8]/45">
              <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#50697D] dark:text-[#94A3B8]">
                <Mail className="h-4 w-4 text-[#227996] dark:text-[#38BDF8]" />
                Email
              </p>
              <a
                href={`mailto:${COMPANY.email}`}
                className="mt-2.5 block text-[20px] font-semibold text-[#102F4C] transition-colors hover:text-[#24658F] dark:text-[#F8FAFC] dark:hover:text-[#38BDF8]"
              >
                {COMPANY.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 inline-flex items-center gap-1.5 rounded-[3px] border border-[#C4D4DF] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#102F4C] transition-colors hover:bg-[#F2F9FB] dark:border-white/[0.14] dark:bg-white/[0.04] dark:text-[#E2E8F0] dark:hover:bg-white/[0.08]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#227996] dark:text-[#22D3EE]" />
                    Email copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#50697D] dark:text-[#94A3B8]" />
                    Copy email address
                  </>
                )}
              </button>
            </div>

            <div className="border-t border-[#D6E1EA] pt-5 dark:border-white/[0.08]">
              <p className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#50697D] dark:text-[#94A3B8]">
                <MapPin className="h-4 w-4 text-[#227996] dark:text-[#38BDF8]" />
                {COMPANY.officeLabel}
              </p>
              <address className="mt-2.5 max-w-xs not-italic text-[15px] leading-7 text-[#2D485D] dark:text-[#CBD5E1]">
                {COMPANY.officeAddress}
              </address>
            </div>

            <div className="border-t border-[#D6E1EA] pt-5 dark:border-white/[0.08]">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#50697D] dark:text-[#94A3B8]">
                Products covered
              </p>
              <p className="mt-2.5 text-[14px] leading-6 text-[#50697D] dark:text-[#94A3B8]">
                Salevix ONE · Grainvix · Anyvix · Retailvix POS
              </p>
            </div>
          </aside>

          <div className="rounded-[6px] border border-[#D6E1EA] bg-white p-6 dark:border-white/[0.1] dark:bg-[#071326] sm:p-9 lg:p-10">
            {receipt ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E7F4F8] text-[#12395C] dark:bg-[#22D3EE]/15 dark:text-[#22D3EE]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-5 text-[24px] font-semibold tracking-[-0.025em] text-[#102F4C] dark:text-[#F8FAFC]">
                  Thanks for getting in touch.
                </h2>
                <p className="mt-2 text-[15px] text-[#50697D] dark:text-[#94A3B8]">
                  Your inquiry about{" "}
                  <strong className="font-semibold text-[#102F4C] dark:text-[#F8FAFC]">
                    {receipt.topic}
                  </strong>{" "}
                  has been recorded.
                </p>
                <p className="mt-3 font-mono text-[12px] text-[#50697D] dark:text-[#94A3B8]">
                  Reference: {receipt.id}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-7 inline-flex items-center rounded-[3px] border border-[#BCCCD8] px-5 py-2.5 text-[14px] font-semibold text-[#102F4C] transition-colors hover:bg-[#F2F9FB] dark:border-white/[0.15] dark:text-[#F8FAFC] dark:hover:bg-white/[0.06]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="senderName"
                      className="block text-[13px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]"
                    >
                      Your name
                    </label>
                    <input
                      id="senderName"
                      name="senderName"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      aria-invalid={Boolean(fieldErrors.senderName)}
                      className="mt-1.5 block w-full rounded-[3px] border border-[#C4D4DF] bg-white px-3.5 py-2.5 text-[14px] text-[#102F4C] outline-none transition-colors focus:border-[#24658F] dark:border-white/[0.14] dark:bg-[#0B1B33] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
                    />
                    {fieldErrors.senderName && (
                      <p className="mt-1.5 text-[12px] text-red-700 dark:text-red-400">
                        {fieldErrors.senderName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="senderEmail"
                      className="block text-[13px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]"
                    >
                      Email address
                    </label>
                    <input
                      id="senderEmail"
                      name="senderEmail"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      aria-invalid={Boolean(fieldErrors.senderEmail)}
                      className="mt-1.5 block w-full rounded-[3px] border border-[#C4D4DF] bg-white px-3.5 py-2.5 text-[14px] text-[#102F4C] outline-none transition-colors focus:border-[#24658F] dark:border-white/[0.14] dark:bg-[#0B1B33] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
                    />
                    {fieldErrors.senderEmail && (
                      <p className="mt-1.5 text-[12px] text-red-700 dark:text-red-400">
                        {fieldErrors.senderEmail}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-[13px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]"
                    >
                      Business name{" "}
                      <span className="font-normal text-[#50697D] dark:text-[#94A3B8]">(optional)</span>
                    </label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="mt-1.5 block w-full rounded-[3px] border border-[#C4D4DF] bg-white px-3.5 py-2.5 text-[14px] text-[#102F4C] outline-none transition-colors focus:border-[#24658F] dark:border-white/[0.14] dark:bg-[#0B1B33] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="topic"
                      className="block text-[13px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]"
                    >
                      I am asking about
                    </label>
                    <select
                      id="topic"
                      name="topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                      className="mt-1.5 block w-full rounded-[3px] border border-[#C4D4DF] bg-white px-3.5 py-2.5 text-[14px] text-[#102F4C] outline-none transition-colors focus:border-[#24658F] dark:border-white/[0.14] dark:bg-[#0B1B33] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
                    >
                      {INQUIRY_TOPICS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="location"
                    className="block text-[13px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]"
                  >
                    City or country{" "}
                    <span className="font-normal text-[#50697D] dark:text-[#94A3B8]">(optional)</span>
                  </label>
                  <input
                    id="location"
                    name="location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="mt-1.5 block w-full rounded-[3px] border border-[#C4D4DF] bg-white px-3.5 py-2.5 text-[14px] text-[#102F4C] outline-none transition-colors focus:border-[#24658F] dark:border-white/[0.14] dark:bg-[#0B1B33] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-[13px] font-semibold text-[#1E3B52] dark:text-[#E2E8F0]"
                  >
                    How can we help?
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    aria-invalid={Boolean(fieldErrors.message)}
                    className="mt-1.5 block w-full resize-y rounded-[3px] border border-[#C4D4DF] bg-white px-3.5 py-2.5 text-[14px] text-[#102F4C] outline-none transition-colors focus:border-[#24658F] dark:border-white/[0.14] dark:bg-[#0B1B33] dark:text-[#F8FAFC] dark:focus:border-[#38BDF8]"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-[12px] text-red-700 dark:text-red-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-[4px] border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-800 dark:border-red-500/30 dark:bg-red-950/50 dark:text-red-200"
                  >
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center rounded-[3px] bg-[#12395C] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1B4D73] disabled:opacity-60 dark:bg-[#38BDF8] dark:text-[#031120] dark:hover:bg-[#7DD3FC]"
                  >
                    {submitting ? "Sending..." : "Send inquiry"}
                  </button>
                  <p className="text-[13px] text-[#50697D] dark:text-[#94A3B8]">
                    Prefer email? Write to{" "}
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="font-semibold text-[#12395C] hover:text-[#227996] hover:underline dark:text-[#38BDF8] dark:hover:text-[#7DD3FC]"
                    >
                      {COMPANY.email}
                    </a>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
