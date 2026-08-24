import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'TerraHound privacy policy detailing data collection, usage, CCPA rights, and cookie practices.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Privacy Policy</h1>
        <div className="space-y-8 text-[var(--color-dark)]">
          <section>
            <p className="text-[var(--color-gray)] leading-relaxed">
              [COMPANY LEGAL NAME] ("TerraHound," "we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your personal information when you visit terrahound.com or purchase products from our store.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Information We Collect</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              We collect the following types of personal information:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li><strong className="text-[var(--color-dark)]">Contact Information:</strong> Name, email address, phone number, and shipping address.</li>
              <li><strong className="text-[var(--color-dark)]">Payment Information:</strong> Credit card number, billing address, and other payment details. Payment processing is handled by secure third-party payment processors; we do not store full credit card numbers on our servers.</li>
              <li><strong className="text-[var(--color-dark)]">Order Information:</strong> Purchase history, product preferences, and order details.</li>
              <li><strong className="text-[var(--color-dark)]">Device and Usage Information:</strong> IP address, browser type, pages visited, and referral URLs.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">How We Use Your Information</h2>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li>To process and fulfill your orders, including shipping and returns.</li>
              <li>To communicate with you about your orders, account, and customer service requests.</li>
              <li>To send marketing emails and promotional offers (only if you opt in).</li>
              <li>To improve our website, products, and services.</li>
              <li>To detect and prevent fraud, abuse, and security issues.</li>
              <li>To comply with legal obligations.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Information Sharing</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              We do not sell your personal data to third parties. We may share your information with service providers who help us operate our business (e.g., payment processors, shipping carriers, email providers), but only to the extent necessary to provide those services. These providers are contractually obligated to protect your information and are prohibited from using it for any other purpose.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">California Consumer Privacy Act (CCPA) Rights</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              If you are a California resident, you have the following rights under the CCPA:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li><strong className="text-[var(--color-dark)]">Right to Know:</strong> You may request disclosure of the categories and specific pieces of personal information we have collected about you.</li>
              <li><strong className="text-[var(--color-dark)]">Right to Delete:</strong> You may request that we delete your personal information, subject to certain exceptions.</li>
              <li><strong className="text-[var(--color-dark)]">Right to Opt-Out of Sale:</strong> We do not sell your personal data. To exercise your right to opt-out, please contact us at <a href="mailto:support@terrahound.com?subject=Do Not Sell My Personal Information" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a> with the subject line "Do Not Sell My Personal Information."</li>
              <li><strong className="text-[var(--color-dark)]">Right to Non-Discrimination:</strong> We will not discriminate against you for exercising any of your CCPA rights.</li>
            </ul>
            <p className="text-[var(--color-gray)] leading-relaxed mt-3">
              To exercise any of these rights, please contact us at support@terrahound.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Cookies</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              We use cookies and similar technologies to operate our website and improve your experience. For details on how we use cookies, please review our <a href="/policies/cookie" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">Cookie Policy</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Data Security</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              We implement reasonable technical and organizational measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Children's Privacy</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Our website is not intended for individuals under the age of 13. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us at support@terrahound.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Changes to This Policy</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Contact</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              For privacy-related questions or to exercise your rights, please contact us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a> or write to us at [REGISTERED ADDRESS, DE, USA].
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
