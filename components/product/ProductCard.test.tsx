import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { ProductCard } from './ProductCard';

vi.mock('@/lib/store', () => ({
  useCartStore: (selector: (state: { addItem: () => void }) => unknown) => selector({ addItem: vi.fn() }),
  useToastStore: (selector: (state: { showToast: () => void }) => unknown) => selector({ showToast: vi.fn() }),
}));

vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  },
}));

const product = {
  id: 'pouch-1',
  slug: 'trail-pouch',
  title: 'Trail Finds Pouch',
  description: 'A durable pouch.',
  price: 24,
  category: 'finds-pouches',
  images: ['pouch.jpg'],
  variants: [{ id: 'large', title: 'Large', price: 24, available: true }],
};

test('keeps quick add separate from the product-detail link', () => {
  render(<ProductCard product={product} />);

  expect(screen.getByRole('link', { name: 'View Trail Finds Pouch' })).not.toContainElement(
    screen.getByRole('button', { name: 'Quick add to cart' }),
  );
});
