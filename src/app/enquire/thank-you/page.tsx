import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Thank You — Consultation Request Received',
  description:
    'Thank you for reaching out to Nutrition by Lovneet. Our care team will reply within one business day.',
  alternates: { canonical: '/enquire/thank-you' },
};

export default function EnquireThankYouPage() {
  return (
    <div className="relative isolate hero-glow py-16 sm:py-24">
      <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8">
        <div className="rounded-[28px] bg-[var(--surf)] border border-[var(--line)] p-8 sm:p-12 space-y-6">
          <div className="flex items-center gap-3 text-[var(--pri)]">
            <CheckCircle2 className="w-8 h-8 shrink-0" aria-hidden="true" />
            <p className="kick m-0">Request Confirmed</p>
          </div>

          <h1 className="text-[clamp(32px,4vw,46px)] font-light tracking-[-0.025em] leading-[1.08] text-[var(--ink)]">
            Thank you for <strong className="font-semibold">writing in.</strong>
          </h1>

          <p className="text-[17px] text-[var(--mut)] font-light leading-relaxed">
            Our care team reviews every message personally and replies within
            one business day via your preferred channel.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 min-h-[52px] px-7 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-[16px] font-medium transition-colors"
            >
              <span>Browse Programs</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 min-h-[52px] px-6 rounded-full border border-[var(--line)] bg-[var(--sunk)] hover:border-[var(--pri)] text-[16px] text-[var(--ink)] transition-colors"
            >
              <span>Return home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
