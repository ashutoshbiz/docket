import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Section, SectionHeading, CTAButton } from "@/components/Section";
import { FAQ_PAGE } from "@/constants/testIds";

const faqs = [
  {
    q: "Do my clients need to install anything?",
    a: "No. Clients receive requests on WhatsApp, email, or SMS — whichever they use. They reply with a photo or file on the same channel. No app, no login, no portal, no password to reset.",
  },
  {
    q: "Is my client data secure?",
    a: "Yes. All documents are encrypted at rest with 256-bit AES and in transit with TLS 1.3. Access is strictly role-based — juniors, partners, and admins see only what they're authorized to. Data is hosted in Indian data centres and handled per DPDP guidelines. We maintain a full immutable audit trail of every access.",
  },
  {
    q: "Can I customize the compliance schedule for each client?",
    a: "Absolutely — that's a core feature. You can set monthly GST cycles, quarterly TDS, annual ITR, one-off case files, or any custom recurring or ad-hoc request. Schedules can be bulk-applied to client groups and adjust automatically around Indian holidays.",
  },
  {
    q: "What if a client doesn't respond?",
    a: "Docket runs a configurable escalation ladder: a polite follow-up at T+2 days, a multi-channel nudge (email + SMS) at T+5, and a partner-level flag on your dashboard at T+7. As the deadline approaches, you get an actionable alert — not another cheerful reminder.",
  },
  {
    q: "Which document types does Docket support?",
    a: "Docket's AI recognizes 30+ Indian document types out of the box — GST invoices, bank statements, PAN, Aadhaar, GSTIN filings, TDS certificates, agreements, KYC forms, ITR acknowledgements and more. For document types unique to your practice, you can add custom classifiers.",
  },
  {
    q: "Can I use Docket for legal firms too?",
    a: "Yes. Legal firms use Docket for client KYC, engagement letters, case-file documents, and recurring compliance filings. The core problem — collecting documents from clients on time, without chasing — is identical.",
  },
  {
    q: "Do you integrate with our accounting software?",
    a: "We integrate with Tally, Zoho Books, and QuickBooks on the Professional and Enterprise plans. Custom integrations are available for Enterprise. Even without an integration, everything can be exported as organized folders or CSV.",
  },
  {
    q: "What if my client sends a bad photo of an invoice?",
    a: "The AI still does its best — we're tuned for real-world Indian client behaviour, which includes wrinkled paper, poor lighting, and rotated phone photos. Low-confidence extractions are flagged for a quick human review inside your dashboard.",
  },
  {
    q: "Can multiple partners in my firm use the same account?",
    a: "Yes, on the Professional and Enterprise plans. You can add unlimited team members with role-based permissions — junior, partner, admin — and assign clients to specific partners.",
  },
  {
    q: "How long does onboarding take?",
    a: "Most firms are up and running in under 30 minutes. Import your client list from CSV or Excel, set your compliance schedules (or use our templates), and the first reminders can go out the same day.",
  },
];

export default function FAQ() {
  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-teal-50/30 to-white px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            FAQ
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Questions? We have answers.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            The stuff CA partners always ask us on the first call. If your question isn't here,{" "}
            <a href="/contact" className="font-medium text-emerald-700 hover:text-emerald-800">get in touch</a>.
          </p>
        </div>
      </section>

      <Section>
        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={f.q}
                data-testid={FAQ_PAGE.item(i)}
                value={`item-${i}`}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <AccordionTrigger className="px-6 py-5 text-left text-base font-medium text-slate-900 hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-16 text-center">
          <CTAButton to="/contact" variant="primary">Still have a question? Talk to us</CTAButton>
        </div>
      </Section>
    </>
  );
}
