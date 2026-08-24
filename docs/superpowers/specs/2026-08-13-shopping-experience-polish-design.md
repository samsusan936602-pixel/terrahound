# Shopping Experience Polish Design

## Goal

Remove repeated trust signals and deceptive interactions while making TerraHound's browse-to-purchase experience clearer, more usable, and more accessible.

## Approved Decisions

### Homepage

- Keep payment marks in the Footer, Cart, and Checkout, where they support purchase trust. Remove the duplicated payment-mark row from the Newsletter section.
- Keep the Newsletter section, but make its action explicit and real without inventing an email backend: submitting a valid email opens a pre-addressed message to `support@terrahound.com` requesting newsletter enrollment. Supporting text explains that an email app will open.
- Convert the three Field Guide cards from misleading clickable cards into editorial, non-interactive content previews. Remove the `Read More` affordance until real article routes exist.

### Product Discovery

- Replace Header's decorative search button with an accessible search dialog. Submitting a query navigates to `/shop?search=<query>`.
- Extend the Shop page to filter the existing product set by title, description, category, and variant titles. Preserve category filters and sort behavior. Surface a clear matching-product count and a practical empty state.
- Make the sort control read as a single, labelled “Sort products” control rather than a detached filter icon and select.

### Product Purchase Surface

- Keep every card's product link and quick-add control as separate interactive elements, removing the invalid button-inside-link structure.
- Standardize catalog-card image framing with `object-contain` and restrained interior padding. This preserves authentic source photography while reducing uneven crops.
- Use thumbnail selection for two-image galleries; reserve previous/next arrows for galleries with three or more images.
- Mark unavailable variants visibly as “Out of stock” and expose that state in the accessible name.
- Increase the product-page shipping, return, and warranty reassurance text to normal readable small-body size.

### Cookie Notice

- Retain the compliant single “Got it” action and Cookie Policy link, while reducing its vertical footprint on narrow layouts so less product content is obscured.

## Constraints

- Preserve all existing TerraHound copy and gold/earth design system unless a change above is required.
- Do not add social links, text payment marks, fabricated company information, detector products, or altered return terms. Return language remains 7 days.
- Continue using real catalog product photography; no generated product imagery is introduced.

## Verification

- Add focused Vitest coverage for search/navigation, shop keyword filtering, newsletter submission affordance, card interaction structure, gallery controls, and unavailable variant labeling.
- Run the full test suite, scoped lint for modified files, `npx next build`, and a protected-term scan for `30-day`, social domains, and prohibited variant titles.
- Re-render the relevant desktop and mobile pages in the browser after implementation.
