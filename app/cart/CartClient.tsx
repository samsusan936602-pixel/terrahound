'use client';

import Link from 'next/link';
import { Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { siteConfig } from '@/config/site';
import { formatPrice } from '@/lib/utils';
import { PaymentIcons } from '@/components/payment/PaymentIcons';

export function CartClient() {
  const { items, updateQuantity, removeItem } = useCartStore();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const remaining = siteConfig.freeShippingThreshold - subtotal;
  const freeShippingMet = remaining <= 0;
  const shipping = freeShippingMet ? 0 : 5.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <ShoppingBag size={64} className="text-[var(--color-gray-light)] mb-6" />
        <h1 className="text-3xl font-bold font-display mb-3">Your Cart is Empty</h1>
        <p className="text-[var(--color-gray)] mb-8 text-center max-w-md">
          Looks like you haven&apos;t added any gear yet. Let&apos;s fix that.
        </p>
        <Link
          href="/shop"
          className="px-8 py-4 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          Start Shopping <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-light)] pt-8 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold font-display mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Free shipping bar */}
            <div className="bg-white rounded-2xl p-4 card-shadow">
              {freeShippingMet ? (
                <p className="text-sm text-[var(--color-sage)] font-medium">
                  You&apos;ve unlocked free shipping!
                </p>
              ) : (
                <p className="text-sm text-[var(--color-gray)]">
                  Add {formatPrice(remaining)} more to get free shipping
                </p>
              )}
              <div className="mt-2 h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-gold transition-all duration-500"
                  style={{ width: `${Math.min((subtotal / siteConfig.freeShippingThreshold) * 100, 100)}%` }}
                />
              </div>
            </div>

            {items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="bg-white rounded-2xl p-4 card-shadow flex gap-4"
              >
                <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-[var(--color-border)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/product/${item.slug}`} className="font-medium hover:text-[var(--color-gold)] transition-colors line-clamp-2">
                    {item.title}
                  </Link>
                  <p className="text-sm text-[var(--color-gray)] mt-1">{item.variantTitle}</p>
                  <p className="text-lg font-bold text-[var(--color-gold)] mt-1">{formatPrice(item.price)}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-gold)] flex items-center justify-center transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                        className="w-8 h-8 rounded-lg border border-[var(--color-border)] hover:border-[var(--color-gold)] flex items-center justify-center transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.productId, item.variantId)}
                      className="ml-auto text-[var(--color-gray)] hover:text-[var(--color-rust)] transition-colors flex items-center gap-1 text-sm"
                    >
                      <Trash2 size={16} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 card-shadow sticky top-24">
              <h2 className="text-xl font-bold font-display mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-gray)]">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-gray)]">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
              </div>
              <div className="border-t border-[var(--color-border)] pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg text-[var(--color-gold)]">{formatPrice(total)}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="block w-full py-4 bg-gradient-gold text-white text-center rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                Proceed to Checkout
              </Link>
              <Link
                href="/shop"
                className="block w-full py-3 text-center text-sm text-[var(--color-gray)] hover:text-[var(--color-gold)] transition-colors mt-2"
              >
                Continue Shopping
              </Link>
              <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
                <p className="text-xs text-[var(--color-gray)] text-center mb-3">Secure payments via</p>
                <div className="flex justify-center">
                  <PaymentIcons />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
