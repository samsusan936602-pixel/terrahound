'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useToastStore } from '@/lib/store';
import { FadeInUp } from '@/components/animations/FadeIn';

export function LoginClient() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const showToast = useToastStore((s) => s.showToast);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast('Please fill in all fields');
      return;
    }
    // POST /api/auth/login — backend endpoint placeholder
    showToast('Login functionality will be available once backend is connected.');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <FadeInUp className="max-w-md w-full">
        <div className="bg-white rounded-2xl p-8 card-shadow">
          <h1 className="text-3xl font-bold font-display text-center mb-2">Welcome Back</h1>
          <p className="text-center text-[var(--color-gray)] mb-8">Sign in to your TerraHound account</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-gray)]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-gray)]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Your password"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              Sign In <ArrowRight size={18} />
            </button>
          </form>

          <p className="text-center text-sm text-[var(--color-gray)] mt-6">
            Don&apos;t have an account?{' '}
            <Link href="/auth/register" className="text-[var(--color-gold)] font-medium hover:underline">
              Create one
            </Link>
          </p>
        </div>
      </FadeInUp>
    </div>
  );
}
