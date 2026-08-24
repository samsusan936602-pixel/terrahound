'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { FormEvent, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Truck,
  RotateCcw,
  Shield,
  Lock,
  Package,
  Wrench,
  Briefcase,
  Crosshair,
  Sparkles,
  Backpack,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { getFeaturedProducts } from '@/lib/data';
import { productCategories } from '@/config/site';
import { ProductCard } from '@/components/product/ProductCard';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/animations/FadeIn';
import { siteConfig } from '@/config/site';

const iconMap: Record<string, typeof Package> = {
  Package,
  Wrench,
  Briefcase,
  Crosshair,
  Sparkles,
  Backpack,
};

const trustItems = [
  { icon: Truck, title: 'Free Shipping', desc: 'On orders over $50' },
  { icon: RotateCcw, title: '7-Day Returns', desc: 'Hassle-free returns' },
  { icon: Shield, title: '1-Year Warranty', desc: 'On electronic items' },
  { icon: Lock, title: 'Secure Checkout', desc: 'Encrypted & protected' },
];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterHref, setNewsletterHref] = useState('');
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const featuredProducts = getFeaturedProducts(12);

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = newsletterEmail.trim();
    if (!email) return;

    const mailtoParams = new URLSearchParams({
      subject: 'TerraHound newsletter subscription',
      body: `Please add ${email} to the TerraHound newsletter.`,
    });
    setNewsletterHref(`mailto:${siteConfig.email}?${mailtoParams.toString()}`);
  };

  return (
    <>
      {/* 1. Hero Section */}
      <section ref={heroRef} className="relative h-[90vh] min-h-[600px] overflow-hidden bg-[var(--color-dark)]">
        <motion.div style={{ scale: heroScale }} className="absolute inset-0">
          <Image
            src="/images/home/field-kit-hero.png"
            alt="Organized metal-detecting field accessory kit"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[72%_center] opacity-80 md:object-[68%_center]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A1611]/90 via-[#1A1611]/65 to-[#1A1611]/20" />
          <div className="absolute inset-0 hero-overlay" />
        </motion.div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[var(--color-gold)] text-sm md:text-base font-medium uppercase tracking-[0.3em] mb-4"
          >
            TerraHound
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-display text-white max-w-4xl leading-[1.05]"
          >
            Gear for
            <br />
            <span className="text-gradient-gold">Treasure Hunters</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mt-6 mb-8"
          >
            Premium pouches, holsters, bags, and field accessories built for detectorists who never leave a signal unchecked.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/shop"
              className="px-8 py-4 bg-gradient-gold text-white rounded-full font-semibold text-lg hover:opacity-90 transition-opacity animate-pulse-gold"
            >
              Shop Now
            </Link>
            <Link
              href="/about"
              className="px-8 py-4 border-2 border-white/30 text-white rounded-full font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              Explore Gear
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-white/50 rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* 2. Trust Bar */}
      <section className="bg-[var(--color-dark)] py-8 border-t border-[var(--color-border-dark)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustItems.map((item, i) => (
              <StaggerItem key={i} className="flex items-center gap-3 justify-center md:justify-start">
                <item.icon className="text-[var(--color-gold)] flex-shrink-0" size={28} />
                <div>
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <p className="text-xs text-[var(--color-gray-light)]">{item.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 3. Category Tiles */}
      <section className="section-spacing bg-[var(--color-light)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center mb-12">
            <p className="text-[var(--color-gold)] font-medium uppercase tracking-widest text-sm mb-3">Shop by Category</p>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">Find Your Gear</h2>
            <p className="text-[var(--color-gray)] max-w-2xl mx-auto">
              Everything you need for a successful hunt, organized by purpose.
            </p>
          </FadeInUp>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productCategories.map((cat) => {
              const Icon = iconMap[cat.icon] || Package;
              return (
                <StaggerItem key={cat.slug}>
                  <Link
                    href={`/shop?category=${cat.slug}`}
                    className="group block relative bg-white rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="p-6">
                      <div className="w-14 h-14 rounded-xl bg-[var(--color-light)] flex items-center justify-center mb-4 group-hover:bg-[var(--color-gold)] transition-colors">
                        <Icon className="text-[var(--color-gold)] group-hover:text-white transition-colors" size={28} />
                      </div>
                      <h3 className="text-xl font-bold font-display mb-2 group-hover:text-[var(--color-gold-deep)] transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-sm text-[var(--color-gray)] line-clamp-2">{cat.description}</p>
                      <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[var(--color-gold)]">
                        Shop Now <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* 4. Featured Products */}
      <section className="section-spacing bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-[var(--color-gold)] font-medium uppercase tracking-widest text-sm mb-3">Featured Gear</p>
              <h2 className="text-4xl md:text-5xl font-bold font-display">Top Picks for the Field</h2>
            </div>
            <Link
              href="/shop"
              className="text-[var(--color-gold)] font-medium hover:text-[var(--color-gold-deep)] transition-colors flex items-center gap-2"
            >
              View All Products <ArrowRight size={18} />
            </Link>
          </FadeInUp>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. Content Guide */}
      <section className="section-spacing bg-[var(--color-dark)] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center mb-12">
            <p className="text-[var(--color-gold)] font-medium uppercase tracking-widest text-sm mb-3">The Field Guide</p>
            <h2 className="text-4xl md:text-5xl font-bold font-display">Tips & Tales from the Hunt</h2>
          </FadeInUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Essential Gear for Beginners', excerpt: 'Starting your treasure hunting journey? Here are the must-have accessories every detectorist needs before stepping into the field.', tag: 'Beginner Guide' },
              { title: 'How to Choose the Right Finds Pouch', excerpt: 'From waist belt styles to backpack-mounted options, find the pouch that matches your hunting style and terrain.', tag: 'Buying Guide' },
              { title: 'Maintaining Your Detecting Gear', excerpt: 'Salt, sand, and soil take a toll. Learn how to clean, store, and protect your equipment for seasons of use.', tag: 'Maintenance' },
            ].map((article, i) => (
              <FadeInUp key={i} delay={i * 0.15}>
                <article className="rounded-2xl border border-[var(--color-border-dark)] bg-[var(--color-dark-soft)] p-6">
                  <span className="inline-block text-xs font-medium text-[var(--color-gold)] bg-[var(--color-gold)]/10 px-3 py-1 rounded-full mb-4">
                    {article.tag}
                  </span>
                  <h3 className="mb-3 font-display text-xl font-bold">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[var(--color-gray-light)] leading-relaxed">{article.excerpt}</p>
                  <p className="mt-4 text-sm font-medium text-[var(--color-gold)]">Field notes from TerraHound</p>
                </article>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Brand Proof */}
      <section className="section-spacing bg-[var(--color-light)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInUp className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Compass className="text-[var(--color-gold)]" size={32} />
              <h2 className="text-4xl md:text-5xl font-bold font-display">Trusted by Detectorists Nationwide</h2>
            </div>
            <p className="text-[var(--color-gray)] max-w-2xl mx-auto">
              From weekend hobbyists to seasoned prospectors, thousands of treasure hunters rely on TerraHound gear.
            </p>
          </FadeInUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { quote: 'The finds pouch I bought from TerraHound has held up through two seasons of saltwater beach hunting. Still going strong.', author: 'Marcus T.', role: 'Beach Hunter, Florida' },
              { quote: 'Finally a carry bag that actually fits my detector with the coil attached. Quality construction and fast shipping.', author: 'Diane R.', role: 'Relic Hunter, Virginia' },
              { quote: 'The pinpointer holster is a game changer. No more fumbling around in my pocket mid-dig. Worth every penny.', author: 'Kevin L.', role: 'Coin Shooter, Texas' },
            ].map((testimonial, i) => (
              <StaggerItem key={i}>
                <div className="bg-white rounded-2xl p-6 card-shadow">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-5 h-5 text-[var(--color-gold)]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[var(--color-dark)] leading-relaxed mb-4 italic">&ldquo;{testimonial.quote}&rdquo;</p>
                  <div>
                    <p className="font-semibold text-[var(--color-dark)]">{testimonial.author}</p>
                    <p className="text-sm text-[var(--color-gray)]">{testimonial.role}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. Brand Story */}
      <section className="section-spacing bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeInUp>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                <Image
                  src="/images/home/field-kit-story.png"
                  alt="Durable field accessories ready at a woodland trailhead"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </FadeInUp>
            <FadeInUp delay={0.2}>
              <p className="text-[var(--color-gold)] font-medium uppercase tracking-widest text-sm mb-3">Our Story</p>
              <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
                Built by Hunters, for Hunters
              </h2>
              <div className="space-y-4 text-[var(--color-gray)] leading-relaxed">
                <p>
                  TerraHound was born from countless hours spent in the field — digging through red clay,
                  sifting beach sand, and pushing through brush in search of that next great find. We knew
                  the gear available could be better. Lighter, tougher, smarter.
                </p>
                <p>
                  Every product we carry has been tested in real hunting conditions. From the stitching on
                  our finds pouches to the reinforcement on our tool holsters, nothing makes it into our
                  catalog unless it can handle a full season of abuse.
                </p>
                <p>
                  We are detectorists first, retailers second. That means we only stock gear we would
                  carry ourselves — no filler, no fluff, just reliable equipment that gets the job done.
                </p>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-6 text-[var(--color-gold)] font-medium hover:text-[var(--color-gold-deep)] transition-colors"
              >
                Learn More About Us <ArrowRight size={18} />
              </Link>
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* 8. Newsletter Subscribe */}
      <section className="section-spacing bg-[var(--color-dark)] text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
          <FadeInUp>
            <p className="text-[var(--color-gold)] font-medium uppercase tracking-widest text-sm mb-3">Join the Hunt</p>
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-4">
              Get Field-Tested Tips & Exclusive Deals
            </h2>
            <p className="text-[var(--color-gray-light)] mb-8 max-w-xl mx-auto">
              Subscribe to our newsletter for new product alerts, hunting tips, and subscriber-only discounts.
            </p>
            <form className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row" onSubmit={handleNewsletterSubmit}>
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Enter your email"
                required
                value={newsletterEmail}
                onChange={(event) => setNewsletterEmail(event.target.value)}
                className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-[var(--color-gold)] focus:bg-white/15 transition-all"
              />
              <button
                type="submit"
                className="px-8 py-3.5 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
            {newsletterHref ? (
              <p role="status" className="mx-auto mt-4 max-w-md text-sm text-[var(--color-gray-light)]">
                Your email app is ready.{' '}
                <a href={newsletterHref} className="font-medium text-[var(--color-gold)] hover:underline">
                  Open email app
                </a>{' '}
                to send your subscription request.
              </p>
            ) : (
              <p className="mx-auto mt-4 max-w-md text-xs text-[var(--color-gray)]">
                Subscribing opens your email app with a pre-addressed request to our support team.
              </p>
            )}
          </FadeInUp>
        </div>
      </section>
    </>
  );
}
