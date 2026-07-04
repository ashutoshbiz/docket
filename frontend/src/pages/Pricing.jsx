import { useState } from "react";
import { CheckCircle2, X, Star, ArrowRight } from "lucide-react";
import { Section, SectionHeading, CTAButton } from "@/components/Section";
import { PRICING } from "@/constants/testIds";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const tiers = [
  {
    id: "starter", name: "Starter", price: { monthly: 1499, annual: 1249 },
    tagline: "For solo CAs and small practices.", clients: "Up to 25 clients",
    highlight: false, testId: PRICING.planStarter,
    features: ["WhatsApp + Email reminders", "AI classification", "Per-client vault", "Basic dashboard", "Email support"],
  },
  {
    id: "growth", name: "Growth", price: { monthly: 3999, annual: 3299 },
    tagline: "Most CA firms start here.", clients: "26 – 100 clients",
    highlight: true, testId: PRICING.planGrowth,
    features: ["Everything in Starter", "SMS fallback", "Auto-escalation", "Custom schedules", "Audit trail", "Priority support"],
  },
  {
    id: "pro", name: "Professional", price: { monthly: 8999, annual: 7499 },
    tagline: "For growing multi-partner firms.", clients: "101 – 300 clients",
    highlight: false, testId: PRICING.planPro,
    features: ["Everything in Growth", "Multiple partners & roles", "Bulk client templates", "Advanced reporting", "API access", "Dedicated success manager"],
  },
  {
    id: "enterprise", name: "Enterprise", price: { monthly: null, annual: null },
    tagline: "For large firms and legal chambers.", clients: "300+ clients",
    highlight: false, testId: PRICING.planEnterprise, custom: true,
    features: ["Everything in Professional", "Custom onboarding", "SSO & advanced security", "Custom data residency", "SLA & legal review", "24/7 support"],
  },
];

const compareRows = [
  { label: "Client capacity", vals: ["25", "100", "300", "Unlimited"] },
  { label: "WhatsApp / Email reminders", vals: [true, true, true, true] },
  { label: "SMS fallback", vals: [false, true, true, true] },
  { label: "AI classification + OCR", vals: [true, true, true, true] },
  { label: "Auto-escalation ladder", vals: [false, true, true, true] },
  { label: "Custom schedules per client", vals: [true, true, true, true] },
  { label: "Bulk client templates", vals: [false, false, true, true] },
  { label: "Multiple partners & roles", vals: [false, false, true, true] },
  { label: "Audit trail & compliance reports", vals: [false, true, true, true] },
  { label: "API access", vals: [false, false, true, true] },
  { label: "SSO / SAML", vals: [false, false, false, true] },
  { label: "Dedicated success manager", vals: [false, false, true, true] },
  { label: "Support", vals: ["Email", "Priority", "Priority + CSM", "24/7 + SLA"] },
];

const billingFaqs = [
  { q: "Can I change plans later?", a: "Yes — upgrade or downgrade any time from your account settings. Changes are prorated to your current billing cycle." },
  { q: "What counts as a client?", a: "One organization or individual you collect documents from. If Rajesh sends you both his personal ITR and his firm's GST filings, that's still one client unless you keep separate vaults." },
  { q: "Do I need a credit card to start the trial?", a: "No. The 14-day trial is fully featured and requires no payment info. We'll ask when you're ready to upgrade." },
  { q: "Do you offer annual invoicing / GST invoices?", a: "Yes — annual plans get a proper GST invoice from Docket Technologies Pvt. Ltd. Enterprise customers can be invoiced quarterly or annually with payment terms." },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-emerald-50/40 to-white px-4 pb-14 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Pricing
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Simple pricing. No per-document nonsense.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Pick a plan based on your client count. Everything else — unlimited reminders, AI, storage — is included.
          </p>

          <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1">
            <button
              type="button"
              data-testid={PRICING.toggleMonthly}
              onClick={() => setAnnual(false)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                !annual ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              data-testid={PRICING.toggleAnnual}
              onClick={() => setAnnual(true)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                annual ? "bg-slate-900 text-white" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Annual
              <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold text-white">Save 17%</span>
            </button>
          </div>
        </div>
      </section>

      <Section className="!pt-14">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {tiers.map((t) => (
            <div
              key={t.id}
              data-testid={t.testId}
              className={`relative flex flex-col rounded-2xl border p-7 ${
                t.highlight
                  ? "border-emerald-600 bg-gradient-to-b from-emerald-50 to-white shadow-lg shadow-emerald-900/5"
                  : "border-slate-200 bg-white"
              }`}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                  <Star size={11} fill="currentColor" /> Most Popular
                </div>
              )}
              <h3 className="text-lg font-semibold text-slate-900">{t.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{t.tagline}</p>
              <div className="mt-5">
                {t.custom ? (
                  <div className="text-4xl font-semibold tracking-tight text-slate-900">Custom</div>
                ) : (
                  <>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-semibold tracking-tight text-slate-900">
                        ₹{(annual ? t.price.annual : t.price.monthly).toLocaleString("en-IN")}
                      </span>
                      <span className="text-sm text-slate-500">/ month</span>
                    </div>
                    {annual && (
                      <div className="mt-1 text-xs text-emerald-700">Billed annually</div>
                    )}
                  </>
                )}
                <div className="mt-1 text-sm font-medium text-slate-700">{t.clients}</div>
              </div>

              <ul className="mt-6 flex-1 space-y-2.5 text-sm text-slate-600">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 size={16} className="mt-0.5 flex-none text-emerald-600" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                {t.custom ? (
                  <CTAButton to="/contact" variant="dark" className="w-full">Contact sales</CTAButton>
                ) : (
                  <CTAButton to="/signup" variant={t.highlight ? "primary" : "outline"} className="w-full">
                    Start free trial
                  </CTAButton>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          All plans include unlimited reminders, AI classification, and secure India-hosted storage. Prices exclude GST.
        </p>
      </Section>

      {/* Comparison table */}
      <Section className="bg-slate-50 !pt-0 !pb-24">
        <SectionHeading eyebrow="Compare" title="Every feature, side by side." align="center" className="!mx-auto" />
        <div className="mt-12 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[720px] text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="p-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">Feature</th>
                {tiers.map((t) => (
                  <th key={t.id} className={`p-4 text-left text-sm font-semibold ${t.highlight ? "text-emerald-700" : "text-slate-900"}`}>
                    {t.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.label} className="border-b border-slate-100 last:border-0">
                  <td className="p-4 text-slate-700">{row.label}</td>
                  {row.vals.map((v, i) => (
                    <td key={i} className="p-4">
                      {typeof v === "boolean" ? (
                        v ? <CheckCircle2 size={16} className="text-emerald-600" /> : <X size={16} className="text-slate-300" />
                      ) : (
                        <span className="text-slate-700">{v}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      {/* Billing FAQ */}
      <Section>
        <SectionHeading eyebrow="Billing FAQ" title="Common billing questions." align="center" className="!mx-auto" />
        <div className="mx-auto mt-10 max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {billingFaqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <AccordionTrigger className="px-5 py-4 text-left text-sm font-medium text-slate-900 hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="px-5 pb-4 text-sm text-slate-600">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-14 text-center">
          <CTAButton to="/signup" variant="primary">
            Start free trial <ArrowRight size={16} />
          </CTAButton>
        </div>
      </Section>
    </>
  );
}
