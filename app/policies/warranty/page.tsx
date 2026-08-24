import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Warranty Policy',
  description: 'TerraHound warranty policy covering electronic and non-electronic items, claim process, and coverage terms.',
};

export default function WarrantyPolicyPage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Warranty Policy</h1>
        <div className="space-y-8 text-[var(--color-dark)]">
          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Warranty Coverage</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              TerraHound stands behind the quality of its products. We offer the following warranty coverage:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li><strong className="text-[var(--color-dark)]">Electronic Items:</strong> 1-year warranty from the date of purchase. This includes pinpointer mounts with electronic components, illuminated finds indicators, and any product classified as electronic.</li>
              <li><strong className="text-[var(--color-dark)]">Non-Electronic Items:</strong> 90-day warranty from the date of purchase. This includes finds pouches, digging tool pouches, detector carry bags, holsters, cleaning products, and field accessories.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">What Is Covered</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              This warranty covers manufacturing defects in materials and workmanship, including:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li>Stitching failure or seam separation under normal use.</li>
              <li>Buckle, clip, or hardware breakage due to manufacturing defect.</li>
              <li>Material defects such as tearing or delamination not caused by external factors.</li>
              <li>Electronic malfunction or failure under normal operating conditions.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">What Is Not Covered</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              This warranty does not cover damage resulting from:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li>Normal wear and tear from regular use.</li>
              <li>Abuse, misuse, or improper care of the product.</li>
              <li>Damage from accidents, drops, or impacts.</li>
              <li>Exposure to extreme conditions beyond the product's intended use.</li>
              <li>Unauthorized modifications or repairs.</li>
              <li>Damage from improper cleaning or maintenance.</li>
              <li>Cosmetic damage such as fading, scratching, or scuffing.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">How to File a Warranty Claim</h2>
            <ol className="space-y-3 text-[var(--color-gray)] leading-relaxed list-decimal pl-6">
              <li>Email <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a> with the subject line "Warranty Claim."</li>
              <li>Include your proof of purchase (order number or receipt), a description of the defect, and clear photos of the issue.</li>
              <li>Our team will review your claim and respond within 2–3 business days.</li>
              <li>If approved, we will provide instructions for returning the defective item.</li>
              <li>Upon receiving and inspecting the item, we will repair or replace it at our discretion.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Remedy</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              At TerraHound's discretion, we will either repair or replace the defective product. If the exact product is no longer available, we may offer a comparable replacement or store credit. The warranty period for any replacement product shall be the remainder of the original warranty period.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Shipping for Warranty Claims</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Customers are responsible for shipping costs when sending defective items to TerraHound. TerraHound will cover the cost of shipping the repaired or replacement item back to the customer.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Contact</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              For warranty questions or to file a claim, please email us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
