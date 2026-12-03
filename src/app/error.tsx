'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw, ArrowRight } from 'lucide-react';

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-[#FBF9F4] py-20 px-4 flex items-center justify-center">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-[#EAE4D7] p-8 sm:p-12 text-center shadow-soft space-y-6">
        <div className="w-12 h-12 rounded-full bg-[#EFECE2] border border-[#DFD9C9] mx-auto flex items-center justify-center text-[#616B47]">
          <AlertTriangle className="w-5 h-5" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#7A8073] font-semibold">
            Unexpected Error
          </p>
          <h1 className="font-serif text-4xl text-[#2C3026]">
            Something went <span className="italic text-[#616B47]">unexpectedly wrong.</span>
          </h1>
        </div>

        <p className="text-xs sm:text-sm text-[#5E6459] leading-relaxed">
          We ran into a temporary issue loading this page. Try refreshing, or head straight to our enquiry desk.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="px-7 py-3 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] inline-flex items-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/enquire"
            className="px-6 py-3 rounded-full border border-[#D2CCBC] text-[#2C3026] text-xs font-semibold hover:bg-[#F2EFE6] inline-flex items-center gap-1.5"
          >
            <span>Enquire Directly</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
