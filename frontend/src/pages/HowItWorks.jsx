import { Clock, MessageCircle, FileText, Sparkles, ShieldCheck, AlertTriangle, Bell, ArrowRight } from "lucide-react";
import { Section, SectionHeading, CTAButton } from "@/components/Section";

const steps = [
  {
    n: "01", icon: Clock, title: "Set the collection schedule",
    desc:
      "For each client, define what documents you need and when — monthly GST invoices on the 10th, quarterly TDS certificates, annual ITR paperwork, or a one-off case file. Bulk-apply templates to groups of clients so you're not re-entering the same schedule 200 times.",
    detail: [
      "Recurring monthly / quarterly / annual cycles",
      "Custom fields per document type",
      "Bulk apply to client groups",
      "Skip Indian holidays automatically",
    ],
  },
  {
    n: "02", icon: MessageCircle, title: "Docket sends the reminder",
    desc:
      "On the scheduled date, Docket sends a short, polite message to the client on WhatsApp — with Telegram, SMS/MMS (Twilio · MSG91 · Gupshup), Messenger, Instagram DM and RCS as automatic fallbacks. The message comes from your firm's verified sender, so clients trust it and respond.",
    detail: [
      "WhatsApp Cloud API (default)",
      "Telegram · SMS · Messenger · IG · RCS fallbacks",
      "Personalized with client & doc details",
      "Localized templates (English, Hindi, more)",
    ],
  },
  {
    n: "03", icon: FileText, title: "Client replies with a photo or file",
    desc:
      "The client just replies on the same channel — a photo from their phone, a PDF, or a forwarded email attachment. No app to download, no portal to log into, no password to forget. This is the single biggest reason Docket has near-100% collection rates.",
    detail: [
      "Photo, scan, or PDF — all accepted",
      "No client login required",
      "Reply directly on WhatsApp",
      "Multiple documents per request supported",
    ],
  },
  {
    n: "04", icon: Sparkles, title: "AI classifies and extracts",
    desc:
      "Docket's AI immediately reads the document, identifies what it is (GST invoice, bank statement, KYC form, PAN card), and extracts key fields — amounts, dates, GSTINs, reference numbers — into structured, searchable data.",
    detail: [
      "30+ Indian document types",
      "Field-level OCR extraction",
      "Confidence scores per field",
      "Manual review flag for low-confidence docs",
    ],
  },
  {
    n: "05", icon: ShieldCheck, title: "Filed in the client vault",
    desc:
      "Every document lands in the right client vault, tagged by cycle, type, and period. Your team gets a live dashboard showing who's submitted, who's pending, and who's overdue — across all clients and compliances.",
    detail: [
      "Per-client organized vault",
      "Cross-client search",
      "Dashboard: sent / pending / overdue",
      "Timestamped audit trail",
    ],
  },
];

export default function HowItWorks() {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-teal-50/40 to-white px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-800">
            How it works
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Five steps. Zero chasing.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Set it up once per client and Docket runs on autopilot — collecting, classifying, and filing
            documents month after month.
          </p>
        </div>
      </section>

      <Section>
        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-slate-200 sm:block" />
          <div className="space-y-14">
            {steps.map((s) => (
              <div key={s.n} className="relative pl-0 sm:pl-20">
                <div className="absolute left-0 top-0 hidden h-12 w-12 place-items-center rounded-xl bg-emerald-600 text-white sm:grid">
                  <s.icon size={20} />
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-8">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">
                      Step {s.n}
                    </span>
                  </div>
                  <h3 className="mt-2 text-2xl font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">{s.desc}</p>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {s.detail.map((d) => (
                      <li key={d} className="flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700">
                        <span className="mt-1 inline-block h-1.5 w-1.5 flex-none rounded-full bg-emerald-500" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Escalation logic */}
      <Section className="bg-slate-50">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Escalation logic"
              title="What happens when a client doesn't respond?"
              subtitle="This is where most tools quietly give up. Docket doesn't."
            />
            <ul className="mt-8 space-y-4">
              {[
                { icon: Bell, title: "T+2 days: polite nudge", desc: "A friendlier follow-up, on the same channel." },
                { icon: Bell, title: "T+5 days: multi-channel", desc: "If WhatsApp is unread, we try email and SMS." },
                { icon: AlertTriangle, title: "T+7 days: partner flag", desc: "The client shows up on the partner's dashboard as at-risk." },
                { icon: AlertTriangle, title: "T-1 day to deadline: red alert", desc: "You get a real alert — not another cheerful reminder." },
              ].map((e) => (
                <li key={e.title} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4">
                  <div className="grid h-10 w-10 flex-none place-items-center rounded-lg bg-emerald-50 text-emerald-700">
                    <e.icon size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">{e.title}</div>
                    <div className="text-sm text-slate-600">{e.desc}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="rounded-xl bg-slate-900 p-5 font-mono text-xs text-slate-200">
              <div className="text-emerald-400"># Escalation timeline · Sharma Traders · GST Nov 2025</div>
              <div className="mt-3 space-y-1.5">
                <div><span className="text-slate-500">Nov 10 · 10:00</span> — Reminder sent (WhatsApp) ✓</div>
                <div><span className="text-slate-500">Nov 12 · 10:00</span> — Follow-up sent (WhatsApp) ✓</div>
                <div><span className="text-slate-500">Nov 15 · 10:00</span> — Escalation: email + SMS ✓</div>
                <div className="text-amber-300"><span className="text-slate-500">Nov 17 · 09:00</span> — ⚠ Partner flagged: CA Priya</div>
                <div className="text-emerald-300"><span className="text-slate-500">Nov 17 · 14:32</span> — ✓ Document received</div>
              </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Every escalation is configurable per client and per document type — some clients need a firmer hand, some need a lighter touch.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl bg-emerald-600 px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            See it running on your actual client list.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-emerald-50">
            Import your clients in 5 minutes. First reminder goes out tomorrow.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CTAButton to="/signup" variant="primary" className="!bg-white !text-emerald-700 hover:!bg-emerald-50">
              Start free trial <ArrowRight size={16} />
            </CTAButton>
            <CTAButton to="/contact" variant="outline" className="!border-emerald-400 !bg-transparent !text-white hover:!bg-emerald-700">
              Book a demo
            </CTAButton>
          </div>
        </div>
      </Section>
    </>
  );
}
