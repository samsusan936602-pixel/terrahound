import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { ProductGallery } from './ProductGallery';

test('uses thumbnails without carousel arrows for two images', () => {
  render(<ProductGallery images={['one.jpg', 'two.jpg']} alt="Finds pouch" />);

  expect(screen.queryByRole('button', { name: 'Previous image' })).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Next image' })).not.toBeInTheDocument();
  expect(screen.getAllByRole('button')).toHaveLength(3);
});
