import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Shipping Policy',
  description: 'TerraHound shipping policy including processing times, domestic and international shipping rates, and delivery estimates.',
};

export default function ShippingPolicyPage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Shipping Policy</h1>
        <div className="space-y-8 text-[var(--color-dark)]">
          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Order Processing</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Orders are processed within 1–2 business days after payment confirmation. Orders placed on weekends or holidays will be processed on the next business day. You will receive a confirmation email with tracking information once your order ships.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Domestic Shipping (United States)</h2>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li><strong className="text-[var(--color-dark)]">Standard Shipping:</strong> 3–7 business days within the continental United States.</li>
              <li><strong className="text-[var(--color-dark)]">Free Shipping:</strong> Available on all orders over $50.</li>
              <li><strong className="text-[var(--color-dark)]">Flat Rate Shipping:</strong> Orders under $50 are charged a flat rate of $5.99.</li>
              <li><strong className="text-[var(--color-dark)]">Ships From:</strong> [REGISTERED ADDRESS, DE, USA]</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">International Shipping</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              We ship internationally to select countries. International shipping rates are calculated at checkout based on destination, package weight, and dimensions. Delivery times vary by location and may be subject to customs delays. Any duties, taxes, or customs fees are the responsibility of the customer.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Order Tracking</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Once your order has shipped, you will receive an email containing a tracking number. You can use this number to track your package through the carrier's website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Shipping Delays</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              While we strive to meet estimated delivery times, TerraHound is not responsible for delays caused by the carrier, weather, customs processing, or other circumstances beyond our control. If your shipment is significantly delayed, please contact us at support@terrahound.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Lost or Damaged Shipments</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              If your package arrives damaged or is lost in transit, please contact us at support@terrahound.com within 7 days of the expected delivery date. We will work with the carrier to resolve the issue and ensure you receive your order.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Contact</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              For any shipping-related questions, please email us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
