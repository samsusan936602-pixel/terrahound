import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';

const { mockPush, mockUseSearchParams } = vi.hoisted(() => ({
  mockPush: vi.fn(),
  mockUseSearchParams: vi.fn(),
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
  useSearchParams: mockUseSearchParams,
}));

vi.mock('@/components/animations/FadeIn', () => ({
  FadeInUp: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

vi.mock('@/components/product/ProductCard', () => ({
  ProductCard: ({ product }: { product: { title: string } }) => <div>{product.title}</div>,
}));

import { ShopClient } from './ShopClient';

test('shows an empty state with a reset action when a search has no matches', () => {
  mockUseSearchParams.mockReturnValue(new URLSearchParams('search=not-a-product'));

  render(<ShopClient />);

  expect(screen.getByText('No gear found')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Clear filters' })).toBeInTheDocument();
});
