'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/lib/utils';

export default function ConfirmationPage() {
  const [orderId, setOrderId] = useState('');
  const [orderTotal, setOrderTotal] = useState('0');

  useEffect(() => {
    setOrderId(sessionStorage.getItem('lastOrderId') || 'TH-UNKNOWN');
    setOrderTotal(sessionStorage.getItem('lastOrderTotal') || '0.00');
  }, []);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', duration: 0.6 }}
          className="mx-auto w-20 h-20 rounded-full bg-[var(--color-sage)] flex items-center justify-center mb-6"
        >
          <CheckCircle size={48} className="text-white" />
        </motion.div>

        <h1 className="text-4xl font-bold font-display mb-3">Order Confirmed!</h1>
        <p className="text-[var(--color-gray)] mb-2">Thank you for your purchase.</p>
        <p className="text-[var(--color-gray)] mb-8">
          Your order <span className="font-bold text-[var(--color-gold)]">{orderId}</span> has been placed successfully.
        </p>

        <div className="bg-white rounded-2xl p-6 card-shadow mb-8 text-left">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Package className="text-[var(--color-gold)]" size={20} />
              <span className="font-medium">Order Total</span>
            </div>
            <span className="text-xl font-bold text-[var(--color-gold)]">{formatPrice(parseFloat(orderTotal))}</span>
          </div>
          <p className="text-sm text-[var(--color-gray)]">
            A confirmation email has been sent to your registered email address. You will receive
            tracking information once your order ships.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/shop"
            className="px-8 py-4 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            Continue Shopping <ArrowRight size={18} />
          </Link>
          <Link
            href="/"
            className="px-8 py-4 border border-[var(--color-border)] rounded-full font-medium hover:border-[var(--color-gold)] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
