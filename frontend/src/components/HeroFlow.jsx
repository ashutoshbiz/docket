import { MessageCircle, FileText, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";

// Illustrated flow: WhatsApp bubble → Document scan → Vault
export default function HeroFlow() {
  return (
    <div className="relative w-full">
      <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-emerald-50 via-teal-50 to-white blur-2xl opacity-70" />
      <div className="relative rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-emerald-900/5 sm:p-6">
        {/* WhatsApp message mock */}
        <div className="rounded-2xl bg-slate-50 p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-white">
              <MessageCircle size={16} />
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-900">Docket · via WhatsApp</div>
              <div className="text-[11px] text-slate-500">to Sharma Traders · today, 10:00</div>
            </div>
          </div>
          <div className="mt-3 max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
            Hi Sharma Traders — please share your GST invoices for November. Reply here with a photo or PDF.
          </div>
          <div className="mt-2 flex justify-end">
            <div className="max-w-[70%] rounded-2xl rounded-tr-sm bg-emerald-500 px-3 py-2 text-xs text-white shadow-sm">
              [invoice_nov.pdf] ✓
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-4 flex items-center gap-3 text-slate-400">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-[10px] font-semibold uppercase tracking-widest">AI in progress</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        {/* AI classification */}
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex items-center gap-2 text-slate-900">
              <FileText size={16} className="text-teal-600" />
              <span className="text-xs font-semibold">Document</span>
            </div>
            <div className="mt-2 space-y-1 text-[11px] text-slate-600">
              <div className="flex justify-between"><span>Type</span><span className="font-medium text-slate-900">GST Invoice</span></div>
              <div className="flex justify-between"><span>Amount</span><span className="font-medium text-slate-900">₹1,24,500</span></div>
              <div className="flex justify-between"><span>GSTIN</span><span className="font-medium text-slate-900">29AAB…4K</span></div>
              <div className="flex justify-between"><span>Date</span><span className="font-medium text-slate-900">14 Nov 2025</span></div>
            </div>
            <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
              <Sparkles size={10} /> AI classified
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="flex items-center gap-2 text-slate-900">
              <ShieldCheck size={16} className="text-emerald-600" />
              <span className="text-xs font-semibold">Client Vault</span>
            </div>
            <div className="mt-2 space-y-1.5">
              {[
                "Oct 2025 · GST",
                "Sep 2025 · GST",
                "Aug 2025 · GST",
              ].map((r) => (
                <div key={r} className="flex items-center justify-between rounded-md bg-slate-50 px-2 py-1 text-[11px] text-slate-600">
                  <span>{r}</span>
                  <CheckCircle2 size={12} className="text-emerald-500" />
                </div>
              ))}
              <div className="flex items-center justify-between rounded-md bg-emerald-50 px-2 py-1 text-[11px] font-medium text-emerald-800">
                <span>Nov 2025 · GST</span>
                <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[9px] font-semibold text-white">NEW</span>
              </div>
            </div>
          </div>
        </div>

        {/* Live status */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span className="text-xs font-medium text-slate-700">Filed to Sharma Traders / GST / Nov</span>
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Live</span>
        </div>
      </div>

      {/* Floating cards */}
      <div className="absolute -left-4 top-10 hidden rotate-[-4deg] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg animate-soft-pulse sm:block">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-emerald-700">Reminder sent</div>
        <div className="text-slate-700">12 clients · WhatsApp</div>
      </div>
      <div className="absolute -right-4 bottom-8 hidden rotate-[3deg] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg sm:block">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-teal-700">On-time rate</div>
        <div className="text-slate-900 font-semibold">96.4%</div>
      </div>
    </div>
  );
}
