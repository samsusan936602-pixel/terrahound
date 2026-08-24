import { fireEvent, render, screen, within } from '@testing-library/react';
import { expect, test, vi } from 'vitest';

const { mockPush } = vi.hoisted(() => ({ mockPush: vi.fn() }));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

vi.mock('@/lib/store', () => ({
  useCartStore: (selector: (state: { items: never[]; openCart: () => void }) => unknown) =>
    selector({ items: [], openCart: vi.fn() }),
}));

import { Header } from './Header';

test('opens a labelled search dialog and routes a submitted query to Shop', () => {
  render(<Header />);

  fireEvent.click(screen.getByRole('button', { name: 'Search products' }));
  const dialog = screen.getByRole('dialog', { name: 'Search gear' });
  fireEvent.change(within(dialog).getByLabelText('Search products'), { target: { value: 'pouch' } });
  fireEvent.click(within(dialog).getByRole('button', { name: 'Search gear' }));

  expect(mockPush).toHaveBeenCalledWith('/shop?search=pouch');
});

test('closes the search dialog when Escape is pressed', () => {
  render(<Header />);

  fireEvent.click(screen.getByRole('button', { name: 'Search products' }));
  fireEvent.keyDown(window, { key: 'Escape' });

  expect(screen.queryByRole('dialog', { name: 'Search gear' })).not.toBeInTheDocument();
});
