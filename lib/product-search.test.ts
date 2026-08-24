import { expect, test } from 'vitest';
import { Product } from './types';
import { matchesProductQuery } from './product-search';

const pouch: Product = {
  id: 'pouch-1',
  slug: 'trail-pouch',
  title: 'Trail Finds Pouch',
  description: 'A waterproof pouch for long days in the field.',
  price: 24,
  category: 'finds-pouches',
  images: ['pouch.jpg'],
  variants: [
    { id: 'large', title: 'Large', price: 24, available: true },
  ],
};

test('matches title, description, category, and variants case-insensitively', () => {
  expect(matchesProductQuery(pouch, 'pouch')).toBe(true);
  expect(matchesProductQuery(pouch, 'WATERPROOF')).toBe(true);
  expect(matchesProductQuery(pouch, 'finds-pouches')).toBe(true);
  expect(matchesProductQuery(pouch, 'large')).toBe(true);
});

test('keeps every product when the query is blank', () => {
  expect(matchesProductQuery(pouch, '   ')).toBe(true);
});
