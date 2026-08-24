# Homepage Imagery Design QA

## Comparison Target

- Source visual truth: `public/images/home/field-kit-hero.png`, selected product-forward Hero artwork, 2048 × 1152 pixels.
- Supporting promotional asset: `public/images/home/field-kit-story.png`, 1536 × 1152 pixels.
- Implementation: homepage route `/` rendered by `app/page.tsx`.

## Rendered Evidence

- Desktop Hero screenshot: `.playwright-cli/page-2026-08-13T08-38-14-217Z.png`, 1440 × 1024 CSS pixels, device scale factor 1, default homepage state.
- Mobile Hero screenshot: `.playwright-cli/page-2026-08-13T08-34-21-517Z.png`, 390 × 844 CSS pixels, device scale factor 1, default homepage state.
- Desktop newsletter and Footer screenshot: `.playwright-cli/page-2026-08-13T08-39-03-441Z.png`, 1440 × 1024 CSS pixels, device scale factor 1, page-end state.
- Mobile payment-mark region: `.playwright-cli/element-2026-08-13T08-37-24-694Z.png`.
- Browser console: no errors in desktop or mobile states.
- Normalization: source artwork is a 16:9 raster asset displayed with `object-cover`; implementation was judged at CSS-pixel screenshots rather than against a differently framed device mockup.

## Findings

No actionable P0, P1, or P2 findings.

### Required Fidelity Surfaces

- Fonts and typography: the existing Familjen Grotesk display hierarchy remains clear. Desktop and mobile heading wrapping retains the intended two-line hierarchy, and the body copy remains readable over the dark overlay.
- Spacing and layout rhythm: the centered conversion block is balanced within the Hero at 1440 pixels. At 390 pixels the two CTA buttons stack with comfortable separation and no overlap. The newsletter and Footer retain a consistent grid and vertical rhythm.
- Colors and visual tokens: dark overlay, gold eyebrow/CTA, and white headline preserve the existing TerraHound palette and provide strong contrast over the new campaign art.
- Image quality and asset fidelity: the Hero visibly prioritizes a finds pouch, digging-tool holster, pinpointer holster, and carry bag instead of a detector. The mobile crop retains the key bag and holster detail, while the desktop crop gives the accessories sufficient visual weight. The complementary Brand Story asset uses the same durable canvas-and-leather art direction. Real catalog product imagery was not changed.
- Copy and content: Hero and Brand Story copy are unchanged. The Hero's existing copy clearly names pouches, holsters, bags, and field accessories.
- Icons: all seven payment marks appear as crisp, consistent SVG provider marks in the newsletter and Footer. They are readable at desktop and wrap cleanly at mobile width. Accessibility inspection confirms an `Accepted payment methods` list with named entries for Visa, Mastercard, American Express, PayPal, Apple Pay, Google Pay, and Discover.
- Accessibility and responsive behavior: local promotion images expose descriptive alt text; responsive views showed no clipped text or controls; the browser console reported no errors.

## Focused Region Comparison

- A focused payment-mark capture was required because individual card marks are too small for reliable inspection in the full page screenshot. It shows evenly sized white plates, consistent gaps, and recognizable SVG marks.
- The Hero full-view captures provided enough detail to review title contrast, accessory focal positioning, and mobile crop; no further crop was needed.

## Follow-up Polish

- [P3] The payment cards intentionally wrap to two rows in the narrow mobile newsletter. This remains readable and balanced; reduce the mark size only if a single-row mobile treatment becomes a later brand preference.

## Implementation Checklist

- [x] Compare the selected Hero source against desktop and mobile renders.
- [x] Validate the shared payment marks in newsletter and Footer.
- [x] Check browser console errors.
- [x] Confirm accessibility names and local-image alternative text.

final result: passed
