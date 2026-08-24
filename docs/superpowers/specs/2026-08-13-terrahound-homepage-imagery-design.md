# TerraHound Homepage Imagery Design

## Objective

Make the homepage immediately communicate that TerraHound sells field-ready metal-detecting accessories—not metal detectors—while retaining the existing dark, earth-toned brand system and the Hero's centered conversion copy.

## Selected Visual Direction

Use the selected product-forward field-kit scene as the Hero art direction. The composition shows a coordinated accessory system: a finds pouch, digging-tool holster, pinpointer holster, and carry bag. Accessories are large enough to read at a glance, sit outside the headline safe area, and use natural canvas, leather, and black hardware to signal durability and organization.

Generated imagery is limited to atmospheric, non-catalog promotional art. It must never replace the real Shopify product photographs used in product grids or product detail pages, and it must not claim that a depicted generic item is a purchasable TerraHound SKU.

## Homepage Assets

### Hero

- Save the selected 2048 × 1152 field-kit image as `public/images/home/field-kit-hero.png`.
- Replace the remote Unsplash Hero source in `app/page.tsx` with a local `next/image` asset using `fill`, `priority`, and responsive `sizes`.
- Preserve the existing scroll-scale motion, centered content, CTA labels, dark Hero height, and `.hero-overlay` gradient.
- Keep the gear grouped on the right/lower right, with an additional left-to-right dark overlay so title, body copy, and buttons remain legible at all responsive widths.
- Update alt text to describe a generic organized field accessory kit without naming fictional products.

### Brand Story

- Generate one matching 4:3 lifestyle editorial image for the existing "Built by Hunters, for Hunters" section: a close, unbranded arrangement of durable field accessories at a trailhead, with no detector, people, logos, text, or claim that the pieces are catalog items.
- Save it as `public/images/home/field-kit-story.png` and use it in place of the current remote Unsplash source.
- Maintain the existing 4:3 rounded image frame and preserve all story copy and navigation.

## Payment-Marks Design

- Replace the current hand-drawn payment SVG set with maintained provider vector icon components from `react-icons` so the marks are recognizable, consistent, and not improvised.
- Continue to represent the current seven supported methods: Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, and Discover.
- Use a shared, compact 48 × 30 card plate with a subtle border, consistent padding, and high-contrast marks; use provider names only for accessible `aria-label` metadata, never visible text.
- Keep the public `PaymentIcons` component API unchanged so both the Footer and Newsletter continue to render the same payment-method set.

## Non-Goals

- Do not change catalog products, product images, product count, category distribution, prices, variants, checkout, or policy content.
- Do not add detector products, social links, text-based payment labels, or non-SVG payment marks.
- Do not change the 7-day returns promise or any company-information placeholder.

## Verification

- Add focused component tests before implementation that confirm the Hero and Brand Story use local promotional assets and that `PaymentIcons` exposes all seven accessible SVG payment marks without visible provider text.
- Run the focused tests, `npm run lint`, and `npx next build` after the implementation.
- Visually inspect the Hero at desktop and mobile widths for headline contrast, uncropped core accessories, and consistent payment-mark sizing in both the Footer and Newsletter.
