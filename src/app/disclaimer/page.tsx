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
    title: 'Medical Disclaimer | Nutrition by Lovneet',
    description: 'Clinical scope and medical consultation disclaimer.',
    url: '/disclaimer',
  },
};

export default function DisclaimerPage() {
  return (
    <div className="bg-[#F7F4EC] py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-[900px] mx-auto space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#233F16] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back to Home
        </Link>

        <div className="bg-[#FBF9F4] rounded-3xl border border-[#E7E2D5] p-7 sm:p-12 shadow-card space-y-8">
          <div className="space-y-3 border-b border-[#EFECE2] pb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFECE2] text-[10px] uppercase tracking-[0.18em] font-semibold text-[#616B47]">
              <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" /> Clinical Scope
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] font-normal">
              Medical &amp; Nutrition Disclaimer
            </h1>
            <p className="text-xs text-[#7A8073]">Last updated: December 2026</p>
          </div>

          <section className="space-y-3 text-sm text-[#5E6459] leading-relaxed">
            <h2 className="font-serif text-2xl text-[#2C3026]">Educational &amp; Nutritional Guidance</h2>
            <p>
              All articles, recipes, free eBooks, Care Finder recommendations, and consultations on Nutrition by Lovneet are intended for educational and nutritional support purposes. Nutritional therapy complements—and does not replace—medical diagnosis or emergency physician care.
            </p>
          </section>

          <section className="space-y-3 text-sm text-[#5E6459] leading-relaxed">
            <h2 className="font-serif text-2xl text-[#2C3026]">Individual Results</h2>
            <p>
              Client outcomes reflect individual commitment, medical history, and lifestyle consistency. Always consult your physician before altering prescribed medications.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
