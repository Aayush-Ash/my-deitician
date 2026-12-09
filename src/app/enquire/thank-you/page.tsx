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
    <div className="bg-[#FAF8F3] py-16 sm:py-24">
      <div className="max-w-2xl mx-auto px-5 sm:px-8">
        <div className="rounded-[22px] bg-white border border-[#BFD6CC] p-8 sm:p-12 space-y-6 shadow-soft">
          <div className="flex items-center gap-3 text-[#197A6B]">
            <CheckCircle2 className="w-8 h-8 shrink-0" />
            <p className="eyebrow-tracked">Request Confirmed</p>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1C3358]">
            Thank you for writing in.
          </h1>

          <p className="text-base text-[#4B5E7B] font-light leading-relaxed">
            Our care team reviews every message personally and replies within
            one business day via your preferred channel.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/health-hubs"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#197A6B] text-white text-sm font-medium"
            >
              <span>Browse Health Hubs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#1C3358]/20 text-sm text-[#1C3358]"
            >
              <span>Return home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
