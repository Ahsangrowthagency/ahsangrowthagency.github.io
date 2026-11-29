# Ahsan Growth Agency (`ahsangrowthagency.github.io`)

Next.js 15 (App Router + TypeScript) website for **Ahsan Growth Agency** (Lahore, Pakistan), redesigned with a minimal dark-editorial agency aesthetic, Framer Motion animations, Lucide icons, and static export (`output: "export"`) for free hosting on GitHub Pages.

## Design System
- **Style:** Minimal Dark Editorial Growth Studio
- **Palette:** Obsidian `#09090B`, Surface `#111116`, Ivory `#FAFAFA`, Zinc `#A1A1AA`, Indigo `#6366F1` accent, Emerald `#10B981` for live/WhatsApp actions
- **Typography:** Plus Jakarta Sans (display), Inter (body), JetBrains Mono (account numbers & KPIs)
- **Motion:** Framer Motion scroll reveals, spring filter tabs, animated FAQ accordion, modal, and live assistant drawer

## Project Structure

```text
ahsangrowthagency.github.io/
├── .github/workflows/deploy.yml    # Automatic GitHub Pages deploy on push to main
├── public/
│   ├── googlef14b1bc04cc174bf.html # Google Search Console verification (do not delete)
│   └── images/                     # Owner portrait, payment logos, and payment QR codes
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout, Google Fonts & SEO metadata
│   │   ├── page.tsx                # Entry page
│   │   └── globals.css             # Complete responsive design system
│   ├── data/
│   │   ├── siteConfig.ts           # Services, payments, FAQs, WhatsApp English templates, seed reviews
│   │   └── chatbotKb.ts            # Live Assistant English replies & intent matcher
│   └── components/                 # Modular React components
│       ├── HomeClient.tsx
│       ├── Reveal.tsx              # Reusable Framer Motion scroll-reveal wrapper
│       ├── Header.tsx              # Sticky glassmorphic navbar + mobile drawer
│       ├── Hero.tsx                # Editorial hero + animated Growth Studio card
│       ├── ServicesSection.tsx     # Interactive filter tabs + 6 service cards
│       ├── OwnerSection.tsx        # Founder profile & direct links
│       ├── OrderForm.tsx           # 3-step guide + dynamic English WhatsApp Order Builder
│       ├── PaymentSection.tsx      # Verified accounts, Copy button, QR frames & receipt notice
│       ├── FaqSection.tsx          # Peace of Mind + animated FAQ accordion
│       ├── ReviewsSection.tsx      # Seed + Firebase Firestore cloud reviews + animated modal
│       ├── ContactSection.tsx      # Contact bento grid + CTA band
│       ├── FloatingActions.tsx     # Desktop floating dock / mobile frosted bottom bar
│       ├── ChatWidget.tsx          # Animated Live Assistant + guided English order flow
│       └── Footer.tsx
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Development Commands

```bash
cd ahsangrowthagency.github.io
npm install
npm run dev      # http://localhost:3000
npm run build    # Static export into ./out
```
