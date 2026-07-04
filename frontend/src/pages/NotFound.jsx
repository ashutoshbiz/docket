import { Link } from "react-router-dom";
import { CTAButton } from "@/components/Section";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center px-4 py-16">
      <div className="text-center">
        <div className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-700">404</div>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
          This page has gone missing.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-slate-600">
          The page you're looking for doesn't exist — or has moved. Let's get you back on track.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <CTAButton to="/" variant="primary">Back to home</CTAButton>
          <CTAButton to="/contact" variant="outline">Contact us</CTAButton>
        </div>
      </div>
    </section>
  );
}
