import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms of service, consultation booking policy, program enrollment guidelines, and intellectual property terms for Nutrition by Lovneet.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: 'Terms & Conditions · Nutrition by Lovneet',
    description: 'Terms governing consultations, wellness programs, and website usage.',
    url: '/terms',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms & Conditions · Nutrition by Lovneet',
    description: 'Terms governing consultations, wellness programs, and website usage.',
  },
};

export default function TermsPage() {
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
              <FileText className="w-3.5 h-3.5" aria-hidden="true" /> Terms of Service
            </div>
            <h1 className="text-4xl sm:text-5xl text-[var(--ink)] font-light tracking-[-0.025em]">
              Terms &amp; <strong className="font-semibold">Conditions</strong>
            </h1>
            <p className="text-xs text-[var(--mut)]">Last updated: December 2026</p>
          </div>

          <section className="space-y-3 text-[15px] text-[var(--mut)] leading-relaxed">
            <h2 className="text-2xl font-medium text-[var(--ink)]">1. Acceptance of Terms</h2>
            <p>
              By accessing this website, using the Care Finder, or booking a consultation with Nutrition by Lovneet, you agree to comply with these Terms &amp; Conditions.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[var(--mut)] leading-relaxed">
            <h2 className="text-2xl font-medium text-[var(--ink)]">2. Consultations &amp; Rescheduling</h2>
            <p>
              Consultation slots reserved via our enquiry portal may be rescheduled with at least 24 hours&apos; prior notice. Personalized nutrition plans are tailored strictly for the enrolled individual.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[var(--mut)] leading-relaxed">
            <h2 className="text-2xl font-medium text-[var(--ink)]">3. Intellectual Property</h2>
            <p>
              All meal protocols, eBooks, recipes, and educational articles on this platform are the intellectual property of Nutrition by Lovneet.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[var(--mut)] leading-relaxed">
            <h2 className="text-2xl font-medium text-[var(--ink)]">4. Contact</h2>
            <p>
              Questions regarding these terms may be sent to{' '}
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
