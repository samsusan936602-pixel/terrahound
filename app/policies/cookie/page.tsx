import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'TerraHound cookie policy explaining the types of cookies used, their purpose, and how to manage them.',
};

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Cookie Policy</h1>
        <div className="space-y-8 text-[var(--color-dark)]">
          <section>
            <p className="text-[var(--color-gray)] leading-relaxed">
              TerraHound uses cookies and similar tracking technologies on our website to provide a better shopping experience. This Cookie Policy explains what cookies we use, why we use them, and how you can manage them.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">What Are Cookies?</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Cookies are small text files stored on your device when you visit a website. They allow the website to remember your actions and preferences over time, enabling features like shopping carts, login sessions, and personalized content.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Types of Cookies We Use</h2>

            <h3 className="text-lg font-semibold font-display mb-2 text-[var(--color-dark)]">Essential Cookies</h3>
            <p className="text-[var(--color-gray)] leading-relaxed mb-4">
              These cookies are necessary for the website to function properly. They enable core features such as the shopping cart, user authentication, and secure checkout. Essential cookies cannot be disabled.
            </p>

            <h3 className="text-lg font-semibold font-display mb-2 text-[var(--color-dark)]">Analytics Cookies</h3>
            <p className="text-[var(--color-gray)] leading-relaxed mb-4">
              These cookies are optional and help us understand how visitors interact with our website. They collect anonymous information about pages visited, time spent on the site, and any error messages. This data helps us improve website performance and user experience. You may opt out of analytics cookies at any time.
            </p>

            <h3 className="text-lg font-semibold font-display mb-2 text-[var(--color-dark)]">Marketing Cookies</h3>
            <p className="text-[var(--color-gray)] leading-relaxed mb-4">
              These cookies are optional and used to deliver relevant advertisements and promotional content. They track your browsing activity to help us show products that may interest you. You may opt out of marketing cookies at any time.
            </p>

            <h3 className="text-lg font-semibold font-display mb-2 text-[var(--color-dark)]">Third-Party Cookies</h3>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Our payment processors may set cookies during the checkout process to facilitate secure transactions and fraud prevention. These cookies are governed by the respective third party's privacy policy and are necessary for completing purchases.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Managing Cookies</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              You can control and manage cookies through your browser settings. Here is how to manage cookies in popular browsers:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li><strong className="text-[var(--color-dark)]">Google Chrome:</strong> Settings &gt; Privacy and security &gt; Cookies and other site data.</li>
              <li><strong className="text-[var(--color-dark)]">Mozilla Firefox:</strong> Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data.</li>
              <li><strong className="text-[var(--color-dark)]">Safari:</strong> Preferences &gt; Privacy &gt; Cookies and website data.</li>
              <li><strong className="text-[var(--color-dark)]">Microsoft Edge:</strong> Settings &gt; Cookies and site permissions &gt; Cookies and site data.</li>
            </ul>
            <p className="text-[var(--color-gray)] leading-relaxed mt-3">
              Please note that disabling essential cookies may affect the functionality of the website, including the ability to add items to your cart or complete a purchase.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Cookie Banner</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              When you first visit our website, you will see a cookie banner that allows you to acknowledge our use of cookies. By clicking "Got it," you consent to our use of cookies as described in this policy. You can manage or disable non-essential cookies at any time through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Changes to This Policy</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              We may update this Cookie Policy from time to time. Any changes will be posted on this page. We encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Contact</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              For questions about our use of cookies, please email us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
