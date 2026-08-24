'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { ShoppingCart, Menu, X, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/lib/store';
import { siteConfig, navLinks, productCategories } from '@/config/site';
import { cn } from '@/lib/utils';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const totalItems = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const openCart = useCartStore((s) => s.openCart);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSearchOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();
    router.push(query ? `/shop?search=${encodeURIComponent(query)}` : '/shop');
    setSearchOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300',
          scrolled
            ? 'glass-effect shadow-lg border-b border-[var(--color-border-dark)]'
            : 'bg-[var(--color-dark)] border-b border-transparent'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-xl md:text-2xl font-bold font-display text-[var(--color-gold)] tracking-tight group-hover:text-[var(--color-gold-light)] transition-colors">
                {siteConfig.name}
              </span>
              <span className="hidden sm:inline text-xs text-[var(--color-gray-light)] font-body">
                {siteConfig.tagline}
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[var(--color-light)]/80 hover:text-[var(--color-gold)] transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[var(--color-gold)] transition-all group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3 md:gap-4">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search products"
                className="text-[var(--color-light)]/80 hover:text-[var(--color-gold)] transition-colors hidden sm:block"
              >
                <Search size={20} />
              </button>
              <button
                onClick={openCart}
                aria-label="Cart"
                className="relative text-[var(--color-light)]/80 hover:text-[var(--color-gold)] transition-colors"
              >
                <ShoppingCart size={22} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[var(--color-rust)] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-scale-in">
                    {totalItems}
                  </span>
                )}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Menu"
                className="md:hidden text-[var(--color-light)]"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[var(--color-dark)] border-t border-[var(--color-border-dark)] animate-slide-down">
            <nav className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-[var(--color-light)]/80 hover:text-[var(--color-gold)] font-medium py-2"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-[var(--color-border-dark)]">
                <p className="text-xs text-[var(--color-gray)] uppercase tracking-wider mb-2">Categories</p>
                {productCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/shop?category=${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="block text-sm text-[var(--color-light)]/60 hover:text-[var(--color-gold)] py-1.5"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
        )}
      </header>

      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-black/60 px-4 pt-24 sm:pt-32"
          onMouseDown={() => setSearchOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="search-dialog-title"
            className="w-full max-w-xl rounded-2xl bg-[var(--color-light)] p-5 shadow-2xl"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 id="search-dialog-title" className="font-display text-2xl font-bold text-[var(--color-dark)]">
                Search gear
              </h2>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-full p-2 text-[var(--color-gray)] transition-colors hover:bg-white hover:text-[var(--color-dark)]"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="site-search" className="sr-only">Search products</label>
              <input
                ref={searchInputRef}
                id="site-search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Pouches, holsters, bags..."
                className="min-w-0 flex-1 rounded-full border border-[var(--color-border)] bg-white px-5 py-3 text-[var(--color-dark)] outline-none transition-colors placeholder:text-[var(--color-gray)] focus:border-[var(--color-gold)]"
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-gold px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
              >
                Search gear
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
