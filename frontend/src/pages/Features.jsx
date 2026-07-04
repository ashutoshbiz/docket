import {
  MessageCircle, Sparkles, Clock, Bell, Users, BarChart3, ShieldCheck, ScrollText, ArrowRight,
} from "lucide-react";
import { Section, SectionHeading, CTAButton } from "@/components/Section";
import { FEATURES_PAGE } from "@/constants/testIds";

const features = [
  {
    icon: MessageCircle,
    title: "Multi-channel collection",
    subtitle: "WhatsApp, Telegram, SMS, Messenger, Instagram & RCS",
    desc:
      "Reach clients on the channel they actually open. Docket sends requests over WhatsApp Cloud API by default, with Telegram, SMS/MMS (Twilio · MSG91 · Gupshup), Facebook Messenger, Instagram DM and RCS as fallbacks. Clients reply where they are — no app to install, no portal to log into.",
    bullets: ["WhatsApp Cloud API (default)", "Telegram Bot API", "SMS/MMS via Twilio·MSG91·Gupshup", "Messenger + Instagram DM", "RCS (rolling out)", "Localized templates"],
  },
  {
    icon: Sparkles,
    title: "AI classification & data extraction",
    subtitle: "OCR + field-level extraction · powered by OpenAI, Claude & Gemini",
    desc:
      "The moment a client replies, Docket's AI reads the file, identifies the document type (GST invoice, bank statement, PAN, KYC form, agreement) and extracts key fields — amounts, dates, GSTINs, reference numbers — into structured data. We route each document to the best model for the job — vision for phone photos, long-context for annexures, fast classifiers for high-volume batches.",
    bullets: ["30+ document types", "Field-level extraction", "Handles photos & PDFs", "Confidence scoring", "Multi-model routing", "Human-review flags"],
  },
  {
    icon: Clock,
    title: "Custom compliance schedules",
    subtitle: "Per-client, per-cycle",
    desc:
      "Set exactly what to collect from each client and when — monthly GST, quarterly TDS, annual ITR, or ad-hoc case files. Schedules run automatically and adapt to Indian holidays and financial-year calendars.",
    bullets: ["Recurring & one-off requests", "Bulk client templates", "Holiday-aware scheduling", "Custom fields per doc"],
  },
  {
    icon: Bell,
    title: "Auto-escalating reminders",
    subtitle: "So you never nag manually again",
    desc:
      "Missed a reminder? Docket sends a polite follow-up, then another, then flags the client on the partner's dashboard. Escalation logic is fully configurable — no more juniors typing 'gentle reminder' at 9pm.",
    bullets: ["Configurable escalation ladder", "Partner-level alerts", "Skip-list for VIP clients", "In-app + email alerts"],
  },
  {
    icon: Users,
    title: "Per-client vaults",
    subtitle: "Full document history in one place",
    desc:
      "Every document ever collected from a client sits in one organized vault — by year, by cycle, by document type. Search across all clients, or drill into a single vault for an audit or a tax notice.",
    bullets: ["Client-scoped vaults", "Version history", "Cross-client search", "Export folders"],
  },
  {
    icon: BarChart3,
    title: "Real-time admin dashboard",
    subtitle: "One screen. Every client. Every deadline.",
    desc:
      "See at a glance which clients have sent, which are pending, and which are overdue. Filter by partner, by cycle, by document type. Built for the way CA firms triage work every morning.",
    bullets: ["Live status per client", "Overdue heatmap", "Partner-wise views", "Export to CSV/Excel"],
  },
  {
    icon: ScrollText,
    title: "Audit trail for compliance",
    subtitle: "Timestamped proof, forever",
    desc:
      "Every request sent, every message received, every access to a document — logged with a timestamp and the actor. When a client claims 'I already sent it', you have the receipt. Literally.",
    bullets: ["Immutable event log", "Actor-level attribution", "Downloadable audit reports", "Court-ready trails"],
  },
  {
    icon: ShieldCheck,
    title: "Secure storage",
    subtitle: "Encrypted, access-controlled, India-hosted",
    desc:
      "Documents are encrypted at rest and in transit. Access is role-based — juniors, partners, and clients see only what they should. Data is hosted in Indian data centers with DPDP-compliant handling.",
    bullets: ["256-bit AES at rest", "TLS 1.3 in transit", "Role-based access", "India data residency"],
  },
];

export default function Features() {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-emerald-50/40 to-white px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Features
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Everything you need to close the loop on document collection.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Purpose-built for CA and legal firms. Not an all-in-one CRM. Not a generic file drop.
            A focused tool that does one thing better than anything else — collect and organize client documents.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {features.map((f, i) => (
            <div key={f.title} className={`rounded-2xl border border-slate-200 bg-white p-8 ${i === 0 || i === 3 ? "lg:bg-gradient-to-br lg:from-emerald-50/60 lg:to-teal-50/40" : ""}`}>
              <div className="flex items-start gap-4">
                <div className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-emerald-600 text-white">
                  <f.icon size={20} />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-emerald-700">{f.subtitle}</div>
                  <h3 className="mt-1 text-xl font-semibold text-slate-900">{f.title}</h3>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-slate-600">{f.desc}</p>
              <ul className="mt-5 grid grid-cols-2 gap-2">
                {f.bullets.map((b) => (
                  <li key={b} className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-medium text-slate-700">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <div className="rounded-3xl bg-slate-900 px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Ready to hand off the chasing?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Try Docket free for 14 days. Full features, unlimited reminders, no credit card.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CTAButton to="/signup" testId={FEATURES_PAGE.cta} variant="primary">
              Start free trial <ArrowRight size={16} />
            </CTAButton>
            <CTAButton to="/pricing" variant="outline" className="!border-slate-700 !bg-transparent !text-white hover:!bg-slate-800">
              See pricing
            </CTAButton>
          </div>
        </div>
      </Section>
    </>
  );
}
