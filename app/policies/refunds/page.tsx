import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'TerraHound refund policy including processing times, partial refunds, and order cancellation terms.',
};

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Refund Policy</h1>
        <div className="space-y-8 text-[var(--color-dark)]">
          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Refund Processing Time</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Refunds are processed within 3–5 business days after we receive and inspect the returned item. The time it takes for the refund to appear in your account may vary depending on your bank or payment provider.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Refund Method</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              All refunds are issued to the original payment method used for the purchase. If the original payment method is no longer available, please contact us at support@terrahound.com to arrange an alternative.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Partial Refunds</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              In certain situations, partial refunds may be issued:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li>Items returned with visible damage or signs of use beyond what was disclosed at the time of return authorization.</li>
              <li>Items returned missing original packaging, accessories, or documentation.</li>
              <li>Items returned in a condition that prevents resale as new.</li>
            </ul>
            <p className="text-[var(--color-gray)] leading-relaxed mt-3">
              The refund amount in these cases will be determined at TerraHound's discretion based on the condition of the returned item.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Order Cancellation</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              If you wish to cancel your order, please contact us at support@terrahound.com as soon as possible. Orders that have not yet shipped are eligible for a full refund. Once an order has been shipped, it cannot be cancelled and must go through the standard return process.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Shipping Charges</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Original shipping charges are non-refundable except in cases where the return is due to a defective item or an error on our part. Return shipping costs paid by the customer are also non-refundable.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Defective or Incorrect Items</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              If you receive a defective or incorrect item, please contact us at support@terrahound.com within 7 days of delivery. We will arrange for a replacement or full refund, including shipping costs, at no additional charge to you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Contact</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              For any refund-related questions, please email us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
