'use client';

import { useState } from 'react';

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Contact Info */}
      <div className="space-y-6">
        <section>
          <h2 className="text-xl font-bold font-display mb-3 text-[var(--color-gold-deep)]">Get in Touch</h2>
          <p className="text-[var(--color-gray)] leading-relaxed">
            Have a question about your order, a product, or anything else? We are here to help. Reach out using the form or the contact information below.
          </p>
        </section>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--color-gold)]/10 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[var(--color-gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--color-dark)]">Email</p>
              <a href="mailto:support@terrahound.com" className="text-sm text-[var(--color-gray)] hover:text-[var(--color-gold)] transition-colors">support@terrahound.com</a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--color-gold)]/10 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[var(--color-gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--color-dark)]">Phone</p>
              <p className="text-sm text-[var(--color-gray)]">[PHONE]</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--color-gold)]/10 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[var(--color-gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--color-dark)]">Address</p>
              <p className="text-sm text-[var(--color-gray)]">[REGISTERED ADDRESS, DE, USA]</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--color-gold)]/10 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-[var(--color-gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--color-dark)]">Business Hours</p>
              <p className="text-sm text-[var(--color-gray)]">[BUSINESS HOURS]</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-[var(--color-dark)] mb-1">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-dark)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-[var(--color-dark)] mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-dark)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
            />
          </div>
          <div>
            <label htmlFor="subject" className="block text-sm font-semibold text-[var(--color-dark)] mb-1">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-dark)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-[var(--color-dark)] mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-3 rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-dark)] focus:outline-none focus:border-[var(--color-gold)] transition-colors resize-none"
            />
          </div>
          {submitted && (
            <div className="rounded-lg bg-[var(--color-sage)]/10 border border-[var(--color-sage)] p-4">
              <p className="text-sm text-[var(--color-sage)] font-medium">Thank you for your message. We will get back to you within 1–2 business days.</p>
            </div>
          )}
          <button
            type="submit"
            className="w-full px-6 py-3.5 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
