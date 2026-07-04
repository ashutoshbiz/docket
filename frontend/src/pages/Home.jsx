import { Link } from "react-router-dom";
import {
  MessageCircle, FileText, ShieldCheck, Bell, BarChart3, Users, Clock, Lock,
  CheckCircle2, XCircle, ArrowRight, Sparkles, Zap, Quote, Star,
  Scale, ShieldPlus, Landmark, LineChart, Home as HomeIcon, Calculator
} from "lucide-react";
import HeroFlow from "@/components/HeroFlow";
import { Section, SectionHeading, CTAButton } from "@/components/Section";
import ChannelsSection, { AIStackStrip } from "@/components/ChannelsAndAI";
import { HOME } from "@/constants/testIds";

const testimonials = [
  {
    quote:
      "We used to have two juniors just chasing clients on WhatsApp all day. Docket collected 90%+ of documents on the first reminder, and I can finally see everything on one dashboard.",
    name: "CA Rakesh Malhotra",
    role: "Managing Partner, Malhotra & Associates",
    firm: "Delhi · 180 clients",
  },
  {
    quote:
      "GST season used to be a nightmare of missed messages and half-collected invoices. Now the reminders run themselves and the AI files everything into the right client vault. Zero missed deadlines this quarter.",
    name: "CA Priya Iyer",
    role: "Partner, Iyer & Nair Chartered Accountants",
    firm: "Bengaluru · 240 clients",
  },
  {
    quote:
      "The audit trail alone is worth the subscription. When a client claims they sent something, we know exactly when it landed and who touched it. It's like a compliance safety net.",
    name: "Adv. Suresh Menon",
    role: "Founder, Menon Legal Chambers",
    firm: "Kochi · 95 clients",
  },
];

const featureCards = [
  { icon: MessageCircle, title: "Multi-channel collection", desc: "WhatsApp, email, or SMS — meet clients where they already are." },
  { icon: Sparkles, title: "AI classification & OCR", desc: "Auto-detects invoice, bank statement, PAN, GSTIN and extracts key fields." },
  { icon: Clock, title: "Custom schedules", desc: "Set per-client cycles: monthly GST, quarterly TDS, or one-off requests." },
  { icon: Bell, title: "Auto-escalation", desc: "Non-responders get polite follow-ups, then a flag lands on your desk." },
  { icon: Users, title: "Per-client vaults", desc: "Every document, organized by client and period — no more scavenger hunts." },
  { icon: BarChart3, title: "Live dashboard", desc: "See who's sent, who's pending, who's overdue — across every client." },
];

const flowSteps = [
  { icon: Clock, title: "Set the schedule", desc: "Define what to collect and when — per client, per compliance." },
  { icon: MessageCircle, title: "Docket reminds", desc: "WhatsApp/email/SMS goes out on the exact date, in your firm's voice." },
  { icon: FileText, title: "Client replies", desc: "A photo or PDF — no login, no app, no portal." },
  { icon: ShieldCheck, title: "AI files it away", desc: "Classified, extracted, and dropped into the right client vault." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />
          <div className="absolute -right-24 top-40 h-72 w-72 rounded-full bg-teal-100/60 blur-3xl" />
        </div>
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              <Zap size={12} /> For CA, Legal, Insurance, DSAs, Wealth & Real Estate
            </div>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Stop chasing clients.<br />
              <span className="text-emerald-700">Never miss a deadline.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Docket runs your document collection on autopilot. Reminders go out on WhatsApp, Telegram, SMS
              or wherever your clients actually reply. AI classifies each file into the right vault — while
              you focus on the actual work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CTAButton to="/signup" testId={HOME.heroCtaPrimary} variant="primary">
                Start free trial <ArrowRight size={16} />
              </CTAButton>
              <CTAButton to="/how-it-works" testId={HOME.heroCtaSecondary} variant="outline">
                See how it works
              </CTAButton>
            </div>
            <div className="mt-8 flex items-center gap-6 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-600" /> No credit card required</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-600" /> 14-day free trial</span>
              <span className="hidden sm:inline-flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-600" /> Cancel anytime</span>
            </div>
          </div>

          <div className="fade-up">
            <HeroFlow />
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y border-slate-200 bg-slate-50/60 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            Trusted by 500+ CA & legal partners across India
          </p>
          <div className="grid w-full grid-cols-2 gap-6 text-slate-400 sm:grid-cols-3 md:grid-cols-6">
            {["Malhotra & Co.", "Iyer & Nair", "Menon Legal", "Kapoor CA", "Reddy Advocates", "Shah Partners"].map((n) => (
              <div key={n} className="text-center text-sm font-semibold tracking-tight text-slate-500">
                {n}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Before / After */}
      <Section>
        <SectionHeading
          eyebrow="The problem"
          title="You didn't become a CA to chase clients on WhatsApp."
          subtitle="Manual document collection eats hours every week. Docket takes that entire cycle off your team's plate."
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700">
              Before Docket
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-slate-900">The old way</h3>
            <ul className="mt-6 space-y-3 text-sm text-slate-600">
              {[
                "Juniors chasing clients on personal WhatsApp — no accountability",
                "Documents scattered across Gmail, Drive, phones, and desks",
                "Spreadsheets to track who sent what, updated by hand",
                "Deadlines missed because someone forgot to follow up",
                "No audit trail when a client insists they replied",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <XCircle size={16} className="mt-0.5 flex-none text-rose-500" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
              With Docket
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-slate-900">The Docket way</h3>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                "Reminders go out automatically on WhatsApp, email or SMS",
                "AI classifies every document and files it in the client vault",
                "One dashboard shows who's sent, pending, or overdue",
                "Auto-escalation nudges non-responders so you don't have to",
                "Full timestamped audit trail — every request, reply, and action",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="mt-0.5 flex-none text-emerald-600" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* How it works preview */}
      <Section className="bg-slate-50">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="How it works"
            title="Zero-touch document collection in four steps."
            subtitle="Set it up once per client. Docket handles the rest — month after month, quarter after quarter."
          />
          <Link to="/how-it-works" className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:text-emerald-800">
            Learn more <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {flowSteps.map((s, i) => (
            <div key={s.title} className="relative rounded-2xl border border-slate-200 bg-white p-6">
              <div className="absolute -top-3 left-6 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                Step {i + 1}
              </div>
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
                <s.icon size={20} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Features grid */}
      <Section>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Features"
            title="Everything your firm needs. Nothing your clients hate."
            subtitle="Built for how CA and legal firms actually work — not another CRM to shoehorn a workflow into."
          />
          <Link to="/features" className="inline-flex items-center gap-1 text-sm font-medium text-emerald-700 hover:text-emerald-800">
            See all features <ArrowRight size={14} />
          </Link>
        </div>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featureCards.map((f) => (
            <div key={f.title} className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-700">
                <f.icon size={20} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Who it's for */}
      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="Who it's for"
          title="Built for anyone whose job depends on collecting client documents."
          subtitle="If your work grinds to a halt until a client sends 'that one document', Docket is for you."
          align="center"
          className="!mx-auto"
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: Calculator, title: "CA Firms", tagline: "GST · TDS · ITR · ROC", points: ["Monthly GST invoices", "Quarterly TDS docs", "Annual ITR paperwork"] },
            { icon: Scale, title: "Law Firms", tagline: "KYC · agreements · case files", points: ["Client KYC & onboarding", "Case-file documents", "Signed engagement letters"] },
            { icon: ShieldPlus, title: "Insurance Agents & Brokers", tagline: "Renewals · claims · KYC", points: ["Policy renewal docs", "Claims paperwork", "Nominee & KYC forms"] },
            { icon: Landmark, title: "Loan / Mortgage Brokers & DSAs", tagline: "Loan files that actually close", points: ["Salary slips & ITRs", "Bank statements", "Property & KYC docs"] },
            { icon: LineChart, title: "Wealth & Financial Advisors", tagline: "PMS · MF · portfolio KYC", points: ["Investor KYC & FATCA", "Portfolio statements", "Annual review docs"] },
            { icon: HomeIcon, title: "Real Estate & Property Managers", tagline: "Tenancy · sale · rent-roll", points: ["Tenant KYC & agreements", "Rent receipts & NOCs", "Sale-deed paperwork"] },
          ].map((c) => (
            <div key={c.title} className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 text-emerald-700">
                <c.icon size={20} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{c.title}</h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-emerald-700">{c.tagline}</p>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {c.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-600" /> {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Channels */}
      <ChannelsSection />

      {/* AI Stack */}
      <AIStackStrip />

      {/* Security snippet */}
      <Section>
        <div className="grid gap-10 rounded-3xl border border-slate-200 bg-white p-8 lg:grid-cols-2 lg:items-center lg:p-14">
          <div>
            <SectionHeading
              eyebrow="Security"
              title="Client data, treated like it matters."
              subtitle="Because it does. Docket is engineered so a compliance officer, a partner, and a paranoid client can all sleep at night."
            />
            <div className="mt-6 flex flex-wrap gap-2">
              {["256-bit encryption at rest", "TLS 1.3 in transit", "Role-based access", "India data residency", "Full audit trail"].map((b) => (
                <span key={b} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                  {b}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-600 text-white">
                <Lock size={20} />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">Zero-trust access</div>
                <div className="text-xs text-slate-500">Every request logged, every actor identified.</div>
              </div>
            </div>
            <div className="mt-5 space-y-2 rounded-xl bg-white p-4">
              {[
                "Junior · viewed Sharma Traders · GST · Nov  ·  10:24",
                "Partner · downloaded Sharma Traders · GST · Nov  ·  10:31",
                "System · Auto-escalation to Reddy & Sons  ·  11:00",
              ].map((r) => (
                <div key={r} className="rounded-md bg-slate-50 px-3 py-2 font-mono text-[11px] text-slate-600">
                  {r}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="From our customers"
          title="What CA partners tell us after 90 days."
          align="center"
          className="!mx-auto"
        />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7">
              <Quote size={22} className="text-emerald-600" />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">"{t.quote}"</blockquote>
              <div className="mt-6 flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <figcaption className="mt-3">
                <div className="text-sm font-semibold text-slate-900">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
                <div className="text-xs text-slate-400">{t.firm}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Final CTA */}
      <Section>
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute inset-0 -z-0 opacity-40">
            <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-emerald-500/30 blur-3xl" />
            <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-teal-500/30 blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Give your firm back its evenings.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
              Set up your first client in under 10 minutes. See documents rolling in tomorrow.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <CTAButton to="/signup" testId={HOME.finalCta} variant="primary">
                Start free trial <ArrowRight size={16} />
              </CTAButton>
              <CTAButton to="/contact" variant="outline" className="!border-slate-700 !bg-transparent !text-white hover:!bg-slate-800">
                Book a demo
              </CTAButton>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
