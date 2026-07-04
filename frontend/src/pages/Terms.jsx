import { Section } from "@/components/Section";

const sections = [
  { h: "1. Acceptance of terms", p: "These Terms of Service govern your access to and use of Docket. By creating an account, accessing our platform, or using any part of the Service, you agree to be bound by these Terms." },
  { h: "2. The service", p: "Docket provides a document-collection and compliance-reminder platform for CA and legal firms. Features include automated reminders, AI-based document classification and extraction, per-client vaults, and an admin dashboard. The service is provided on a subscription basis." },
  { h: "3. Accounts and eligibility", p: "You must be a duly registered professional firm or its authorized representative to use Docket. You are responsible for maintaining the confidentiality of account credentials and for all activity that occurs under your account." },
  { h: "4. Acceptable use", p: "You agree not to use Docket to store or transmit unlawful, infringing, or harmful content; to reverse engineer the platform; to attempt to disrupt security or availability; or to use the service in violation of applicable laws, including data-protection and telecommunications regulations." },
  { h: "5. Client communication", p: "Docket sends messages on your firm's behalf via WhatsApp, email, and SMS. You are responsible for ensuring you have appropriate consent from your clients to receive these communications and for complying with applicable regulations (including WhatsApp Business Policy and TRAI rules)." },
  { h: "6. Fees and billing", p: "Subscription fees are billed in advance on a monthly or annual basis. Fees are non-refundable except as required by law. Applicable GST will be added. We may change pricing with 30 days' notice." },
  { h: "7. Data ownership", p: "You retain all rights to data you upload or that your clients submit through Docket. You grant us a limited license to process this data solely for the purpose of providing the service." },
  { h: "8. Confidentiality", p: "Each party will treat the other's confidential information with the same standard of care it uses for its own similar information, and in any case no less than reasonable care." },
  { h: "9. Service level and support", p: "We target 99.9% monthly uptime and provide support commensurate with your subscription plan. Enterprise customers may receive additional SLAs under a separate agreement." },
  { h: "10. Limitation of liability", p: "To the maximum extent permitted by law, Docket's aggregate liability arising out of or related to this agreement will not exceed the fees paid by you in the twelve months preceding the event giving rise to the claim." },
  { h: "11. Termination", p: "You may cancel your subscription at any time from account settings. We may suspend or terminate access for material breach of these Terms with written notice and a reasonable cure period, where applicable." },
  { h: "12. Governing law", p: "These Terms are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of the courts of Bengaluru, Karnataka." },
  { h: "13. Contact", p: "For legal notices, contact legal@docket.in." },
];

export default function Terms() {
  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 px-4 pb-12 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-700">Legal</div>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Terms of Service</h1>
          <p className="mt-3 text-sm text-slate-500">Last updated: 1 December 2025 · Placeholder text pending legal review.</p>
        </div>
      </section>
      <Section>
        <div className="mx-auto max-w-3xl space-y-8">
          {sections.map((s) => (
            <div key={s.h}>
              <h2 className="text-lg font-semibold text-slate-900">{s.h}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.p}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
