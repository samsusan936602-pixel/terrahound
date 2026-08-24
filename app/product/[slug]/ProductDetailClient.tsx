'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Product, Variant } from '@/lib/types';
import { ProductGallery } from '@/components/product/ProductGallery';
import { VariantSelector } from '@/components/product/VariantSelector';
import { ProductCard } from '@/components/product/ProductCard';
import { useCartStore, useToastStore } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { ShoppingCart, Truck, RotateCcw, Shield, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const [selectedVariant, setSelectedVariant] = useState<Variant>(
    product.variants.find((v) => v.available) || product.variants[0]
  );
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore((s) => s.addItem);
  const showToast = useToastStore((s) => s.showToast);

  const handleAddToCart = () => {
    if (!selectedVariant.available) {
      showToast('This variant is currently unavailable');
      return;
    }
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.title,
      price: selectedVariant.price,
      image: product.images[0],
      variantId: selectedVariant.id,
      variantTitle: selectedVariant.title,
    }, quantity);
    showToast(`${product.title} added to cart`);
  };

  return (
    <div className="min-h-screen bg-[var(--color-light)] pt-8">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-6">
        <nav className="flex items-center gap-2 text-sm text-[var(--color-gray)]">
          <Link href="/" className="hover:text-[var(--color-gold)]">Home</Link>
          <ChevronRight size={14} />
          <Link href="/shop" className="hover:text-[var(--color-gold)]">Shop</Link>
          <ChevronRight size={14} />
          <Link href={`/shop?category=${product.category}`} className="hover:text-[var(--color-gold)] capitalize">
            {product.category.replace(/-/g, ' ')}
          </Link>
          <ChevronRight size={14} />
          <span className="text-[var(--color-dark)] truncate max-w-[200px]">{product.title}</span>
        </nav>
      </div>

      {/* Product Detail */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ProductGallery images={product.images} alt={product.title} />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col"
          >
            <h1 className="text-3xl md:text-4xl font-bold font-display mb-4">{product.title}</h1>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl font-bold text-[var(--color-gold)]">
                {formatPrice(selectedVariant.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-xl text-[var(--color-gray)] line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>

            <div className="prose prose-sm max-w-none mb-6">
              <p className="text-[var(--color-gray)] leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            {/* Variant Selector */}
            <div className="mb-6">
              <VariantSelector variants={product.variants} onSelect={setSelectedVariant} />
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <p className="text-sm font-medium text-[var(--color-gray)] mb-2">Quantity</p>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-gold)] transition-colors text-lg"
                >
                  -
                </button>
                <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-gold)] transition-colors text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!selectedVariant.available}
              className="w-full py-4 bg-gradient-gold text-white rounded-full font-semibold text-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mb-6"
            >
              <ShoppingCart size={20} />
              {selectedVariant.available ? 'Add to Cart' : 'Out of Stock'}
            </button>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-[var(--color-border)]">
              <div className="flex flex-col items-center text-center gap-1">
                <Truck className="text-[var(--color-gold)]" size={24} />
                <p className="text-sm font-medium leading-tight text-[var(--color-gray)]">Free Shipping<br />over $50</p>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <RotateCcw className="text-[var(--color-gold)]" size={24} />
                <p className="text-sm font-medium leading-tight text-[var(--color-gray)]">7-Day<br />Returns</p>
              </div>
              <div className="flex flex-col items-center text-center gap-1">
                <Shield className="text-[var(--color-gold)]" size={24} />
                <p className="text-sm font-medium leading-tight text-[var(--color-gray)]">1-Year<br />Warranty</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl md:text-3xl font-bold font-display mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
