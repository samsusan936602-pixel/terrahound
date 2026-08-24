import { Suspense } from 'react';
import { ShopClient } from './ShopClient';

export const metadata = {
  title: 'Shop All Gear — TerraHound',
  description: 'Browse our full catalog of metal detecting accessories. Finds pouches, digging tools, detector bags, and more.',
};

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[var(--color-light)]" />}>
      <ShopClient />
    </Suspense>
  );
}
