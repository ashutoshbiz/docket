export default function Wordmark({ variant = "dark" }) {
  const textColor = variant === "light" ? "text-white" : "text-slate-900";
  return (
    <div className="flex items-center gap-2">
      <div className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-600">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h9a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H4z" />
          <path d="M9 9h4" />
          <path d="M9 13h4" />
        </svg>
      </div>
      <span className={`font-heading text-lg font-semibold tracking-tight ${textColor}`} style={{ fontFamily: "Outfit, sans-serif" }}>
        Docket
      </span>
    </div>
  );
}
