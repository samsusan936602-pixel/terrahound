# TerraHound — Agent Handoff Document

## Project Overview
- **Brand**: TerraHound — "Gear for Treasure Hunters"
- **Niche**: Metal detecting accessories (NOT detectors themselves)
- **Domain placeholder**: terrahound.com
- **Company**: [COMPANY LEGAL NAME], [REGISTERED ADDRESS, DE, USA]
- **Email**: support@terrahound.com
- **Phone**: [PHONE]

## Tech Stack
- Next.js 16.3.0 (App Router, Turbopack)
- TypeScript 5.x
- Tailwind CSS 4 (via @tailwindcss/postcss)
- Framer Motion (animations)
- Zustand (cart state, persist to localStorage)
- lucide-react (icons)
- clsx + tailwind-merge (cn utility)

## Design System
- **Colors**: Treasure Earth palette
  - Dark: #1A1611 (Hero, Footer, dark sections)
  - Light: #FAF7F2 (page background)
  - Gold: #C2974A (primary CTA, prices, accents)
  - Gold Deep: #9A7336 (hover states)
  - Sage: #5C7148 (secondary accent, success)
  - Rust: #D4753B (sale badges, notifications)
  - Gray: #8B7D6B (secondary text)
  - Border: #E5DDD0 (light borders)
- **Fonts**: Familjen Grotesk (display/headings) + Manrope (body)
- **CSS Variables**: Defined in `app/globals.css` under `:root` and `@theme inline`
- **Utility classes**: `.bg-gradient-gold`, `.bg-gradient-dark`, `.card-shadow`, `.card-shadow-hover`, `.hero-overlay`, `.section-spacing`, `.text-gradient-gold`, `.glass-effect`, `.animate-*`

## File Structure
```
app/
├── layout.tsx              # Root layout (fonts, Header, Footer, CartDrawer, CookieBanner, Toast)
├── page.tsx                # Homepage (8 sections, 'use client')
├── globals.css             # Design system (CSS vars, keyframes, utilities)
├── icon.svg                # Favicon SVG
├── favicon.ico             # Favicon (copy of icon.svg)
├── sitemap.ts              # Auto-generated sitemap
├── shop/
│   ├── page.tsx            # Shop page (Suspense wrapper)
│   └── ShopClient.tsx      # Category filter + sort + product grid
├── product/[slug]/
│   ├── page.tsx            # SSG product page (generateStaticParams)
│   └── ProductDetailClient.tsx  # Gallery, variants, quantity, add to cart
├── cart/
│   ├── page.tsx            # Cart page
│   └── CartClient.tsx      # Cart items, quantity, summary, checkout link
├── checkout/
│   ├── page.tsx            # Checkout page
│   ├── CheckoutClient.tsx  # 3-step form (Contact → Shipping → Review & Pay)
│   └── confirmation/page.tsx  # Order confirmation (sessionStorage order ID)
├── auth/
│   ├── login/              # Login page (LoginClient.tsx)
│   └── register/           # Register page (RegisterClient.tsx, password match validation)
├── policies/               # 9 policy pages (all server components)
│   ├── shipping/page.tsx
│   ├── returns/page.tsx
│   ├── refunds/page.tsx
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── warranty/page.tsx
│   ├── cookie/page.tsx
│   ├── prop65/page.tsx
│   └── accessibility/page.tsx
├── about/page.tsx
├── contact/
│   ├── page.tsx            # Server component (metadata)
│   └── ContactClient.tsx   # Client component (contact form)
└── faq/page.tsx

components/
├── layout/
│   ├── Header.tsx          # Sticky header, cart badge, mobile menu
│   ├── Footer.tsx          # 4-column footer, payment icons, policy links
│   ├── CartDrawer.tsx      # Centered modal cart, free shipping bar
│   ├── CookieBanner.tsx    # "Got it" button only
│   └── Toast.tsx           # Toast notifications (Zustand)
├── product/
│   ├── ProductCard.tsx     # Card with quick-add, hover effects
│   ├── ProductGallery.tsx  # Main image + thumbnails + zoom modal
│   └── VariantSelector.tsx # Variant buttons, unavailable disabled
├── payment/
│   └── PaymentIcons.tsx    # SVG icons: Visa/MC/AmEx/PayPal/ApplePay/GooglePay/Discover
├── animations/
│   └── FadeIn.tsx          # FadeInUp, FadeIn, ScaleIn, StaggerContainer, StaggerItem
└── ui/                     # (empty, reserved)

lib/
├── types.ts                # Product, Variant, ProductCategory interfaces
├── store.ts                # Zustand cart store (persist) + toast store
├── utils.ts                # cn(), formatPrice(), slugify()
└── data/
    ├── products.ts         # 83 products (real Shopify CDN images)
    └── index.ts            # Helper functions (getByCategory, getBySlug, getFeatured, getRelated)

config/
└── site.ts                 # Site config, 6 categories, navLinks, policyLinks

public/
├── robots.txt              # Points to sitemap
└── (favicon files in app/)

next.config.ts              # images.remotePatterns: cdn.shopify.com, images.unsplash.com
```

## Product Data
- **83 products** across 6 categories:
  - finds-pouches: 21
  - digging-tool-pouches: 13
  - detector-carry-bags: 12
  - pinpointer-holsters: 10
  - cleaning-care: 12
  - field-accessories: 15
- All images from `cdn.shopify.com` (real Shopify CDN)
- Each product: 2+ images, 3 variants (non-duplicate titles), ≥1 available
- Low-price items: $3.90–$6.99 range (coil covers, brushes, caps, cleaning cloths)
- Products 1-40: real data from Shopify stores (metaldetector.com, seriousdetecting.com, highplainsprospectors.com, metaldetectingstuff.com)
- Products 41-83: TerraHound-branded supplemental products using real Shopify CDN images from related products

## Compliance Status (All PASS)
- ✅ Return window: 7 days (NO "30-day" anywhere)
- ✅ Warranty: electronic 1 year, non-electronic 90 days
- ✅ Terms: JAMS arbitration, class action waiver, Delaware governing law, liability limitation
- ✅ Privacy: CCPA compliant, Do Not Sell link → mailto:support@terrahound.com
- ✅ Prop 65: California Proposition 65 warning with chemical/lead mention
- ✅ Accessibility: WCAG 2.1 AA commitment
- ✅ Cookie Policy: says "acknowledge" (not "accept or decline")
- ✅ CookieBanner: "Got it" button only
- ✅ Footer: Do Not Sell / Prop 65 / Cookie / Accessibility links
- ✅ No social media links/buttons anywhere
- ✅ No demo/development/preview text
- ✅ No fabricated EIN/registration numbers
- ✅ Payment icons: pure SVG, no text (7 payment methods)
- ✅ sitemap.ts + robots.txt exist
- ✅ next.config images.remotePatterns configured
- ✅ Build passes: 107 static pages, 0 errors

## Backend API Placeholders
The following comments exist in code for future backend integration:
- `// POST /api/checkout` — in CheckoutClient.tsx
- `// POST /api/auth/login` — in LoginClient.tsx
- `// POST /api/auth/register` — in RegisterClient.tsx

## Placeholders to Replace Before Production
- [COMPANY LEGAL NAME] → actual Delaware LLC name
- [REGISTERED ADDRESS, DE, USA] → actual registered address
- [PHONE] → actual customer service phone
- [BUSINESS HOURS] → actual business hours (in ContactClient.tsx)
- Payment gateway API keys
- Email/SMTP configuration
- Google Analytics ID
- Facebook Pixel ID
- Domain DNS pointing
- SSL certificate

## Build & Dev Commands
```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build (107 static pages)
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Known Minor Issues (Non-blocking)
1. **ContactClient.tsx line 82**: `[BUSINESS HOURS]` placeholder visible to users — replace before launch
2. **Products 41-83**: TerraHound-branded supplemental products use real Shopify CDN images but are not from an actual TerraHound store — descriptions are AI-generated but realistic
3. **Header search button**: Non-functional (decorative only) — wire to search API when backend ready
4. **Newsletter form**: `onSubmit` prevents default but doesn't send data anywhere — wire to email service

## Rules for Future Agents
1. **NEVER** add "30-day" return text — always use 7 days
2. **NEVER** add social media links/buttons
3. **NEVER** use "Variant 2" or "Variant 3" as variant titles
4. **ALWAYS** include at least 1 product priced $3.99–$6.99
5. **ALWAYS** keep product count ≥ 70 with even category distribution
6. **ALWAYS** use SVG icons for payments (no text)
7. **ALWAYS** keep company info as placeholders (don't fabricate)
8. **ALWAYS** run `npx next build` after changes to verify
9. **NEVER** use PowerShell to write/modify .ts files (corruption risk) — use Write/Edit tools
10. **NEVER** run `node -e` with regex on Windows (escaping issues) — write .mjs files instead

## Homepage Sections (8)
1. Hero — full-screen dark, parallax scroll, gold CTA
2. Trust Bar — Free Shipping / 7-Day Returns / 1-Year Warranty / Secure Checkout
3. Category Tiles — 6 cards with icons
4. Featured Products — 12 product cards
5. Content Guide — 3 blog article previews
6. Brand Proof — 3 testimonials with star ratings
7. Brand Story — 2-column image + text
8. Newsletter — email subscribe + payment icons
