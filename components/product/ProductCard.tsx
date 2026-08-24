'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Product } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { useCartStore, useToastStore } from '@/lib/store';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const showToast = useToastStore((s) => s.showToast);

  const handleQuickAdd = () => {
    const availableVariant = product.variants.find((v) => v.available) || product.variants[0];
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: availableVariant.price,
      image: product.images[0],
      variantId: availableVariant.id,
      variantTitle: availableVariant.title,
    });
    showToast(`${product.title} added to cart`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <div className="group relative overflow-hidden rounded-2xl bg-white card-shadow transition-all duration-300 hover:-translate-y-1 hover:card-shadow-hover">
        <Link
          href={`/product/${product.slug}`}
          aria-label={`View ${product.title}`}
          className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2"
        >
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-[#FBF9F5] p-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={product.images[0]}
              alt={product.title}
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
            {product.compareAtPrice && (
              <span className="absolute top-3 left-3 bg-[var(--color-rust)] text-white text-xs font-bold px-2.5 py-1 rounded-full">
                Sale
              </span>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            <h3 className="mb-2 line-clamp-2 text-sm font-medium text-[var(--color-dark)] transition-colors group-hover:text-[var(--color-gold-deep)]">
              {product.title}
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-[var(--color-gold)]">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-[var(--color-gray)] line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
          </div>
        </Link>
        <button
          type="button"
          onClick={handleQuickAdd}
          className="absolute bottom-3 right-3 z-10 rounded-full bg-[var(--color-gold)] p-2.5 text-white opacity-0 shadow-lg transition-all duration-300 hover:bg-[var(--color-gold-deep)] focus:opacity-100 group-hover:opacity-100"
          aria-label="Quick add to cart"
        >
          <ShoppingCart size={16} />
        </button>
      </div>
    </motion.div>
  );
}
