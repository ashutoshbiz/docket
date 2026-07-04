export function Section({ children, className = "", id }) {
  return (
    <section id={id} className={`px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function SectionEyebrow({ children }) {
  return (
    <div className="inline-flex items-center rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
      {children}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, align = "left", className = "" }) {
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";
  return (
    <div className={`max-w-3xl ${alignCls} ${className}`}>
      {eyebrow && <SectionEyebrow>{eyebrow}</SectionEyebrow>}
      <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{subtitle}</p>}
    </div>
  );
}

export function CTAButton({ children, to, onClick, variant = "primary", testId, className = "", type = "button" }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all";
  const styles = {
    primary: "bg-emerald-600 text-white shadow-sm hover:bg-emerald-700",
    secondary: "bg-teal-50 text-teal-800 hover:bg-teal-100",
    outline: "border border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50",
    dark: "bg-slate-900 text-white hover:bg-slate-800",
  };
  const cls = `${base} ${styles[variant]} ${className}`;

  if (to) {
    return (
      <a href={to} data-testid={testId} className={cls} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} data-testid={testId} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
