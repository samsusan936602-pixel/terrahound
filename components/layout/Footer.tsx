import Link from 'next/link';
import { siteConfig, productCategories, policyLinks } from '@/config/site';
import { PaymentIcons } from '@/components/payment/PaymentIcons';

export function Footer() {
  return (
    <footer className="bg-[var(--color-dark)] text-[var(--color-light)] border-t border-[var(--color-border-dark)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold font-display text-[var(--color-gold)] mb-3">
              {siteConfig.name}
            </h3>
            <p className="text-sm text-[var(--color-gray-light)] leading-relaxed mb-4">
              {siteConfig.tagline}. Premium gear and accessories for metal detecting enthusiasts.
            </p>
            <PaymentIcons />
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-gold)] mb-4">
              Shop
            </h4>
            <ul className="space-y-2">
              {productCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/shop?category=${cat.slug}`}
                    className="text-sm text-[var(--color-gray-light)] hover:text-[var(--color-gold)] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-gold)] mb-4">
              Policies
            </h4>
            <ul className="space-y-2">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-gray-light)] hover:text-[var(--color-gold)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-gold)] mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-[var(--color-gray-light)] hover:text-[var(--color-gold)] transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-[var(--color-gray-light)] hover:text-[var(--color-gold)] transition-colors">Contact</Link></li>
              <li><Link href="/faq" className="text-sm text-[var(--color-gray-light)] hover:text-[var(--color-gold)] transition-colors">FAQ</Link></li>
              <li><a href="mailto:support@terrahound.com?subject=Do Not Sell My Personal Information" className="text-sm text-[var(--color-gray-light)] hover:text-[var(--color-gold)] transition-colors">Do Not Sell My Info</a></li>
              <li><Link href="/policies/prop65" className="text-sm text-[var(--color-gray-light)] hover:text-[var(--color-gold)] transition-colors">Prop 65 Warning</Link></li>
              <li><Link href="/policies/accessibility" className="text-sm text-[var(--color-gray-light)] hover:text-[var(--color-gold)] transition-colors">Accessibility</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--color-border-dark)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[var(--color-gray)]">
              &copy; {new Date().getFullYear()} {siteConfig.company}. All rights reserved.
            </p>
            <p className="text-xs text-[var(--color-gray)]">
              {siteConfig.address}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
