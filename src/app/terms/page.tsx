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
    title: 'Terms & Conditions | Nutrition by Lovneet',
    description: 'Terms governing consultations, wellness programs, and website usage.',
    url: '/terms',
  },
};

export default function TermsPage() {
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
              <FileText className="w-3.5 h-3.5" aria-hidden="true" /> Terms of Service
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] font-normal">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-[#7A8073]">Last updated: December 2026</p>
          </div>

          <section className="space-y-3 text-sm text-[#5E6459] leading-relaxed">
            <h2 className="font-serif text-2xl text-[#2C3026]">1. Acceptance of Terms</h2>
            <p>
              By accessing this website, using the Care Finder, or booking a consultation with Nutrition by Lovneet, you agree to comply with these Terms &amp; Conditions.
            </p>
          </section>

          <section className="space-y-3 text-sm text-[#5E6459] leading-relaxed">
            <h2 className="font-serif text-2xl text-[#2C3026]">2. Consultations &amp; Rescheduling</h2>
            <p>
              Consultation slots reserved via our enquiry portal may be rescheduled with at least 24 hours&apos; prior notice. Personalized nutrition plans are tailored strictly for the enrolled individual.
            </p>
          </section>

          <section className="space-y-3 text-sm text-[#5E6459] leading-relaxed">
            <h2 className="font-serif text-2xl text-[#2C3026]">3. Intellectual Property</h2>
            <p>
              All meal protocols, eBooks, recipes, and educational articles on this platform are the intellectual property of Nutrition by Lovneet.
            </p>
          </section>

          <section className="space-y-3 text-sm text-[#5E6459] leading-relaxed">
            <h2 className="font-serif text-2xl text-[#2C3026]">4. Contact</h2>
            <p>
              Questions regarding these terms may be sent to{' '}
              <a
                href="mailto:hello@nutritionbylovneet.com"
                className="text-[#233F16] font-semibold underline"
              >
                hello@nutritionbylovneet.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
