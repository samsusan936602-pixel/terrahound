import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'TerraHound terms of service including governing law, arbitration, liability limitations, and account responsibilities.',
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Terms of Service</h1>
        <div className="space-y-8 text-[var(--color-dark)]">
          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Acceptance of Terms</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              By accessing or using terrahound.com, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please do not use our website or services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Use of the Website</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              You agree to use our website only for lawful purposes and in a manner that does not infringe the rights of others. You agree not to:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li>Use the website in any way that violates applicable laws or regulations.</li>
              <li>Attempt to gain unauthorized access to any part of the website, other accounts, or computer systems.</li>
              <li>Interfere with the proper functioning of the website or disrupt the service.</li>
              <li>Use automated tools (bots, scrapers) to extract data without our express permission.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Account Responsibility</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              If you create an account on our website, you are responsible for maintaining the confidentiality of your login credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account. TerraHound is not liable for any loss or damage arising from unauthorized account access.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Products and Pricing</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              We strive to display our products and their descriptions as accurately as possible. However, we do not warrant that product descriptions, pricing, or other content on the website are entirely accurate, complete, reliable, current, or error-free. Product colors and specifications may vary slightly from what appears on your screen.
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li>Pricing is subject to change without notice.</li>
              <li>We reserve the right to correct typographical errors or inaccuracies and to cancel orders arising from such errors.</li>
              <li>Product availability is subject to change, and we may discontinue products at any time.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Orders</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              All orders are subject to acceptance and availability. We reserve the right to refuse or cancel any order at our discretion. If we cancel an order after payment has been processed, we will issue a full refund.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Intellectual Property</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              All content on this website, including text, graphics, logos, images, and software, is the property of [COMPANY LEGAL NAME] or its licensors and is protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Limitation of Liability</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              To the fullest extent permitted by law, [COMPANY LEGAL NAME] and its affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or goodwill, arising out of or related to your use of the website or products purchased from us. Our total liability for any claim arising from your use of the website or products shall not exceed the amount you paid us for the product(s) giving rise to the claim.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Arbitration and Class Action Waiver</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              Any dispute or claim arising out of or relating to these Terms of Service or your use of our website shall be resolved through binding arbitration administered by JAMS in accordance with its rules then in effect. The arbitration shall take place in Delaware, USA.
            </p>
            <p className="text-[var(--color-gray)] leading-relaxed">
              You and TerraHound agree that each may bring claims against the other only in an individual capacity, and not as a plaintiff or class member in any purported class, consolidated, or representative proceeding. The arbitrator may not consolidate more than one person's claims and may not otherwise preside over any form of a representative or class proceeding.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Governing Law</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              These Terms of Service shall be governed by and construed in accordance with the laws of the State of Delaware, USA, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Changes to These Terms</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              We may update these Terms of Service at any time. The most current version will always be posted on this page. Your continued use of the website after changes are posted constitutes your acceptance of the revised terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Contact</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              For questions about these Terms of Service, please contact us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a> or write to us at [REGISTERED ADDRESS, DE, USA].
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
