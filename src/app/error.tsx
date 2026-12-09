'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { MessageCircle, RefreshCw } from 'lucide-react';

export default function GlobalErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="bg-[#FAF8F3] py-20 sm:py-28">
      <div className="max-w-xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <p className="eyebrow-tracked mx-auto">Unexpected Issue</p>
        <h1 className="font-serif text-4xl font-light text-[#1C3358]">
          Something went wrong on our side.
        </h1>
        <p className="text-base text-[#4B5E7B] font-light leading-relaxed">
          Please try refreshing this view. If you were requesting a
          consultation, you can also reach our care team directly on WhatsApp.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-3 rounded-full bg-[#197A6B] text-white text-sm font-medium inline-flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try again</span>
          </button>
          <a
            href="https://wa.me/919811000000"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border border-[#197A6B] text-[#197A6B] text-sm font-medium inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp care team</span>
          </a>
          <Link
            href="/"
            className="px-6 py-3 rounded-full border border-[#1C3358]/20 bg-white text-sm text-[#1C3358]"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
