# TerraHound Homepage Imagery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the homepage sell TerraHound's accessory system at first glance with local promotional imagery and polished accessible SVG payment marks.

**Architecture:** Store selected generic promotional art under `public/images/home/` and render it using `next/image` in the existing homepage. Keep `PaymentIcons` as the shared source for the Footer and Newsletter, but render maintained provider SVGs in one aligned accessible list.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Vitest, Testing Library, React Icons.

**Repository state:** The repository has no initial commit and all existing project files are untracked on `master`. The user explicitly authorized implementation in this workspace; do not create a worktree, stage existing user files, or create commits during this change.

---

### Task 1: Establish a focused test harness and red tests

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`
- Create: `app/page.test.tsx`
- Create: `components/payment/PaymentIcons.test.tsx`

- [x] **Step 1: Install test and icon dependencies**

Run:

```powershell
npm install react-icons@^5.7.0
npm install --save-dev vitest@^3.2.4 jsdom@^26.1.0 @testing-library/react@^16.3.0 @testing-library/jest-dom@^6.8.0
```

Add this script to `package.json`:

```json
"test": "vitest run"
```

- [x] **Step 2: Add the test configuration**

Create `vitest.config.ts`:

```ts
import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  test: { environment: 'jsdom', setupFiles: ['./tests/setup.ts'], globals: true },
});
```

Create `tests/setup.ts`:

```ts
import '@testing-library/jest-dom/vitest';
```

- [x] **Step 3: Write a failing local-promotional-asset homepage test**

Create `app/page.test.tsx` with framework-safe mocks followed by this assertion:

```tsx
test('uses local accessory-led promotional assets in the Hero and Brand Story', () => {
  render(<HomePage />);

  expect(screen.getByAltText('Organized metal-detecting field accessory kit')).toHaveAttribute(
    'src',
    '/images/home/field-kit-hero.png',
  );
  expect(screen.getByAltText('Durable field accessories ready at a woodland trailhead')).toHaveAttribute(
    'src',
    '/images/home/field-kit-story.png',
  );
});
```

Mock `next/image` as an `<img>`, `next/link` as an anchor, the three motion tags used by `app/page.tsx` as plain elements, and the four local animation wrappers as fragments. Import the real `HomePage` component.

- [x] **Step 4: Write a failing accessible-payment-mark test**

Create `components/payment/PaymentIcons.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { PaymentIcons } from './PaymentIcons';

const labels = ['Visa', 'Mastercard', 'American Express', 'PayPal', 'Apple Pay', 'Google Pay', 'Discover'];

test('renders each supported method as one accessible SVG payment mark', () => {
  render(<PaymentIcons />);
  expect(screen.getByRole('list', { name: 'Accepted payment methods' })).toBeInTheDocument();
  expect(screen.getAllByRole('listitem')).toHaveLength(labels.length);
  for (const label of labels) expect(screen.getByLabelText(label).querySelector('svg')).toBeInTheDocument();
});
```

- [x] **Step 5: Run the tests and confirm the red state**

Run:

```powershell
npm test -- app/page.test.tsx components/payment/PaymentIcons.test.tsx
```

Expected: the homepage test fails because neither local asset is rendered, and the payment test fails because the component is not an accessible list.

### Task 2: Add campaign assets without touching catalog imagery

**Files:**
- Create: `public/images/home/field-kit-hero.png`
- Create: `public/images/home/field-kit-story.png`

- [x] **Step 1: Copy the user-selected Hero generation**

Run:

```powershell
New-Item -ItemType Directory -Force -Path 'public\images\home'
Copy-Item -LiteralPath 'C:\Users\app\.codex\generated_images\019ffa19-2a47-7d92-89f0-12f2d891716b\exec-983ee6c3-1675-45a1-8693-8fb2bf21d30e.png' -Destination 'public\images\home\field-kit-hero.png'
```

- [x] **Step 2: Generate a matching Brand Story asset**

Use the built-in image generator with:

```text
Use case: ads-marketing
Asset type: TerraHound Brand Story section image
Primary request: an unbranded close editorial still life of a generic waxed-canvas finds pouch, leather digging-tool holster, pinpointer sleeve, and care brush at a forest trailhead. This is generic promotional art, not a catalog product image.
Composition/framing: 1536 x 1152 4:3 landscape, accessories occupy the lower-left and centre.
Lighting/mood: warm premium late-afternoon field light; confident, durable, organised.
Color palette: espresso #1A1611, sage #5C7148, weathered canvas, leather, restrained gold #C2974A hardware.
Constraints: no detector, people, logo, branding, text, watermark, treasure, fantasy, UI, or border.
```

Copy the chosen output to `public/images/home/field-kit-story.png` and preserve the generator original.

- [x] **Step 3: Confirm geometry and existence**

Run:

```powershell
Get-Item public\images\home\field-kit-hero.png, public\images\home\field-kit-story.png | Select-Object Name,Length
```

Expected: both assets exist and are non-empty; the Hero is 16:9 and the Brand Story image is 4:3.

### Task 3: Integrate local images while preserving the homepage conversion layout

**Files:**
- Modify: `app/page.tsx:3-4,57-67,294-303`
- Test: `app/page.test.tsx`

- [x] **Step 1: Import Next Image and replace the Hero remote image**

Add `import Image from 'next/image';` and use this content inside the existing Hero motion container:

```tsx
<Image
  src="/images/home/field-kit-hero.png"
  alt="Organized metal-detecting field accessory kit"
  fill
  priority
  sizes="100vw"
  className="object-cover object-[68%_center] opacity-70"
/>
<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(26,22,17,0.82)_0%,rgba(26,22,17,0.58)_48%,rgba(26,22,17,0.35)_100%)]" />
<div className="absolute inset-0 hero-overlay" />
```

- [x] **Step 2: Replace the Brand Story remote image**

Use this `Image` inside its existing 4:3 rounded frame:

```tsx
<Image
  src="/images/home/field-kit-story.png"
  alt="Durable field accessories ready at a woodland trailhead"
  fill
  sizes="(min-width: 1024px) 50vw, 100vw"
  className="object-cover"
/>
```

- [x] **Step 3: Run the homepage test and confirm green**

Run:

```powershell
npm test -- app/page.test.tsx
```

Expected: PASS.

### Task 4: Replace hand-drawn payment marks with maintained SVG providers

**Files:**
- Modify: `components/payment/PaymentIcons.tsx`
- Test: `components/payment/PaymentIcons.test.tsx`

- [x] **Step 1: Replace the existing markup with maintained provider components**

Use `FaCcVisa`, `FaCcMastercard`, `FaCcAmex`, `FaCcPaypal`, `FaCcApplePay`, and `FaCcDiscover` from `react-icons/fa`, plus `SiGooglepay` from `react-icons/si`. Render the seven methods from this shared data shape:

```ts
{ label: 'Visa', Icon: FaCcVisa, className: 'text-[#1A1F71]' }
```

Wrap them with:

```tsx
<ul aria-label="Accepted payment methods" className="flex flex-wrap items-center gap-2">
  {paymentMethods.map(({ label, Icon, className }) => (
    <li key={label} aria-label={label} className="flex h-8 w-12 items-center justify-center rounded-md border border-white/15 bg-white px-1.5 shadow-sm">
      <Icon aria-hidden="true" focusable="false" className={`h-5 w-auto ${className}`} />
    </li>
  ))}
</ul>
```

This keeps all visible marks as SVG artwork, avoids provider-name text in the UI, and preserves the existing no-props API.

- [x] **Step 2: Run payment and full tests to confirm green**

Run:

```powershell
npm test -- components/payment/PaymentIcons.test.tsx
npm test
```

Expected: PASS.

### Task 5: Verify the finished storefront and protected constraints

**Files:**
- Modify: `docs/superpowers/plans/2026-08-13-terrahound-homepage-imagery.md`

- [x] **Step 1: Run static quality checks**

Run:

```powershell
npm run lint
npx next build
```

Expected: both commands exit with code 0; the build has no remote-image configuration error because campaign art is local.

- [x] **Step 2: Audit protected requirements**

Run:

```powershell
rg -n --glob '!node_modules/**' --glob '!.next/**' '30-day|Variant 2|Variant 3|facebook\.com|instagram\.com|twitter\.com|tiktok\.com' app components config lib
```

Expected: no output.

- [x] **Step 3: Mark every passed task checkbox complete**

Change only the tasks whose stated verification passed from `- [ ]` to `- [x]`.
