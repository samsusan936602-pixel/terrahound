import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Proposition 65 Warning',
  description: 'California Proposition 65 warning for TerraHound products that may contain chemicals including lead.',
};

export default function Prop65Page() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Proposition 65 Warning</h1>
        <div className="space-y-8 text-[var(--color-dark)]">
          <div className="rounded-lg border-l-4 border-[var(--color-rust)] bg-[var(--color-rust)]/5 p-6">
            <p className="text-[var(--color-dark)] font-semibold leading-relaxed">
              WARNING: This product can expose you to chemicals including lead, which is known to the State of California to cause cancer and birth defects or other reproductive harm. For more information, visit <a href="https://www.P65Warnings.ca.gov" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors underline" rel="noopener noreferrer" target="_blank">www.P65Warnings.ca.gov</a>.
            </p>
          </div>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">What Is Proposition 65?</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Proposition 65 is a California law that requires businesses to provide warnings to California residents about exposure to chemicals that the State of California has determined may cause cancer, birth defects, or other reproductive harm. The law applies to products sold in California, but we provide this warning to all of our customers for transparency.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Lead in Metal Detecting Accessories</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Some of our metal detecting accessories, including certain finds pouches with metal hardware, digging tools, and pinpointer holsters with metal components, may contain lead or other metals listed under Proposition 65. The exposure levels from normal use of these products are generally low, but we are required to provide this warning to California residents.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Safety Recommendations</h2>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li>Wash your hands thoroughly after handling metal detecting equipment, especially before eating or drinking.</li>
              <li>Avoid prolonged skin contact with metal components.</li>
              <li>Keep products away from children.</li>
              <li>Do not place metal hardware in your mouth.</li>
              <li>Clean and maintain your gear according to the manufacturer's instructions.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">For More Information</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              For more information about Proposition 65, please visit the California Office of Environmental Health Hazard Assessment at <a href="https://www.P65Warnings.ca.gov" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors underline" rel="noopener noreferrer" target="_blank">www.P65Warnings.ca.gov</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Contact</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              If you have questions about this warning, please contact us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
