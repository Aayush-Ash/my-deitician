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
    <div className="relative isolate hero-glow py-20 sm:py-28">
      <div className="relative z-10 max-w-xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <p className="kick mx-auto">Unexpected Issue</p>
        <h1 className="text-[clamp(32px,4.5vw,46px)] font-light tracking-[-0.025em] text-[var(--ink)]">
          Something went <strong className="font-semibold">wrong on our side.</strong>
        </h1>
        <p className="text-[17px] text-[var(--mut)] font-light leading-relaxed">
          Please try refreshing this view. If you were requesting a
          consultation, you can also reach our care team directly on WhatsApp.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-3 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-sm font-medium inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Try again</span>
          </button>
          <a
            href="https://wa.me/919811000000"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border border-[var(--pri)] text-[var(--pri)] hover:bg-[var(--pri)] hover:text-[var(--on)] text-sm font-medium inline-flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp care team</span>
          </a>
          <Link
            href="/"
            className="px-6 py-3 rounded-full border border-[var(--line)] bg-[var(--surf)] hover:border-[var(--pri)] text-sm text-[var(--ink)] transition-colors"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}
