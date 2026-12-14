'use client';

import React from 'react';
import Link from 'next/link';
import { MessageCircle, RefreshCw, WifiOff } from 'lucide-react';

export default function OfflinePage() {
  return (
    <div className="relative isolate hero-glow py-20 sm:py-28">
      <div className="relative z-10 max-w-xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <div className="w-14 h-14 rounded-full bg-[var(--careT)] border border-[var(--line)] text-[var(--goldK)] mx-auto flex items-center justify-center">
          <WifiOff className="w-6 h-6" aria-hidden="true" />
        </div>

        <h1 className="text-[clamp(34px,4.5vw,48px)] font-light tracking-[-0.025em] text-[var(--ink)]">
          You&apos;re <strong className="font-semibold">offline.</strong>
        </h1>

        <p className="text-[17px] text-[var(--mut)] font-light leading-relaxed">
          Your form is saved on this device and won&apos;t be lost. Reconnect to
          send your request, or reach Lovneet&apos;s care team directly on
          WhatsApp once mobile data returns.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-3 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-sm font-medium inline-flex items-center gap-2 cursor-pointer transition-colors"
          >
            <RefreshCw className="w-4 h-4" aria-hidden="true" />
            <span>Retry connection</span>
          </button>
          <Link
            href="/enquire"
            className="px-6 py-3 rounded-full border border-[var(--line)] bg-[var(--surf)] hover:border-[var(--pri)] text-sm text-[var(--ink)] transition-colors"
          >
            Return to Enquire
          </Link>
          <a
            href="https://wa.me/919811000000"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border border-[var(--pri)] text-[var(--pri)] hover:bg-[var(--pri)] hover:text-[var(--on)] text-sm font-medium inline-flex items-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
