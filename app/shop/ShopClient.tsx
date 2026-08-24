'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useMemo } from 'react';
import { products, productCategories } from '@/lib/data';
import { Product } from '@/lib/types';
import { ProductCard } from '@/components/product/ProductCard';
import { FadeInUp } from '@/components/animations/FadeIn';
import { cn } from '@/lib/utils';
import { matchesProductQuery } from '@/lib/product-search';

export function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialCategory = searchParams.get('category') || 'all';
  const searchQuery = searchParams.get('search') || '';
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high'>('featured');

  const filteredProducts = useMemo((): Product[] => {
    let result: Product[] = activeCategory === 'all'
      ? [...products]
      : products.filter((p: Product) => p.category === activeCategory);

    result = result.filter((product) => matchesProductQuery(product, searchQuery));

    if (sortBy === 'price-low') {
      result.sort((a: Product, b: Product) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a: Product, b: Product) => b.price - a.price);
    } else {
      result.sort((a: Product, b: Product) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  const clearFilters = () => {
    setActiveCategory('all');
    router.push('/shop');
  };

  return (
    <div className="min-h-screen bg-[var(--color-light)] pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <FadeInUp className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold font-display mb-3">Shop All Gear</h1>
          <p className="text-[var(--color-gray)]" aria-live="polite">
            {searchQuery.trim()
              ? `Showing ${filteredProducts.length} matching product${filteredProducts.length === 1 ? '' : 's'} for “${searchQuery.trim()}”`
              : `${filteredProducts.length} products available`}
          </p>
        </FadeInUp>

        {/* Category Filter */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          <div className="flex-1 flex flex-wrap gap-2" aria-label="Product categories">
            <button
              onClick={() => setActiveCategory('all')}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all',
                activeCategory === 'all'
                  ? 'bg-[var(--color-gold)] text-white'
                  : 'bg-white text-[var(--color-dark)] border border-[var(--color-border)] hover:border-[var(--color-gold)]'
              )}
            >
              All Products
            </button>
            {productCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all',
                  activeCategory === cat.slug
                    ? 'bg-[var(--color-gold)] text-white'
                    : 'bg-white text-[var(--color-dark)] border border-[var(--color-border)] hover:border-[var(--color-gold)]'
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <label htmlFor="product-sort" className="text-sm font-medium text-[var(--color-gray)]">
              Sort products
            </label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="px-4 py-2 rounded-full bg-white border border-[var(--color-border)] text-sm font-medium focus:outline-none focus:border-[var(--color-gold)]"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 pb-16">
            {filteredProducts.map((product: Product, i: number) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="mb-16 rounded-2xl border border-[var(--color-border)] bg-white px-6 py-14 text-center">
            <h2 className="font-display text-2xl font-bold text-[var(--color-dark)]">No gear found</h2>
            <p className="mx-auto mt-3 max-w-md text-[var(--color-gray)]">
              Try a broader search, or clear the filters to browse all TerraHound accessories.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-full bg-gradient-gold px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
