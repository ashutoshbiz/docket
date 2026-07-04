import { Target, Shield, Sparkles } from "lucide-react";
import { Section, SectionHeading, CTAButton } from "@/components/Section";

const team = [
  { name: "Aditya Sharma", role: "Co-founder & CEO", bio: "Ex-consultant. Grew up in a family of CAs, watched every March go up in smoke.", initials: "AS" },
  { name: "Neha Verma", role: "Co-founder & CTO", bio: "Ex-ML lead. Believes OCR should just work on a wrinkled invoice photo.", initials: "NV" },
  { name: "Rohan Kapoor", role: "Head of Product", bio: "Ex-B2B SaaS PM. Talks to CA partners more than his own family now.", initials: "RK" },
  { name: "Ananya Iyer", role: "Head of Design", bio: "Believes 'boring but fast' beats 'exciting but slow' for compliance tools.", initials: "AI" },
];

const values = [
  { icon: Target, title: "Focus", desc: "One tool, one job. We won't turn Docket into an all-in-one CRM." },
  { icon: Shield, title: "Trust", desc: "Compliance data is sensitive. Security isn't a feature, it's the foundation." },
  { icon: Sparkles, title: "Craft", desc: "We sweat small details because our users don't have time to." },
];

export default function About() {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            About Docket
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Built because our own family of CAs was drowning in follow-ups.
          </h1>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl space-y-6 text-base leading-relaxed text-slate-700 sm:text-lg">
          <p>
            Docket started with a March-end phone call.
          </p>
          <p>
            One of us was on the phone with an uncle — a partner at a mid-sized CA firm in Delhi — who was still,
            at 11pm, sending "gentle reminder" WhatsApp messages to clients for GST invoices due the next day.
            His firm had 200+ clients. Two juniors spent most of their day chasing documents. The rest of the day
            was spent apologizing to clients who <em>had</em> sent things — but into the wrong WhatsApp inbox, or an
            email that got lost.
          </p>
          <p>
            We asked the obvious question: why doesn't a proper tool exist for this?
          </p>
          <p>
            The answer was that generic tools exist — CRMs, portals, workflow apps — but none are built for the way
            Indian CA and legal firms actually work. None speak WhatsApp natively. None understand that clients
            <em> will not</em> log into a portal. None have AI that can read a phone photo of a crumpled GST invoice.
          </p>
          <p>
            So we built one.
          </p>
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading
          eyebrow="Our mission"
          title="Give Indian CA and legal firms back their evenings."
          subtitle="We're not trying to replace your judgement, your relationships, or your expertise. We just want to take the mechanical, soul-crushing chasing off your plate — so you can do the work you actually trained for."
        />
      </Section>

      <Section>
        <SectionHeading eyebrow="What we believe" title="Values we won't compromise on." align="center" className="!mx-auto" />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-slate-200 bg-white p-8">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-600 text-white">
                <v.icon size={20} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="bg-slate-50">
        <SectionHeading eyebrow="The team" title="A small team, obsessed with a specific problem." align="center" className="!mx-auto" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((t) => (
            <div key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-lg font-semibold text-white">
                {t.initials}
              </div>
              <div className="mt-4 text-sm font-semibold text-slate-900">{t.name}</div>
              <div className="text-xs text-emerald-700">{t.role}</div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">{t.bio}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Come work with us — or just say hi.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600">
            We're hiring engineers, designers, and CA-firm success partners. Or if you just want to tell us what your firm needs, we'd love to hear.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <CTAButton to="/contact" variant="primary">Get in touch</CTAButton>
            <CTAButton to="/signup" variant="outline">Start free trial</CTAButton>
          </div>
        </div>
      </Section>
    </>
  );
}
