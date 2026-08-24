import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about TerraHound — gear for treasure hunters, founded by detectorists for detectorists.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">About TerraHound</h1>
        <div className="space-y-8 text-[var(--color-dark)]">
          <section>
            <p className="text-xl text-[var(--color-gray)] leading-relaxed font-light">
              Gear for Treasure Hunters.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Our Story</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              TerraHound was founded by detectorists, for detectorists. What started as a frustration with the lack of quality gear on the market turned into a mission: to build and curate metal detecting accessories that actually hold up in the field.
            </p>
            <p className="text-[var(--color-gray)] leading-relaxed mt-4">
              We spent countless hours in the field — digging through red clay, sifting beach sand, and pushing through brush in search of that next great find. We knew the gear available could be better. Lighter, tougher, smarter. So we set out to make it ourselves.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Our Mission</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Every product we carry has been tested in real hunting conditions. From the stitching on our finds pouches to the reinforcement on our tool holsters, nothing makes it into our catalog unless it can handle a full season of abuse. We are detectorists first, retailers second — that means we only stock gear we would carry ourselves.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">What We Stand For</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              <div className="bg-white rounded-2xl p-6 card-shadow">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-light)] flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-[var(--color-gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold font-display mb-2">Quality First</h3>
                <p className="text-sm text-[var(--color-gray)] leading-relaxed">
                  We never compromise on materials or construction. If it doesn't meet our standards, it doesn't make the cut.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 card-shadow">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-light)] flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-[var(--color-gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold font-display mb-2">Field-Tested</h3>
                <p className="text-sm text-[var(--color-gray)] leading-relaxed">
                  Every product is tested in real detecting conditions before it reaches our shelves.
                </p>
              </div>
              <div className="bg-white rounded-2xl p-6 card-shadow">
                <div className="w-12 h-12 rounded-xl bg-[var(--color-light)] flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-[var(--color-gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold font-display mb-2">By Detectorists</h3>
                <p className="text-sm text-[var(--color-gray)] leading-relaxed">
                  We understand the hunt because we live it. Our gear is designed by people who actually use it.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Company Information</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              TerraHound is operated by [COMPANY LEGAL NAME], headquartered at [REGISTERED ADDRESS, DE, USA]. For any inquiries, please contact us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a>.
            </p>
          </section>

          <div className="pt-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity"
            >
              Shop Our Gear
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
