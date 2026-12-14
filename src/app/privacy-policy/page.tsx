import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Learn how Nutrition by Lovneet collects, protects, and uses your personal health, quiz, and consultation booking information.',
  alternates: {
    canonical: '/privacy-policy',
  },
  openGraph: {
    title: 'Privacy Policy · Nutrition by Lovneet',
    description: 'How we protect your personal and health consultation information.',
    url: '/privacy-policy',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy · Nutrition by Lovneet',
    description: 'How we protect your personal and health consultation information.',
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[var(--bg)] py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-[900px] mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--pri)] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back to Home
        </Link>

        <div className="bg-[var(--surf)] rounded-3xl border border-[var(--line)] p-7 sm:p-12 shadow-card space-y-8">
          <div className="space-y-3 border-b border-[var(--line)] pb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--careT)] text-[10px] uppercase tracking-[0.18em] font-semibold text-[var(--kick)]">
              <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" /> Legal &amp; Data Protection
            </div>
            <h1 className="text-4xl sm:text-5xl text-[var(--ink)] font-light tracking-[-0.025em]">
              Privacy <strong className="font-semibold">Policy</strong>
            </h1>
            <p className="text-xs text-[var(--mut)]">Last updated: December 2026</p>
          </div>

          <section className="space-y-3 text-[15px] text-[var(--mut)] leading-relaxed">
            <h2 className="text-2xl font-medium text-[var(--ink)]">1. Information We Collect</h2>
            <p>
              When you submit an enquiry, complete our Care Finder or Clinical Quiz, or subscribe to wellness notes on Nutrition by Lovneet, we collect information you voluntarily provide, including your name, email address, phone/WhatsApp number, dietary preferences, and wellness goals.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[var(--mut)] leading-relaxed">
            <h2 className="text-2xl font-medium text-[var(--ink)]">2. How We Use Your Data</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To match your Care Finder choices to a suitable clinical nutrition program.</li>
              <li>To schedule, confirm, and deliver 1-on-1 video consultations and calendar invites.</li>
              <li>To send appointment reminders via email or WhatsApp when you opt in.</li>
              <li>To improve our website experience when you accept optional analytics cookies.</li>
            </ul>
          </section>

          <section className="space-y-3 text-[15px] text-[var(--mut)] leading-relaxed">
            <h2 className="text-2xl font-medium text-[var(--ink)]">3. Cookies &amp; Analytics</h2>
            <p>
              We use essential storage to remember your cookie preferences and optional analytics tools only if you grant consent via our cookie banner.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[var(--mut)] leading-relaxed">
            <h2 className="text-2xl font-medium text-[var(--ink)]">4. Confidentiality &amp; Contact</h2>
            <p>
              We never sell or rent your personal or health information. You may request access or deletion anytime at{' '}
              <a
                href="mailto:lb@nutritionbylovneet.com"
                className="text-[var(--pri)] font-semibold underline"
              >
                lb@nutritionbylovneet.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
