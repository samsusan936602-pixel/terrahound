'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCartStore } from '@/lib/store';
import { siteConfig } from '@/config/site';
import { formatPrice } from '@/lib/utils';

export function CartDrawer() {
  const { isOpen, closeCart, items, updateQuantity, removeItem } = useCartStore();
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const remaining = siteConfig.freeShippingThreshold - subtotal;
  const freeShippingMet = remaining <= 0;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="relative w-full max-w-lg mt-16 mx-4 bg-[var(--color-light)] rounded-2xl shadow-2xl max-h-[80vh] flex flex-col animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)]">
          <h2 className="text-lg font-bold font-display flex items-center gap-2">
            <ShoppingBag size={20} className="text-[var(--color-gold)]" />
            Your Cart ({items.length})
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="p-1.5 hover:bg-[var(--color-border)] rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free shipping bar */}
        {items.length > 0 && (
          <div className="px-5 py-3 bg-[var(--color-light)] border-b border-[var(--color-border)]">
            {freeShippingMet ? (
              <p className="text-sm text-[var(--color-sage)] font-medium">
                You've unlocked free shipping!
              </p>
            ) : (
              <p className="text-sm text-[var(--color-gray)]">
                Add {formatPrice(remaining)} more for free shipping
              </p>
            )}
            <div className="mt-2 h-2 bg-[var(--color-border)] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-gold transition-all duration-500"
                style={{ width: `${Math.min((subtotal / siteConfig.freeShippingThreshold) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag size={48} className="mx-auto text-[var(--color-gray-light)] mb-4" />
              <p className="text-[var(--color-gray)] mb-4">Your cart is empty</p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="inline-block px-6 py-3 bg-[var(--color-gold)] text-white rounded-full font-medium hover:bg-[var(--color-gold-deep)] transition-colors"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="flex gap-3 p-3 bg-white rounded-xl border border-[var(--color-border)]"
                >
                  <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-[var(--color-border)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium truncate">{item.title}</h3>
                    <p className="text-xs text-[var(--color-gray)]">{item.variantTitle}</p>
                    <p className="text-sm font-semibold text-[var(--color-gold)] mt-1">
                      {formatPrice(item.price)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                        className="p-1 hover:bg-[var(--color-border)] rounded transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                        className="p-1 hover:bg-[var(--color-border)] rounded transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        onClick={() => removeItem(item.productId, item.variantId)}
                        className="ml-auto p-1 text-[var(--color-gray)] hover:text-[var(--color-rust)] transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-[var(--color-border)]">
            <div className="flex justify-between mb-4">
              <span className="text-[var(--color-gray)]">Subtotal</span>
              <span className="text-lg font-bold">{formatPrice(subtotal)}</span>
            </div>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full py-3.5 bg-gradient-gold text-white text-center rounded-full font-semibold hover:opacity-90 transition-opacity"
            >
              Checkout
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="block w-full py-3 text-center text-sm text-[var(--color-gray)] hover:text-[var(--color-gold)] transition-colors mt-2"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
