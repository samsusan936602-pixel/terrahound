'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';

export function CookieBanner() {
  const [dismissed, setDismissed] = useState(false);
  const accepted = useSyncExternalStore(
    () => () => undefined,
    () => localStorage.getItem('terrahound-cookie-accepted') === '1',
    () => false,
  );

  const handleAccept = () => {
    localStorage.setItem('terrahound-cookie-accepted', '1');
    setDismissed(true);
  };

  if (accepted || dismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[100] animate-slide-up">
      <div className="mx-auto max-w-7xl px-3 pb-3 sm:px-4 sm:pb-4">
        <div className="flex flex-col items-center gap-3 rounded-xl bg-[var(--color-dark)] p-3.5 text-[var(--color-light)] shadow-2xl sm:flex-row sm:gap-4 sm:p-4">
          <p className="flex-1 text-xs sm:text-sm">
            We use cookies to enhance your browsing experience. By continuing to use our site, you agree to our{' '}
            <Link href="/policies/cookie" className="text-[var(--color-gold)] hover:underline">
              Cookie Policy
            </Link>
            .
          </p>
          <button
            onClick={handleAccept}
            className="whitespace-nowrap rounded-full bg-[var(--color-gold)] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--color-gold-deep)]"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
