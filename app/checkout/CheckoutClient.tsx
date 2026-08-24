'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ChevronRight, Lock, CreditCard } from 'lucide-react';
import { useCartStore, useToastStore } from '@/lib/store';
import { siteConfig } from '@/config/site';
import { formatPrice } from '@/lib/utils';
import { PaymentIcons } from '@/components/payment/PaymentIcons';
import Link from 'next/link';

interface FormData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  apartment: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  cardNumber: string;
  cardName: string;
  cardExpiry: string;
  cardCvc: string;
}

const initialState: FormData = {
  email: '',
  firstName: '',
  lastName: '',
  address: '',
  apartment: '',
  city: '',
  state: '',
  zip: '',
  phone: '',
  cardNumber: '',
  cardName: '',
  cardExpiry: '',
  cardCvc: '',
};

export function CheckoutClient() {
  const router = useRouter();
  const { items, clearCart } = useCartStore();
  const showToast = useToastStore((s) => s.showToast);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialState);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal >= siteConfig.freeShippingThreshold ? 0 : 5.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const updateField = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.email || !form.firstName || !form.lastName || !form.phone) {
      showToast('Please fill in all required fields');
      return;
    }
    setStep(2);
  };

  const handleStep2 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.address || !form.city || !form.state || !form.zip) {
      showToast('Please fill in all shipping address fields');
      return;
    }
    setStep(3);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.cardNumber || !form.cardName || !form.cardExpiry || !form.cardCvc) {
      showToast('Please fill in all payment fields');
      return;
    }
    // POST /api/checkout — backend endpoint placeholder
    const orderId = `TH-${Date.now().toString(36).toUpperCase()}`;
    sessionStorage.setItem('lastOrderId', orderId);
    sessionStorage.setItem('lastOrderTotal', total.toFixed(2));
    clearCart();
    router.push('/checkout/confirmation');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-3xl font-bold font-display mb-4">Your Cart is Empty</h1>
        <p className="text-[var(--color-gray)] mb-8">Add items to your cart before checking out.</p>
        <Link href="/shop" className="px-8 py-4 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity">
          Browse Products
        </Link>
      </div>
    );
  }

  const steps = ['Contact', 'Shipping', 'Review & Pay'];

  return (
    <div className="min-h-screen bg-[var(--color-light)] pt-8 pb-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold font-display mb-8">Checkout</h1>

        {/* Steps indicator */}
        <div className="flex items-center gap-2 mb-8">
          {steps.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                  step > i + 1
                    ? 'bg-[var(--color-sage)] text-white'
                    : step === i + 1
                    ? 'bg-[var(--color-gold)] text-white'
                    : 'bg-[var(--color-border)] text-[var(--color-gray)]'
                }`}
              >
                {step > i + 1 ? <Check size={16} /> : i + 1}
              </div>
              <span className={`text-sm font-medium ${step >= i + 1 ? 'text-[var(--color-dark)]' : 'text-[var(--color-gray)]'}`}>
                {label}
              </span>
              {i < steps.length - 1 && <ChevronRight size={16} className="text-[var(--color-gray-light)] mx-1" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form area */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {/* Step 1: Contact */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <form onSubmit={handleStep1} className="bg-white rounded-2xl p-6 card-shadow space-y-4">
                    <h2 className="text-xl font-bold font-display mb-4">Contact Information</h2>
                    <div>
                      <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Email *</label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">First Name *</label>
                        <input
                          type="text"
                          value={form.firstName}
                          onChange={(e) => updateField('firstName', e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Last Name *</label>
                        <input
                          type="text"
                          value={form.lastName}
                          onChange={(e) => updateField('lastName', e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Phone *</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                      />
                    </div>
                    <button type="submit" className="w-full py-3.5 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity">
                      Continue to Shipping
                    </button>
                  </form>
                </motion.div>
              )}

              {/* Step 2: Shipping */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <form onSubmit={handleStep2} className="bg-white rounded-2xl p-6 card-shadow space-y-4">
                    <h2 className="text-xl font-bold font-display mb-4">Shipping Address</h2>
                    <div>
                      <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Address *</label>
                      <input
                        type="text"
                        value={form.address}
                        onChange={(e) => updateField('address', e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                        placeholder="123 Main St"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Apartment, suite, etc.</label>
                      <input
                        type="text"
                        value={form.apartment}
                        onChange={(e) => updateField('apartment', e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">City *</label>
                        <input
                          type="text"
                          value={form.city}
                          onChange={(e) => updateField('city', e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">State *</label>
                        <input
                          type="text"
                          value={form.state}
                          onChange={(e) => updateField('state', e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">ZIP Code *</label>
                      <input
                        type="text"
                        value={form.zip}
                        onChange={(e) => updateField('zip', e.target.value)}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-6 py-3.5 border border-[var(--color-border)] rounded-full font-medium hover:border-[var(--color-gold)] transition-colors"
                      >
                        Back
                      </button>
                      <button type="submit" className="flex-1 py-3.5 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity">
                        Continue to Review
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}

              {/* Step 3: Review & Pay */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <form onSubmit={handlePlaceOrder} className="bg-white rounded-2xl p-6 card-shadow space-y-4">
                    <h2 className="text-xl font-bold font-display mb-4">Review & Payment</h2>

                    {/* Order items */}
                    <div className="space-y-3 mb-6">
                      {items.map((item) => (
                        <div key={`${item.productId}-${item.variantId}`} className="flex gap-3 items-center">
                          <div className="w-16 h-16 rounded-lg overflow-hidden bg-[var(--color-border)] flex-shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{item.title}</p>
                            <p className="text-xs text-[var(--color-gray)]">{item.variantTitle} × {item.quantity}</p>
                          </div>
                          <span className="text-sm font-semibold">{formatPrice(item.price * item.quantity)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Payment */}
                    <div className="border-t border-[var(--color-border)] pt-4 space-y-4">
                      <div className="flex items-center gap-2 text-sm text-[var(--color-gray)]">
                        <Lock size={16} className="text-[var(--color-sage)]" />
                        Secure payment encrypted with SSL
                      </div>
                      <div>
                        <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Card Number *</label>
                        <input
                          type="text"
                          value={form.cardNumber}
                          onChange={(e) => updateField('cardNumber', e.target.value)}
                          required
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Name on Card *</label>
                        <input
                          type="text"
                          value={form.cardName}
                          onChange={(e) => updateField('cardName', e.target.value)}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Expiry *</label>
                          <input
                            type="text"
                            value={form.cardExpiry}
                            onChange={(e) => updateField('cardExpiry', e.target.value)}
                            required
                            placeholder="MM/YY"
                            className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                          />
                        </div>
                        <div>
                          <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">CVC *</label>
                          <input
                            type="text"
                            value={form.cardCvc}
                            onChange={(e) => updateField('cardCvc', e.target.value)}
                            required
                            placeholder="123"
                            className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-6 py-3.5 border border-[var(--color-border)] rounded-full font-medium hover:border-[var(--color-gold)] transition-colors"
                      >
                        Back
                      </button>
                      <button type="submit" className="flex-1 py-3.5 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
                        <CreditCard size={18} /> Place Order
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 card-shadow sticky top-24">
              <h2 className="text-xl font-bold font-display mb-4">Order Summary</h2>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-gray)]">Subtotal ({items.length} items)</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-gray)]">Shipping</span>
                  <span className="font-medium">{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[var(--color-gray)]">Estimated Tax</span>
                  <span className="font-medium">{formatPrice(tax)}</span>
                </div>
              </div>
              <div className="border-t border-[var(--color-border)] pt-4 mb-6">
                <div className="flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-bold text-lg text-[var(--color-gold)]">{formatPrice(total)}</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 text-xs text-[var(--color-gray)] mb-3">
                <Lock size={14} className="text-[var(--color-sage)]" /> Secure Checkout
              </div>
              <div className="flex justify-center">
                <PaymentIcons />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
