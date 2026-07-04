import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from "lucide-react";
import Wordmark from "@/components/Wordmark";
import { FOOTER } from "@/constants/testIds";

const groups = [
  {
    title: "Product",
    links: [
      { to: "/features", label: "Features" },
      { to: "/how-it-works", label: "How it works" },
      { to: "/pricing", label: "Pricing" },
      { to: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About" },
      { to: "/contact", label: "Contact" },
      { to: "/signup", label: "Start free trial" },
      { to: "/login", label: "Log in" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms of Service" },
    ],
  },
];

export default function Footer() {
  return (
    <footer data-testid={FOOTER.root} className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Wordmark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              Document collection on autopilot for CA firms, law firms, insurance brokers, DSAs, wealth
              advisors and property managers — across WhatsApp, Telegram, SMS, Messenger, Instagram and RCS.
            </p>
            <div className="mt-6 space-y-2 text-sm text-slate-600">
              <a href="mailto:hello@docket.in" className="flex items-center gap-2 hover:text-emerald-700">
                <Mail size={14} /> hello@docket.in
              </a>
              <a href="tel:+919999999999" className="flex items-center gap-2 hover:text-emerald-700">
                <Phone size={14} /> +91 99999 99999
              </a>
              <span className="flex items-center gap-2">
                <MapPin size={14} /> WeWork Galaxy, Bengaluru, India
              </span>
            </div>
            <div className="mt-6 flex gap-3">
              <a href="#" aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700">
                <Linkedin size={16} />
              </a>
              <a href="#" aria-label="Twitter" className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700">
                <Twitter size={16} />
              </a>
              <a href="#" aria-label="GitHub" className="grid h-9 w-9 place-items-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700">
                <Github size={16} />
              </a>
            </div>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{g.title}</div>
              <ul className="mt-4 space-y-3">
                {g.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-sm text-slate-600 transition-colors hover:text-emerald-700">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} Docket Technologies Pvt. Ltd. All rights reserved.</p>
          <p className="text-xs text-slate-500">Made for CA & Legal firms in India.</p>
        </div>
      </div>
    </footer>
  );
}
