import type { Metadata } from 'next';
import Link from 'next/link';
import { WifiOff, ArrowRight, RefreshCw } from 'lucide-react';

export const metadata: Metadata = {
  title: 'You Are Offline',
  description: 'Offline connection notice for Nutrition by Lovneet.',
};

export default function OfflinePage() {
  return (
    <div className="bg-[#FBF9F4] py-20 px-4 flex items-center justify-center">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-[#EAE4D7] p-8 sm:p-12 text-center shadow-soft space-y-6">
        <div className="w-12 h-12 rounded-full bg-[#EFECE2] border border-[#DFD9C9] mx-auto flex items-center justify-center text-[#616B47]">
          <WifiOff className="w-5 h-5" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A8073] font-semibold">
            Connection Offline
          </p>
          <h1 className="font-serif text-4xl text-[#2C3026]">
            It looks like you&apos;re <span className="italic text-[#616B47]">offline.</span>
          </h1>
        </div>

        <p className="text-xs sm:text-sm text-[#5E6459] leading-relaxed">
          Please check your internet connection to view consultation slots, submit your enquiry, or stream recipe videos.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-7 py-3 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] inline-flex items-center gap-2"
          >
            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Retry Home</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
