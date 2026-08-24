'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Lock, User, ArrowRight, Check } from 'lucide-react';
import { useToastStore } from '@/lib/store';
import { FadeInUp } from '@/components/animations/FadeIn';
import { cn } from '@/lib/utils';

export function RegisterClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showError, setShowError] = useState(false);
  const showToast = useToastStore((s) => s.showToast);

  const passwordsMatch = password === confirmPassword;
  const passwordStrength = password.length >= 8 ? 'strong' : password.length >= 6 ? 'medium' : 'weak';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      showToast('Please fill in all fields');
      return;
    }
    if (!passwordsMatch) {
      setShowError(true);
      showToast('Passwords do not match');
      return;
    }
    if (password.length < 6) {
      showToast('Password must be at least 6 characters');
      return;
    }
    // POST /api/auth/register — backend endpoint placeholder
    showToast('Account created successfully!');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <FadeInUp className="max-w-md w-full">
        <div className="bg-white rounded-2xl p-8 card-shadow">
          <h1 className="text-3xl font-bold font-display text-center mb-2">Create Account</h1>
          <p className="text-center text-[var(--color-gray)] mb-8">Join the TerraHound community</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-gray)]" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="John Doe"
                  className="w-full pl-10 pr-4 py-3 rounded-lg border border-[var(--color-border)] focus:outline-none focus:border-[var(--color-gold)] transition-colors"
                />
              </div>
            </div>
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
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setShowError(false);
                  }}
                  required
                  placeholder="At least 6 characters"
                  className={cn(
                    'w-full pl-10 pr-4 py-3 rounded-lg border focus:outline-none transition-colors',
                    showError && !passwordsMatch
                      ? 'border-[var(--color-rust)]'
                      : 'border-[var(--color-border)] focus:border-[var(--color-gold)]'
                  )}
                />
              </div>
              {password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-[var(--color-border)] rounded-full overflow-hidden">
                    <div
                      className={cn(
                        'h-full transition-all',
                        passwordStrength === 'weak' ? 'w-1/3 bg-[var(--color-rust)]' :
                        passwordStrength === 'medium' ? 'w-2/3 bg-[var(--color-gold)]' :
                        'w-full bg-[var(--color-sage)]'
                      )}
                    />
                  </div>
                  <span className="text-xs text-[var(--color-gray)] capitalize">{passwordStrength}</span>
                </div>
              )}
            </div>
            <div>
              <label className="text-sm font-medium text-[var(--color-gray)] mb-1.5 block">Confirm Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-gray)]" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setShowError(false);
                  }}
                  required
                  placeholder="Re-enter password"
                  className={cn(
                    'w-full pl-10 pr-4 py-3 rounded-lg border focus:outline-none transition-colors',
                    showError && !passwordsMatch
                      ? 'border-[var(--color-rust)]'
                      : confirmPassword && passwordsMatch
                      ? 'border-[var(--color-sage)]'
                      : 'border-[var(--color-border)] focus:border-[var(--color-gold)]'
                  )}
                />
                {confirmPassword && passwordsMatch && (
                  <Check size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-sage)]" />
                )}
              </div>
              {showError && !passwordsMatch && (
                <p className="text-xs text-[var(--color-rust)] mt-1">Passwords do not match</p>
              )}
            </div>
            <button
              type="submit"
              className="w-full py-3.5 bg-gradient-gold text-white rounded-full font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              Create Account <ArrowRight size={18} />
            </button>
          </form>

          <p className="text-center text-sm text-[var(--color-gray)] mt-6">
            Already have an account?{' '}
            <Link href="/auth/login" className="text-[var(--color-gold)] font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </FadeInUp>
    </div>
  );
}
