'use client';

import React, { Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowRight, CheckCircle2, MessageCircle, BookOpen, Utensils } from 'lucide-react';

function ThankYouContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get('ref') || 'MYD-CONFIRMED';
  const program = searchParams.get('program') || 'Personalized Care Program';
  const name = searchParams.get('name') || 'Friend';

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#EAE4D7] shadow-soft p-8 sm:p-12 text-center space-y-6">
      <div className="w-14 h-14 rounded-full bg-[#E4EBDD] text-[#233F16] mx-auto flex items-center justify-center">
        <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <p className="text-[10px] uppercase tracking-[0.22em] text-[#616B47] font-semibold">
          Thank You &bull; Reference {ref}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] font-normal">
          We&apos;ve received your enquiry, <span className="italic text-[#616B47]">{name}.</span>
        </h1>
      </div>

      <p className="text-sm text-[#5E6459] leading-relaxed">
        Our care coordinator has reserved your request for <strong>{program}</strong> and will reach out shortly via email and WhatsApp with your video consultation link.
      </p>

      <div className="bg-[#F2EFE6] rounded-2xl border border-[#E5E0D3] p-5 text-left space-y-2 text-xs text-[#2C3026]">
        <p className="font-semibold uppercase tracking-wider text-[10px] text-[#616B47]">
          While You Wait
        </p>
        <p>&bull; Keep any recent bloodwork or thyroid/hormone reports handy for your call.</p>
        <p>&bull; Explore our 5 complimentary eBooks or browse anti-inflammatory recipes.</p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a
          href="https://wa.me/919811000000"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-colors inline-flex items-center gap-2"
        >
          <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Message on WhatsApp</span>
        </a>

        <Link
          href="/learn#ebooks"
          className="px-6 py-3 rounded-full border border-[#D2CCBC] text-[#2C3026] text-xs font-semibold hover:bg-[#F2EFE6] transition-colors inline-flex items-center gap-1.5"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#616B47]" aria-hidden="true" />
          <span>Download 5 Free eBooks</span>
        </Link>

        <Link
          href="/recipes"
          className="px-5 py-3 rounded-full text-xs font-semibold text-[#616B47] hover:text-[#233F16] inline-flex items-center gap-1"
        >
          <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Browse Recipes</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <div className="bg-[#FBF9F4] py-16 lg:py-24 px-4">
      <Suspense fallback={<div className="text-center text-xs text-[#7A8073]">Loading confirmation...</div>}>
        <ThankYouContent />
      </Suspense>
    </div>
  );
}
