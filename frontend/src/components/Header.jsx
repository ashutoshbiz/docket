import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { NAV } from "@/constants/testIds";
import Wordmark from "@/components/Wordmark";

const links = [
  { to: "/", label: "Home", key: NAV.home },
  { to: "/features", label: "Features", key: NAV.features },
  { to: "/how-it-works", label: "How It Works", key: NAV.howItWorks },
  { to: "/pricing", label: "Pricing", key: NAV.pricing },
  { to: "/about", label: "About", key: NAV.about },
  { to: "/faq", label: "FAQ", key: NAV.faq },
  { to: "/contact", label: "Contact", key: NAV.contact },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? "text-emerald-700" : "text-slate-600 hover:text-emerald-700"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" data-testid={NAV.logo} className="flex items-center gap-2">
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} data-testid={l.key} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            data-testid={NAV.login}
            onClick={() => navigate("/login")}
            className="rounded-full border border-slate-200 px-5 py-2 text-sm font-medium text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50"
          >
            Log in
          </button>
          <button
            type="button"
            data-testid={NAV.signup}
            onClick={() => navigate("/signup")}
            className="rounded-full bg-emerald-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-emerald-700"
          >
            Start free trial
          </button>
        </div>

        <button
          type="button"
          data-testid={NAV.mobileToggle}
          aria-label="Toggle menu"
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div
          data-testid={NAV.mobileMenu}
          className="border-t border-slate-200 bg-white lg:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                data-testid={`${l.key}-mobile`}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigate("/login");
                }}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigate("/signup");
                }}
                className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white"
              >
                Start free trial
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
