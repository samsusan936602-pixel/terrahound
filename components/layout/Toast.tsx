'use client';

import { useToastStore } from '@/lib/store';
import { CheckCircle } from 'lucide-react';

export function Toast() {
  const { message, visible } = useToastStore();

  if (!visible) return null;

  return (
    <div className="fixed top-24 right-4 z-[200] animate-slide-down">
      <div className="bg-[var(--color-dark)] text-[var(--color-light)] rounded-xl shadow-2xl px-5 py-4 flex items-center gap-3 max-w-sm">
        <CheckCircle size={20} className="text-[var(--color-sage-light)] flex-shrink-0" />
        <p className="text-sm font-medium">{message}</p>
      </div>
    </div>
  );
}
