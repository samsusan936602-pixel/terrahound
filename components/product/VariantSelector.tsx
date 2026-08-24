'use client';

import { useState } from 'react';
import { Variant } from '@/lib/types';
import { cn } from '@/lib/utils';

interface VariantSelectorProps {
  variants: Variant[];
  onSelect: (variant: Variant) => void;
}

export function VariantSelector({ variants, onSelect }: VariantSelectorProps) {
  const firstAvailable = variants.find((v) => v.available) || variants[0];
  const [selectedId, setSelectedId] = useState(firstAvailable.id);

  const handleSelect = (variant: Variant) => {
    if (!variant.available) return;
    setSelectedId(variant.id);
    onSelect(variant);
  };

  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-[var(--color-gray)]">
        Variant: <span className="text-[var(--color-dark)]">{variants.find((v) => v.id === selectedId)?.title || firstAvailable.title}</span>
      </p>
      <div className="flex flex-wrap gap-2">
        {variants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => handleSelect(variant)}
            disabled={!variant.available}
            aria-label={`${variant.title}${variant.available ? '' : ' — Out of stock'}`}
            className={cn(
              'px-4 py-2.5 rounded-lg border-2 text-sm font-medium transition-all',
              !variant.available
                ? 'border-[var(--color-border)] text-[var(--color-gray-light)] cursor-not-allowed opacity-70'
                : selectedId === variant.id
                ? 'border-[var(--color-gold)] bg-[var(--color-gold)] text-white'
                : 'border-[var(--color-border)] hover:border-[var(--color-gold)] text-[var(--color-dark)]'
            )}
          >
            {variant.title}{!variant.available && <span className="ml-1.5 text-xs">Out of stock</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
