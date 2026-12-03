import Link from 'next/link';
import { ArrowRight, Leaf, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found (404)',
  description: 'The page you are looking for could not be found. Return to Nutrition by Lovneet.',
};

export default function NotFound() {
  return (
    <div className="bg-[#FBF9F4] py-20 px-4 flex items-center justify-center">
      <div className="max-w-lg w-full bg-white border border-[#E7E2D5] rounded-3xl p-8 sm:p-12 text-center shadow-soft space-y-6">
        <div className="w-12 h-12 rounded-full bg-[#EFECE2] border border-[#DFD9C9] mx-auto flex items-center justify-center text-[#616B47]">
          <Leaf className="w-5 h-5" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A8073] font-semibold">
            Error 404 &bull; Page Not Found
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-tight">
            Lost your way? <br />
            <span className="italic text-[#616B47]">Let&apos;s begin again.</span>
          </h1>
        </div>

        <p className="text-xs sm:text-sm text-[#5E6459] leading-relaxed">
          The wellness guide or page you requested could not be found. Explore our care programs or try the 3-tap Care Finder.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-all inline-flex items-center justify-center gap-2"
          >
            <span>Return Home</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/care-finder"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full border border-[#D2CCBC] text-[#2C3026] text-xs font-semibold hover:bg-[#F2EFE6] transition-all inline-flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#616B47]" aria-hidden="true" />
            <span>Try Care Finder</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
