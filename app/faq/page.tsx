import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ',
  description: 'Frequently asked questions about shipping, returns, warranty, and products at TerraHound.',
};

const faqs = [
  {
    question: 'How long does shipping take?',
    answer: 'Orders are processed within 1–2 business days. Standard shipping takes 3–7 business days within the United States. International shipping times vary by destination and are calculated at checkout.',
  },
  {
    question: 'Do you offer free shipping?',
    answer: 'Yes, we offer free standard shipping on all orders over $50 within the United States. Orders under $50 are charged a flat rate of $5.99.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 7-day return window from the date of delivery. Items must be unused and in their original packaging. To initiate a return, email support@terrahound.com within 7 days of receiving your order.',
  },
  {
    question: 'What items are non-returnable?',
    answer: 'Clearance items, personalized or custom-made items, and opened cleaning products cannot be returned.',
  },
  {
    question: 'What is your warranty policy?',
    answer: 'Electronic items come with a 1-year warranty from the date of purchase. Non-electronic items come with a 90-day warranty from the date of purchase. Both cover manufacturing defects but not normal wear and tear or abuse.',
  },
  {
    question: 'How do I file a warranty claim?',
    answer: 'Email support@terrahound.com with your proof of purchase, a description of the defect, and clear photos of the issue. Our team will review your claim and respond within 2–3 business days with next steps.',
  },
  {
    question: 'How are refunds processed?',
    answer: 'Refunds are issued to the original payment method within 3–5 business days of receiving and inspecting the returned item. Original shipping charges are non-refundable unless the return is due to a defective item or our error.',
  },
  {
    question: 'Can I cancel my order?',
    answer: 'Yes, orders that have not yet shipped can be cancelled for a full refund. Contact support@terrahound.com as soon as possible. Once an order has shipped, it must go through the standard return process.',
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Yes, we ship to select international destinations. Shipping rates are calculated at checkout based on destination, weight, and dimensions. Any customs duties or taxes are the responsibility of the customer.',
  },
  {
    question: 'Where do you ship from?',
    answer: 'All orders ship from [REGISTERED ADDRESS, DE, USA].',
  },
  {
    question: 'How should I care for my metal detecting gear?',
    answer: 'After each use, especially in saltwater or harsh environments, rinse your gear with fresh water and allow it to dry completely. Store equipment in a cool, dry place. Follow any product-specific care instructions included with your purchase.',
  },
  {
    question: 'What is Proposition 65 and why is there a warning?',
    answer: 'California Proposition 65 requires warnings for products that may expose consumers to chemicals known to the state of California to cause cancer or reproductive harm. Some of our products contain metal components, including lead, which trigger this warning. For more information, visit www.P65Warnings.ca.gov.',
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Frequently Asked Questions</h1>
        <p className="text-[var(--color-gray)] leading-relaxed mb-10">
          Find quick answers to common questions about shipping, returns, warranty, and our products. Can't find what you're looking for? Email us at <a href="mailto:support@terrahound.com" className="text-[var(--color-gold)] hover:text-[var(--color-gold-deep)] transition-colors">support@terrahound.com</a>.
        </p>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 card-shadow border border-[var(--color-border)]"
            >
              <h2 className="text-lg font-bold font-display mb-2 text-[var(--color-dark)]">
                {faq.question}
              </h2>
              <p className="text-[var(--color-gray)] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
