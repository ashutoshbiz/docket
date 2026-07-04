import { WhatsAppIcon, TelegramIcon, SmsIcon, MessengerIcon, InstagramIcon, RcsIcon, OpenAIIcon, ClaudeIcon, GeminiIcon } from "@/components/BrandIcons";
import { Sparkles, ArrowRight, FileText, ShieldCheck } from "lucide-react";

const channels = [
  { Icon: WhatsAppIcon, name: "WhatsApp", desc: "Cloud API — highest priority for India", color: "bg-emerald-500", ring: "ring-emerald-100", badge: "Primary" },
  { Icon: TelegramIcon, name: "Telegram", desc: "Bot API — great backup for tech-savvy clients", color: "bg-sky-500", ring: "ring-sky-100" },
  { Icon: SmsIcon, name: "SMS / MMS", desc: "Twilio · MSG91 · Gupshup — reaches every phone", color: "bg-slate-800", ring: "ring-slate-100" },
  { Icon: MessengerIcon, name: "Messenger", desc: "Facebook Messenger via webhooks", color: "bg-blue-600", ring: "ring-blue-100" },
  { Icon: InstagramIcon, name: "Instagram DM", desc: "Meta Business API — same webhook pattern", color: "bg-pink-500", ring: "ring-pink-100" },
  { Icon: RcsIcon, name: "RCS", desc: "Rich messaging over Google & Indian telecoms", color: "bg-indigo-500", ring: "ring-indigo-100", badge: "Coming" },
];

export default function ChannelsSection() {
  return (
    <section className="border-y border-slate-200 bg-white px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Channels
          </div>
          <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Meet clients where they already are.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            Docket collects documents across every channel Indian clients actually use — with WhatsApp Cloud API
            as the default, and automatic fallbacks so no message ever goes unread.
          </p>
        </div>

        {/* Animated channel flow */}
        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
          {/* Channels */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {channels.map((c, i) => (
              <div
                key={c.name}
                className="group relative rounded-2xl border border-slate-200 bg-white p-4 transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
                style={{ animation: `fadeUp 0.6s ease-out both`, animationDelay: `${i * 80}ms` }}
              >
                {c.badge && (
                  <span className={`absolute -top-2 right-3 rounded-full ${c.badge === "Primary" ? "bg-emerald-600" : "bg-slate-700"} px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white`}>
                    {c.badge}
                  </span>
                )}
                <div className={`grid h-10 w-10 place-items-center rounded-xl ${c.color} text-white ring-4 ${c.ring}`}>
                  <c.Icon size={18} />
                </div>
                <div className="mt-3 text-sm font-semibold text-slate-900">{c.name}</div>
                <div className="mt-1 text-[11px] leading-relaxed text-slate-500">{c.desc}</div>
              </div>
            ))}
          </div>

          {/* Arrow / connector */}
          <div className="hidden lg:block">
            <svg width="80" height="140" viewBox="0 0 80 140" fill="none">
              <path d="M0 70 C 30 70, 50 20, 78 70" stroke="#10B981" strokeWidth="2" strokeDasharray="6 4" className="animate-dash" />
              <path d="M0 70 C 30 70, 50 120, 78 70" stroke="#0D9488" strokeWidth="2" strokeDasharray="6 4" className="animate-dash" />
              <path d="M78 70 l-8 -5 v10 z" fill="#0D9488" />
            </svg>
          </div>

          {/* Docket engine */}
          <div className="relative rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50 p-6">
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-600 text-white shadow-md">
                <Sparkles size={20} />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-emerald-700">Docket engine</div>
                <div className="text-sm font-semibold text-slate-900">Unified inbox · AI classifier</div>
              </div>
            </div>
            <div className="mt-5 space-y-2">
              {[
                { i: FileText, t: "Incoming: 'invoice_nov.pdf' via WhatsApp", tag: "WhatsApp" },
                { i: FileText, t: "Incoming: KYC.jpg via Telegram", tag: "Telegram" },
                { i: FileText, t: "Incoming: bank_stmt.pdf via SMS link", tag: "SMS" },
                { i: ShieldCheck, t: "Filed → Sharma / GST / Nov · classified", tag: "Vault" },
              ].map((r, k) => (
                <div key={k} className="flex items-center gap-2 rounded-lg bg-white/70 px-3 py-2 text-[11px] text-slate-700 backdrop-blur">
                  <r.i size={13} className="text-emerald-600" />
                  <span className="flex-1 truncate">{r.t}</span>
                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[9px] font-semibold text-white">{r.tag}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-[11px] text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
              </span>
              Live · one dashboard, every channel
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// AI stack strip
const models = [
  { Icon: OpenAIIcon, name: "OpenAI GPT", role: "Classification & reasoning", color: "text-emerald-700 bg-emerald-50" },
  { Icon: ClaudeIcon, name: "Anthropic Claude", role: "Long-doc extraction", color: "text-amber-700 bg-amber-50" },
  { Icon: GeminiIcon, name: "Google Gemini", role: "Vision & OCR", color: "text-blue-700 bg-blue-50" },
];

export function AIStackStrip() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-3xl border border-slate-200 bg-slate-900 p-8 sm:p-12">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              AI models under the hood
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              We pick the right model for the right document — so you don't have to.
            </h2>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
              Docket routes documents to the model that handles them best. Vision for phone photos.
              Long-context models for annexures. Fast classifiers for high-volume batches. All behind one
              simple API you never see.
            </p>
          </div>
          <div className="grid gap-3">
            {models.map((m, i) => (
              <div
                key={m.name}
                className="group flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-800/70 p-4 transition-all hover:border-emerald-500/40 hover:bg-slate-800"
                style={{ animation: `fadeUp 0.6s ease-out both`, animationDelay: `${i * 100}ms` }}
              >
                <div className={`grid h-12 w-12 flex-none place-items-center rounded-xl ${m.color}`}>
                  <m.Icon size={22} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-white">{m.name}</div>
                  <div className="text-xs text-slate-400">{m.role}</div>
                </div>
                <ArrowRight size={16} className="text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
