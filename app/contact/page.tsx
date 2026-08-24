import type { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with TerraHound. Email, phone, and contact form available for customer support.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--color-light)] py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold font-display mb-8">Contact Us</h1>
        <ContactClient />
      </div>
    </div>
  );
}
