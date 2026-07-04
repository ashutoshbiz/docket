# Docket — Marketing Website PRD

## Original problem statement
Build a complete, modern, professional multi-page marketing website for Docket — a B2B SaaS platform for document collection & compliance reminders. Originally scoped for CA and legal firms in India; expanded to also cover Insurance agents/brokers, Loan/mortgage brokers & DSAs, Wealth/financial advisors, and Real estate/property managers.

## User choices (verbatim)
- Accent color: **Emerald + Teal**
- Contact form: **mailto link**
- Login/Signup: **redirect to a dummy link**
- Legal firms: **shown as fully available (no "coming soon")**
- Testimonials: **realistic fictional**
- Collection channels: WhatsApp Cloud API (primary), Telegram Bot API, SMS/MMS (Twilio · MSG91 · Gupshup), Facebook Messenger, Instagram DM, RCS
- Show icons, flows, animations
- Show AI provider icons (OpenAI, Claude, Gemini)

## Architecture
- **Frontend**: React 19 + React Router v7, Tailwind CSS, shadcn/ui (Accordion, Sonner), Lucide icons, Outfit + Public Sans + JetBrains Mono via Google Fonts.
- **Backend**: Existing FastAPI template (unused for this MVP — pure marketing site).
- **Routing**: Real routes for `/`, `/features`, `/how-it-works`, `/pricing`, `/about`, `/faq`, `/contact`, `/login`, `/signup`, `/privacy`, `/terms`, `*` (404).
- **Shared components**: `Layout`, `Header` (with mobile hamburger), `Footer`, `Wordmark`, `HeroFlow`, `ChannelsAndAI`, `BrandIcons`.

## Implemented (Dec 2025)
- 11 pages + 404 with shared header/footer and dynamic `document.title` + description per route.
- Hero with animated WhatsApp → AI → Vault flow mock.
- Before/After contrast, 4-step how-it-works preview, features grid, 6-audience "Who it's for" grid.
- Channels section with 6 brand-icon cards (WhatsApp, Telegram, SMS, Messenger, Instagram, RCS) + animated dashed SVG connector into a "Docket engine" unified-inbox visual.
- AI models strip (dark card) showcasing OpenAI, Claude, Gemini.
- Trust bar, security card with mock audit trail, testimonials, final CTA band.
- Features page: 8 detailed feature blocks (multi-channel expanded with all channels, AI extraction expanded with multi-model routing).
- How It Works page: 5-step vertical timeline + escalation-ladder section with terminal-style timeline.
- Pricing page: 4 tiers (Starter/Growth/Professional/Enterprise) with monthly/annual toggle (17% annual discount), comparison table, billing FAQ accordion.
- About page: founder story, mission, values, placeholder team.
- FAQ page: 10 accordion items.
- Contact page: form → mailto:hello@docket.in prefilled, Book-a-demo → mailto:demo@docket.in.
- Login + Signup: static UI with toast + dummy `window.location` redirect to `https://app.docket.in/...`.
- Privacy + Terms: legal boilerplate placeholders.
- Mobile-responsive header (hamburger below `lg`).
- SEO basics: per-route title/description, favicon, OG tags.

## Test IDs
Centralised in `/app/frontend/src/constants/testIds.js`. Covers nav, hero CTAs, pricing toggles, plan cards, FAQ items, contact + auth forms.

## Backlog (P1)
- Real testimonial logos / videos when available.
- Real contact-form backend (SendGrid/Resend) once keys are ready.
- Real auth wiring when product backend is ready.
- Blog / resources section.
- SEO: sitemap.xml, robots.txt, structured data.

## Next Action Items
- Legal review of Privacy + Terms boilerplate.
- Design pass on placeholder team headshots.
- Wire "Book a demo" to a real scheduling link (Cal.com / Calendly).
- Add customer-logo bar with real logos when signed.
