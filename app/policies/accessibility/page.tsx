import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Accessibility Statement',
  description: 'TerraHound commitment to web accessibility, WCAG 2.1 AA compliance, and contact information for accessibility issues.',
};

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Accessibility Statement</h1>
        <div className="space-y-8 text-[var(--color-dark)]">
          <section>
            <p className="text-[var(--color-gray)] leading-relaxed">
              TerraHound is committed to making our website accessible to everyone, including individuals with disabilities. We believe that all customers should be able to shop with ease and dignity, and we are continuously working to improve the accessibility of our website to ensure it is usable by as many people as possible.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Our Commitment</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. These guidelines explain how to make web content more accessible for people with disabilities and are recognized as the international standard for web accessibility.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Measures We Have Taken</h2>
            <p className="text-[var(--color-gray)] leading-relaxed mb-3">
              To ensure accessibility, we have implemented the following measures:
            </p>
            <ul className="space-y-3 text-[var(--color-gray)] leading-relaxed list-disc pl-6">
              <li><strong className="text-[var(--color-dark)]">Semantic HTML:</strong> Our website uses proper HTML structure with appropriate headings, landmarks, and semantic elements to support screen readers and assistive technologies.</li>
              <li><strong className="text-[var(--color-dark)]">Alt Text:</strong> All meaningful images include descriptive alternative text to convey their content to users who cannot see them.</li>
              <li><strong className="text-[var(--color-dark)]">Keyboard Navigation:</strong> Our website can be navigated using a keyboard alone, with visible focus indicators to help users track their position.</li>
              <li><strong className="text-[var(--color-dark)]">Color Contrast:</strong> We maintain sufficient color contrast between text and background elements to ensure readability for users with visual impairments.</li>
              <li><strong className="text-[var(--color-dark)]">Form Labels:</strong> All form fields are properly labeled and associated with their inputs for screen reader compatibility.</li>
              <li><strong className="text-[var(--color-dark)]">Responsive Design:</strong> Our website is designed to work across a range of devices and screen sizes, including mobile phones and tablets.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Ongoing Efforts</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              Accessibility is an ongoing effort. We are continuously evaluating our website, conducting audits, and implementing improvements to enhance the user experience for all visitors. As technology evolves and standards are updated, we will adapt our website to meet those changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Third-Party Content</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              While we strive to ensure accessibility across our entire website, some third-party content or integrations (such as payment processors or embedded media) may not be fully accessible. We work with our third-party partners to encourage accessibility improvements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Contact Us</h2>
            <p className="text-[var(--color-gray)] leading-relaxed">
              If you encounter any accessibility barriers while using our website, or if you have suggestions for improvement, please contact us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a>. We take accessibility feedback seriously and will make every reasonable effort to address your concerns promptly.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
