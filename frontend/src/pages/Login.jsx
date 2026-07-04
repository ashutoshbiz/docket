import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import Wordmark from "@/components/Wordmark";
import { AUTH } from "@/constants/testIds";
import { CTAButton } from "@/components/Section";
import { toast } from "sonner";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = (e) => {
    e.preventDefault();
    toast.success("Welcome back! Redirecting to your dashboard…");
    setTimeout(() => {
      window.location.href = "https://app.docket.in/dashboard"; // dummy redirect
      // Fallback if the dummy domain doesn't resolve:
      setTimeout(() => navigate("/"), 800);
    }, 900);
  };

  return (
    <section className="grid min-h-[calc(100vh-4rem)] place-items-center bg-slate-50 px-4 py-16">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center">
          <Link to="/"><Wordmark /></Link>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Log in to Docket</h1>
          <p className="mt-1 text-sm text-slate-500">Welcome back. Let's get to your dashboard.</p>

          <form data-testid={AUTH.loginForm} onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Email</label>
              <div className="relative mt-2">
                <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  data-testid={AUTH.loginEmail}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  placeholder="you@firm.in"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">Password</label>
                <a href="#" className="text-xs font-medium text-emerald-700 hover:text-emerald-800">Forgot?</a>
              </div>
              <div className="relative mt-2">
                <Lock size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="password"
                  data-testid={AUTH.loginPassword}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-4 py-2.5 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <CTAButton type="submit" testId={AUTH.loginSubmit} variant="primary" className="w-full">
              Log in
            </CTAButton>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New to Docket?{" "}
            <Link to="/signup" className="font-medium text-emerald-700 hover:text-emerald-800">
              Start free trial
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
