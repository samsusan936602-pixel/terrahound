# Shopping Experience Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve TerraHound's browse-to-purchase experience by removing repetitive trust UI, making visible actions work, and improving product-card and product-detail clarity.

**Architecture:** Keep each page responsible for its own local UI state. Add a small pure product-query helper for deterministic Shop filtering; Header only builds the query and navigates. Existing Zustand toast and cart stores remain the feedback mechanisms, and no external backend is introduced.

**Tech Stack:** Next.js App Router, React 19, TypeScript, Tailwind CSS 4, Zustand, Vitest, Testing Library.

---

### Task 1: Product query and Header search

**Files:**
- Create: `lib/product-search.ts`
- Create: `lib/product-search.test.ts`
- Modify: `components/layout/Header.tsx`
- Create: `components/layout/Header.test.tsx`

- [x] **Step 1: Write failing product-query tests**

```ts
test('matches product title, description, category, and variants case-insensitively', () => {
  expect(matchesProductQuery(product, 'pouch')).toBe(true);
  expect(matchesProductQuery(product, 'waterproof')).toBe(true);
  expect(matchesProductQuery(product, 'finds-pouches')).toBe(true);
  expect(matchesProductQuery(product, 'large')).toBe(true);
});
```

- [x] **Step 2: Run the query test and confirm it fails because the helper is absent**

Run: `npm test -- lib/product-search.test.ts`

- [x] **Step 3: Implement the pure query normalizer and matcher**

```ts
export function matchesProductQuery(product: Product, query: string) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  if (!normalizedQuery) return true;
  return [product.title, product.description, product.category, ...product.variants.map((variant) => variant.title)]
    .join(' ')
    .toLocaleLowerCase()
    .includes(normalizedQuery);
}
```

- [x] **Step 4: Run the query tests and confirm they pass**

Run: `npm test -- lib/product-search.test.ts`

- [x] **Step 5: Write a failing Header test for the search dialog**

```tsx
test('opens a labelled search dialog and routes a submitted query to Shop', async () => {
  render(<Header />);
  await user.click(screen.getByRole('button', { name: 'Search products' }));
  await user.type(screen.getByLabelText('Search products'), 'pouch');
  await user.click(screen.getByRole('button', { name: 'Search gear' }));
  expect(mockPush).toHaveBeenCalledWith('/shop?search=pouch');
});
```

- [x] **Step 6: Implement the accessible Header dialog and navigation**

Add controlled open/query state, focusable search input, Escape/close controls, and `useRouter().push('/shop?search=...')` while retaining current Header design tokens.

- [x] **Step 7: Run Header tests and confirm they pass**

Run: `npm test -- components/layout/Header.test.tsx`

### Task 2: Shop filtering and clear filter controls

**Files:**
- Modify: `app/shop/ShopClient.tsx`
- Create: `app/shop/ShopClient.test.tsx`

- [x] **Step 1: Write a failing Shop test for search result count and no-results reset**

```tsx
test('filters products from the search query and offers a reset when no products match', () => {
  mockUseSearchParams.mockReturnValue(new URLSearchParams('search=not-a-product'));
  render(<ShopClient />);
  expect(screen.getByText('No gear found')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Clear filters' })).toBeInTheDocument();
});
```

- [x] **Step 2: Run the Shop test and confirm it fails**

Run: `npm test -- app/shop/ShopClient.test.tsx`

- [x] **Step 3: Implement combined category/query filtering, count copy, empty state, and labelled sort**

Read `search` from `useSearchParams`, apply `matchesProductQuery` before sorting, display `Showing N matching products` for queries, and reset category/search on clear through `router.push('/shop')`.

- [x] **Step 4: Run Shop tests and confirm they pass**

Run: `npm test -- app/shop/ShopClient.test.tsx`

### Task 3: Homepage actions and duplicate payment marks

**Files:**
- Modify: `app/page.tsx`
- Modify: `app/page.test.tsx`

- [x] **Step 1: Write failing homepage tests**

```tsx
test('does not repeat accepted-payment marks in the newsletter', () => {
  render(<HomePage />);
  expect(screen.queryByText('Secure payments accepted via')).not.toBeInTheDocument();
});

test('opens a pre-addressed enrollment email after valid newsletter submission', async () => {
  render(<HomePage />);
  await user.type(screen.getByLabelText('Email address'), 'hunter@example.com');
  await user.click(screen.getByRole('button', { name: 'Subscribe' }));
  expect(window.location.href).toContain('mailto:support%40terrahound.com');
});
```

- [x] **Step 2: Run the homepage test and confirm it fails**

Run: `npm test -- app/page.test.tsx`

- [x] **Step 3: Implement transparent newsletter handoff and non-clickable content previews**

Remove `PaymentIcons` from the homepage, add a labelled controlled email field and `mailto:` submit handler, add explanatory copy, and remove the Field Guide's pointer/Read More affordances.

- [x] **Step 4: Run homepage tests and confirm they pass**

Run: `npm test -- app/page.test.tsx`

### Task 4: Product surfaces and cookie notice

**Files:**
- Modify: `components/product/ProductCard.tsx`
- Modify: `components/product/ProductGallery.tsx`
- Modify: `components/product/VariantSelector.tsx`
- Modify: `app/product/[slug]/ProductDetailClient.tsx`
- Modify: `components/layout/CookieBanner.tsx`
- Create: `components/product/ProductGallery.test.tsx`
- Create: `components/product/VariantSelector.test.tsx`

- [x] **Step 1: Write failing gallery and unavailable-variant tests**

```tsx
test('uses thumbnails without carousel arrows for two images', () => {
  render(<ProductGallery images={['one.jpg', 'two.jpg']} alt="Pouch" />);
  expect(screen.queryByRole('button', { name: 'Previous image' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Next image' })).not.toBeInTheDocument();
});

test('labels unavailable options as out of stock', () => {
  render(<VariantSelector variants={[unavailableVariant]} onSelect={vi.fn()} />);
  expect(screen.getByRole('button', { name: 'Standard — Out of stock' })).toBeDisabled();
});
```

- [x] **Step 2: Run component tests and confirm they fail**

Run: `npm test -- components/product/ProductGallery.test.tsx components/product/VariantSelector.test.tsx`

- [x] **Step 3: Implement card semantics, image framing, gallery controls, unavailable labels, and reassurance readability**

Restructure each product card so Link and Quick Add are siblings, use `object-contain` with padding, only render gallery arrows when `images.length > 2`, append visible/accessible `Out of stock`, and use readable small-body copy for product trust badges.

- [x] **Step 4: Compact the cookie notice without changing its single-action compliance**

Use tighter vertical padding, a smaller text size at narrow breakpoints, and a compact button while retaining the Cookie Policy link and “Got it” as the only action.

- [x] **Step 5: Run component tests and confirm they pass**

Run: `npm test -- components/product/ProductGallery.test.tsx components/product/VariantSelector.test.tsx`

### Task 5: Regression verification

**Files:**
- Modify: `docs/superpowers/plans/2026-08-13-shopping-experience-polish.md`

- [x] **Step 1: Run all tests**

Run: `npm test`

- [x] **Step 2: Run focused lint**

Run: `npx eslint app/page.tsx app/shop/ShopClient.tsx components/layout/Header.tsx components/layout/CookieBanner.tsx components/product/ProductCard.tsx components/product/ProductGallery.tsx components/product/VariantSelector.tsx lib/product-search.ts`

- [x] **Step 3: Build the production application**

Run: `npx next build`

- [x] **Step 4: Scan non-negotiable content rules**

Run: `rg -n '30-day|Variant 2|Variant 3|facebook\.com|instagram\.com|twitter\.com|tiktok\.com' app components lib config || exit 0`

- [x] **Step 5: Render Home, Shop search, product detail, Cart, and Checkout in desktop and mobile viewports**

Capture inspected screenshots under `output/playwright/design-audit/` using the browser explicitly approved by the user.
