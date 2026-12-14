import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, AlertCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Medical & Nutrition Disclaimer',
  description:
    'Important clinical nutrition and medical disclaimer for educational guides, quizzes, and wellness consultations at Nutrition by Lovneet.',
  alternates: {
    canonical: '/disclaimer',
  },
  openGraph: {
    title: 'Medical Disclaimer · Nutrition by Lovneet',
    description: 'Clinical scope and medical consultation disclaimer.',
    url: '/disclaimer',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Medical Disclaimer · Nutrition by Lovneet',
    description: 'Clinical scope and medical consultation disclaimer.',
  },
};

export default function DisclaimerPage() {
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
              <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" /> Clinical Scope
            </div>
            <h1 className="text-4xl sm:text-5xl text-[var(--ink)] font-light tracking-[-0.025em]">
              Medical &amp; Nutrition <strong className="font-semibold">Disclaimer</strong>
            </h1>
            <p className="text-xs text-[var(--mut)]">Last updated: December 2026</p>
          </div>

          <section className="space-y-3 text-[15px] text-[var(--mut)] leading-relaxed">
            <h2 className="text-2xl font-medium text-[var(--ink)]">Educational &amp; Nutritional Guidance</h2>
            <p>
              All articles, recipes, free eBooks, Care Finder recommendations, and consultations on Nutrition by Lovneet are intended for educational and nutritional support purposes. Nutritional therapy complements—and does not replace—medical diagnosis or emergency physician care.
            </p>
          </section>

          <section className="space-y-3 text-[15px] text-[var(--mut)] leading-relaxed">
            <h2 className="text-2xl font-medium text-[var(--ink)]">Individual Results</h2>
            <p>
              Client outcomes reflect individual commitment, medical history, and lifestyle consistency. Always consult your physician before altering prescribed medications.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
