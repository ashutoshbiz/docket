import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const PAGE_META = {
  "/": {
    title: "Docket — Never chase a client for documents again",
    description:
      "Automated WhatsApp reminders, AI document classification, and secure client vaults for CA and legal firms in India.",
  },
  "/features": {
    title: "Features — Docket",
    description:
      "Multi-channel collection, AI classification, auto-escalation, per-client vaults, audit trail, and a real-time dashboard.",
  },
  "/how-it-works": {
    title: "How It Works — Docket",
    description:
      "Five steps to zero-touch document collection: schedule, remind, receive, classify, and store.",
  },
  "/pricing": {
    title: "Pricing — Docket",
    description:
      "Simple, transparent pricing for CA and legal firms of every size. Starter, Growth, Professional and Enterprise plans.",
  },
  "/about": {
    title: "About — Docket",
    description:
      "The story behind Docket and our mission to give Indian CA and legal firms their time back.",
  },
  "/faq": {
    title: "FAQ — Docket",
    description:
      "Answers to common questions about security, WhatsApp, onboarding, and supported document types.",
  },
  "/contact": {
    title: "Contact — Docket",
    description: "Talk to our team, book a demo, or ask a question.",
  },
  "/login": { title: "Log in — Docket", description: "Log in to your Docket account." },
  "/signup": {
    title: "Start free trial — Docket",
    description: "Create your Docket account and start collecting documents on autopilot.",
  },
  "/privacy": { title: "Privacy Policy — Docket", description: "How Docket handles your data." },
  "/terms": { title: "Terms of Service — Docket", description: "Terms of using Docket." },
};

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = PAGE_META[pathname] || PAGE_META["/"];
    document.title = meta.title;
    let d = document.querySelector('meta[name="description"]');
    if (!d) {
      d = document.createElement("meta");
      d.name = "description";
      document.head.appendChild(d);
    }
    d.setAttribute("content", meta.description);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
