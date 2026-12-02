import Link from 'next/link';
import { ArrowRight, Leaf, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description: 'The page you are looking for could not be found. Return to Nutrition by Lovneet.',
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#2C3026] flex flex-col">
      {/* Minimal Header */}
      <header className="w-full bg-[#F7F4EC] border-b border-[#E7E2D5] px-4 sm:px-6 lg:px-10 py-5">
        <div className="max-w-[1380px] mx-auto flex items-center justify-between">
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
            className="px-5 py-2.5 rounded-full bg-[#616B47] text-white text-[11px] font-semibold uppercase tracking-[0.12em] hover:bg-[#4B5435] transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </header>

      {/* Main 404 Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-16">
        <div className="max-w-lg w-full bg-[#FBF9F4] border border-[#E7E2D5] rounded-3xl p-8 sm:p-12 text-center shadow-soft space-y-6">
          <div className="w-12 h-12 rounded-full bg-[#EFECE2] border border-[#DFD9C9] mx-auto flex items-center justify-center text-[#616B47]">
            <Leaf className="w-5 h-5" />
          </div>

          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A8073] font-semibold">
              Error 404 &bull; Page Not Found
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-tight">
              Lost your way? <br />
              <span className="italic text-[#68734A]">Let&apos;s begin again.</span>
            </h1>
          </div>

          <p className="text-xs sm:text-sm text-[#5E6459] leading-relaxed">
            The wellness guide or page you requested could not be found. Explore our personalized programs or take our 2-minute health diagnostic quiz.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-all inline-flex items-center justify-center gap-2"
            >
              <span>Return Home</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/quiz"
              className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-[#D2CCBC] text-[#2C3026] text-xs font-semibold hover:bg-[#F2EFE6] transition-all inline-flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#616B47]" />
              <span>Take Health Quiz</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
