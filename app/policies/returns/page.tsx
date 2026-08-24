import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Returns Policy',
  description: 'TerraHound returns policy including the 7-day return window, eligible items, and the return process.',
};

export default function ReturnsPolicyPage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Returns Policy</h1>
        <div className="space-y-8 text-[var(--color-dark)]">
          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">7-Day Return Window</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              You may return eligible items within 7 days of the delivery date. Returns requested after the 7-day window will not be accepted.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Return Conditions</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              To be eligible for a return, items must meet the following conditions:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li>Items must be unused and in the same condition you received them.</li>
              <li>Items must be in their original packaging with all tags and accessories included.</li>
              <li>A proof of purchase (order number or receipt) must accompany the return.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Non-Returnable Items</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              The following items cannot be returned:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li>Clearance or final-sale items</li>
              <li>Personalized or custom-made items</li>
              <li>Opened cleaning products and care solutions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Return Process</h2>
            <ol className="space-y-3 text-[var(--color-gray)] leading-relaxed list-decimal pl-6">
              <li>Email <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a> within 7 days of receiving your order to initiate a return.</li>
              <li>Include your order number, the item(s) you wish to return, and the reason for the return.</li>
              <li>We will respond with a Return Authorization and shipping instructions.</li>
              <li>Package the item(s) securely and ship them to the address provided.</li>
              <li>Once we receive and inspect the returned item(s), a refund will be processed within 3–5 business days.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Return Shipping Costs</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Customers are responsible for paying return shipping costs unless the item is defective or was sent in error. If the item is defective or incorrect, TerraHound will cover the cost of return shipping. Original shipping charges are non-refundable.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Refunds</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Refunds are issued to the original payment method used for the purchase. Please see our <a href="/policies/refunds" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">Refund Policy</a> for more details.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Contact</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              For any return-related questions, please email us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
