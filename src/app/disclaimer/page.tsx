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
    <div className="min-h-screen bg-[#F7F4EC] text-[#2C3026] flex flex-col">
      <header className="w-full bg-[#F7F4EC] border-b border-[#E7E2D5] px-4 sm:px-6 lg:px-10 py-5">
        <div className="max-w-[1140px] mx-auto flex items-center justify-between">
          <Link href="/" className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#5E6459] font-medium leading-none">
              NUTRITION BY
            </span>
            <span className="text-2xl font-serif tracking-[0.14em] font-medium text-[#2C3026] leading-tight mt-0.5">
              LOVNEET
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#233F16] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-[900px] w-full mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-[#FBF9F4] rounded-3xl border border-[#E7E2D5] p-7 sm:p-12 shadow-card space-y-8">
          <div className="space-y-3 border-b border-[#EFECE2] pb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFECE2] text-[10px] uppercase tracking-[0.18em] font-semibold text-[#616B47]">
              <AlertCircle className="w-3.5 h-3.5" /> Clinical Scope
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] font-normal">
              Medical &amp; Nutrition Disclaimer
            </h1>
            <p className="text-xs text-[#7A8073]">Last updated: December 2026</p>
          </div>

          <section className="space-y-3 text-sm text-[#5E6459] leading-relaxed">
            <h2 className="font-serif text-2xl text-[#2C3026]">Educational &amp; Nutritional Guidance</h2>
            <p>
              All articles, recipes, diagnostic quizzes, and nutritional insights shared on Nutrition by Lovneet are intended for educational and wellness support purposes. Nutritional therapy complements—and does not replace—medical diagnosis, emergency care, or prescribed treatment by your physician.
            </p>
          </section>

          <section className="space-y-3 text-sm text-[#5E6459] leading-relaxed">
            <h2 className="font-serif text-2xl text-[#2C3026]">Individual Results</h2>
            <p>
              Client transformations and wellness metrics reflect individual commitment, genetics, lifestyle, and clinical history. Always consult your physician before making significant changes to medication or managing acute medical conditions.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
