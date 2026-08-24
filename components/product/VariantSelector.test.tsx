import { render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import { VariantSelector } from './VariantSelector';

test('labels unavailable options as out of stock', () => {
  render(
    <VariantSelector
      variants={[{ id: 'standard', title: 'Standard', price: 18, available: false }]}
      onSelect={vi.fn()}
    />,
  );

  expect(screen.getByRole('button', { name: 'Standard — Out of stock' })).toBeDisabled();
});
