import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { CheckCircle2, Mail, Lock, Building2, Phone } from "lucide-react";
import Wordmark from "@/components/Wordmark";
import { AUTH } from "@/constants/testIds";
import { CTAButton } from "@/components/Section";
import { toast } from "sonner";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ firm: "", email: "", phone: "", password: "" });

  const submit = (e) => {
    e.preventDefault();
    toast.success("Account created — setting up your workspace…");
    setTimeout(() => {
      window.location.href = "https://app.docket.in/onboarding"; // dummy redirect
      setTimeout(() => navigate("/"), 800);
    }, 900);
  };

  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <section className="grid min-h-[calc(100vh-4rem)] place-items-center bg-slate-50 px-4 py-16">
      <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid md:grid-cols-5">
        <div className="hidden bg-gradient-to-br from-emerald-600 to-teal-700 p-10 text-white md:col-span-2 md:block">
          <Wordmark variant="light" />
          <h2 className="mt-8 text-2xl font-semibold leading-tight">Give your firm back its evenings.</h2>
          <p className="mt-3 text-sm leading-relaxed text-emerald-50">
            Automated document collection, AI classification, and secure vaults — set up in under 10 minutes.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {[
              "No credit card required",
              "14-day free trial",
              "Cancel anytime",
              "Full features included",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <CheckCircle2 size={16} /> {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-8 md:col-span-3 md:p-10">
          <div className="mb-6 flex justify-center md:hidden">
            <Wordmark />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Start your free trial</h1>
          <p className="mt-1 text-sm text-slate-500">14 days. Full features. No credit card.</p>

          <form data-testid={AUTH.signupForm} onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Firm name</label>
              <div className="relative mt-2">
                <Building2 size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  data-testid={AUTH.signupFirm}
                  value={form.firm}
                  onChange={upd("firm")}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  placeholder="Malhotra & Associates"
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Work email</label>
                <div className="relative mt-2">
                  <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    data-testid={AUTH.signupEmail}
                    value={form.email}
                    onChange={upd("email")}
                    required
                    className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                    placeholder="you@firm.in"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Phone</label>
                <div className="relative mt-2">
                  <Phone size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    data-testid={AUTH.signupPhone}
                    value={form.phone}
                    onChange={upd("phone")}
                    className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                    placeholder="+91 98xxx xxxxx"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Password</label>
              <div className="relative mt-2">
                <Lock size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  data-testid={AUTH.signupPassword}
                  value={form.password}
                  onChange={upd("password")}
                  required
                  minLength={8}
                  className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  placeholder="At least 8 characters"
                />
              </div>
            </div>

            <p className="text-xs text-slate-500">
              By continuing, you agree to our{" "}
              <Link to="/terms" className="text-emerald-700 hover:underline">Terms</Link> and{" "}
              <Link to="/privacy" className="text-emerald-700 hover:underline">Privacy Policy</Link>.
            </p>

            <CTAButton type="submit" testId={AUTH.signupSubmit} variant="primary" className="w-full">
              Create my account
            </CTAButton>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already a customer?{" "}
            <Link to="/login" className="font-medium text-emerald-700 hover:text-emerald-800">Log in</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
