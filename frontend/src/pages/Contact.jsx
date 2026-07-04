import { useState } from "react";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";
import { Section, SectionHeading, CTAButton } from "@/components/Section";
import { CONTACT } from "@/constants/testIds";
import { toast } from "sonner";

export default function Contact() {
  const [form, setForm] = useState({ name: "", firm: "", email: "", phone: "", message: "" });

  const update = (k) => (e) => setForm((s) => ({ ...s, [k]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in your name, email, and a short message.");
      return;
    }
    const subject = encodeURIComponent(`Docket enquiry from ${form.firm || form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nFirm: ${form.firm}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:hello@docket.in?subject=${subject}&body=${body}`;
    toast.success("Opening your email client...");
  };

  return (
    <>
      <section className="border-b border-slate-200 bg-gradient-to-b from-emerald-50/30 to-white px-4 pb-16 pt-16 sm:px-6 sm:pt-20 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Contact
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Talk to a human at Docket.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Book a demo, ask a question, or tell us what your firm needs. We reply within one working day.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <h2 className="text-xl font-semibold text-slate-900">Send us a message</h2>
              <p className="mt-1 text-sm text-slate-500">Your email client will open with the details pre-filled.</p>

              <form data-testid={CONTACT.form} onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Your name *</label>
                  <input
                    data-testid={CONTACT.name}
                    value={form.name}
                    onChange={update("name")}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                    placeholder="CA Rakesh Malhotra"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Firm name</label>
                  <input
                    data-testid={CONTACT.firm}
                    value={form.firm}
                    onChange={update("firm")}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                    placeholder="Malhotra & Associates"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Email *</label>
                  <input
                    type="email"
                    data-testid={CONTACT.email}
                    value={form.email}
                    onChange={update("email")}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                    placeholder="rakesh@firm.in"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Phone</label>
                  <input
                    data-testid={CONTACT.phone}
                    value={form.phone}
                    onChange={update("phone")}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                    placeholder="+91 98xxx xxxxx"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Message *</label>
                  <textarea
                    data-testid={CONTACT.message}
                    value={form.message}
                    onChange={update("message")}
                    rows={5}
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                    placeholder="Tell us about your firm — how many clients, what compliance cycles, what's frustrating today."
                  />
                </div>
                <div className="sm:col-span-2 flex flex-wrap items-center gap-3 pt-2">
                  <CTAButton type="submit" testId={CONTACT.submit} variant="primary">Send message</CTAButton>
                  <CTAButton
                    to="mailto:demo@docket.in?subject=Book%20a%20demo"
                    testId={CONTACT.bookDemo}
                    variant="secondary"
                  >
                    <Calendar size={16} /> Book a demo
                  </CTAButton>
                </div>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <a href="mailto:hello@docket.in" className="block rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-emerald-200 hover:shadow-md">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><Mail size={18} /></div>
              <div className="mt-4 text-sm font-semibold text-slate-900">Email us</div>
              <div className="text-sm text-slate-600">hello@docket.in</div>
              <div className="mt-2 text-xs text-slate-500">Sales, support, or a general hello.</div>
            </a>
            <a href="tel:+919999999999" className="block rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-emerald-200 hover:shadow-md">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-800"><Phone size={18} /></div>
              <div className="mt-4 text-sm font-semibold text-slate-900">Call us</div>
              <div className="text-sm text-slate-600">+91 99999 99999</div>
              <div className="mt-2 text-xs text-slate-500">Mon–Sat · 10am – 7pm IST</div>
            </a>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-slate-100 text-slate-700"><MapPin size={18} /></div>
              <div className="mt-4 text-sm font-semibold text-slate-900">Visit us</div>
              <div className="text-sm text-slate-600">WeWork Galaxy, Residency Road<br />Bengaluru, Karnataka 560025</div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
