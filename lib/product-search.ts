import { Product } from './types';

export function matchesProductQuery(product: Product, query: string) {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  if (!normalizedQuery) return true;

  return [
    product.title,
    product.description,
    product.category,
    ...product.variants.map((variant) => variant.title),
  ]
    .join(' ')
    .toLocaleLowerCase()
    .includes(normalizedQuery);
}
