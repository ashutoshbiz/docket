import { Section } from "@/components/Section";

const sections = [
  { h: "1. Introduction", p: "Docket Technologies Pvt. Ltd. (\"Docket\", \"we\", \"us\") respects your privacy. This Privacy Policy describes how we collect, use, share and protect information when you use Docket's services, including our website, dashboard, and integrations. By using Docket, you agree to the practices described here." },
  { h: "2. Information we collect", p: "We collect information that you provide directly (firm and user details, client contact details, uploaded documents), information that clients submit through WhatsApp/email/SMS in response to Docket-initiated requests, and technical data (device, IP address, timestamps, access logs) necessary to operate and secure the service." },
  { h: "3. How we use information", p: "We use the information to deliver document collection, classification, storage, reminders, and audit-trail features; to authenticate and authorize users; to maintain the security and integrity of the service; to communicate service updates; and to comply with applicable law." },
  { h: "4. Legal bases", p: "We process personal data on the basis of your consent, our contract with your firm, our legitimate interests in operating and improving the service, and legal obligations under Indian law, including the Digital Personal Data Protection Act, 2023." },
  { h: "5. Data sharing", p: "We do not sell personal data. We share data only with vetted subprocessors (e.g., cloud infrastructure, WhatsApp Business API, email/SMS providers) under written data-processing agreements; with your firm's authorized users; and where required by law." },
  { h: "6. Data retention", p: "Client documents are retained for as long as your firm's account is active, plus a period consistent with statutory and regulatory retention requirements applicable to your practice. You may export or request deletion of data at any time, subject to legal-hold obligations." },
  { h: "7. Security", p: "We apply industry-standard safeguards: 256-bit AES encryption at rest, TLS 1.3 in transit, role-based access controls, multi-factor authentication, immutable audit logs, and India-based data centers." },
  { h: "8. Your rights", p: "Where applicable, you have the right to access, correct, and delete personal data, to withdraw consent, and to lodge complaints with the appropriate data protection authority." },
  { h: "9. Changes to this policy", p: "We may update this policy from time to time. Material changes will be communicated via email to your firm's account administrator at least 30 days before they take effect." },
  { h: "10. Contact", p: "For privacy questions or requests, contact us at privacy@docket.in." },
];

export default function Privacy() {
  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 px-4 pb-12 pt-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-emerald-700">Legal</div>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">Privacy Policy</h1>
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
