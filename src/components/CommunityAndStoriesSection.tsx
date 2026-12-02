'use client';

import React from 'react';
import { ArrowRight, Sprout } from 'lucide-react';
import { TESTIMONIALS } from '@/data/testimonials';

interface CommunityAndStoriesSectionProps {
  onOpenBooking: () => void;
  onOpenQuiz: () => void;
}

export const CommunityAndStoriesSection: React.FC<CommunityAndStoriesSectionProps> = ({
  onOpenBooking,
  onOpenQuiz,
}) => {
  return (
    <section id="community-stories" className="w-full bg-[#F7F4EC] py-16">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* 1. Community Mosaic + Botanical Real Change Card */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left Photo Collage matching Html -> Body-2.png */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3.5">
              <div className="col-span-6 rounded-2xl overflow-hidden bg-[#E5E0D3]">
                <img
                  src="/images/cropped/comm-1.png"
                  alt="Lovneet Batra speaking at a Pinkathon and Prevention wellness community event"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="col-span-6 grid grid-rows-2 gap-3.5">
                <div className="rounded-2xl overflow-hidden bg-[#E5E0D3]">
                  <img
                    src="/images/cropped/comm-2.png"
                    alt="Lovneet Batra hosting an interactive nutrition seminar"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden bg-[#E5E0D3]">
                  <img
                    src="/images/cropped/comm-3.png"
                    alt="Clients and families celebrating their health journey with Lovneet Batra"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Botanical "Real people. Real stories. Real change." Card */}
            <div className="lg:col-span-6 rounded-2xl bg-[#E1DFD2] border border-[#D8D4C5] overflow-hidden flex flex-col justify-between">
              <div className="p-8 sm:p-10 pb-5 space-y-4">
                <Sprout className="w-4 h-4 text-[#616B47]" />
                <h3 className="font-serif text-3xl sm:text-4xl text-[#2C3026] leading-[1.1]">
                  Real people. <br />
                  <span className="italic">Real stories.</span> <br />
                  Real change.
                </h3>
                <p className="text-xs sm:text-sm text-[#5E6459] leading-relaxed max-w-sm">
                  Every plan I create is as unique as the person I&apos;m guiding. Because true wellness isn&apos;t one-size-fits-all.
                </p>
              </div>

              <img
                src="/images/cropped/comm-botanical.png"
                alt="Hand-drawn botanical herbs, citrus, and pomegranate line illustration"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>
          </div>

          {/* Bottom Quote & Signature Bar */}
          <div className="mt-4 bg-[#EAE7DC] border border-[#E0DCCD] rounded-xl px-6 py-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-6 flex items-center gap-3.5 md:border-r md:border-[#D4CFC0] md:pr-6">
              <span className="w-7 h-7 rounded-full bg-[#3A4D27] text-white flex items-center justify-center shrink-0">
                <Sprout className="w-3.5 h-3.5" />
              </span>
              <p className="text-[11px] text-[#5E6459] leading-relaxed">
                My deepest purpose is to help you feel good in your body, calm in your mind and confident in your choices &ndash; every single day.
              </p>
            </div>
            <div className="md:col-span-6 text-center">
              <span className="font-serif italic text-base text-[#4B5435]">
                One purpose. You. &hearts;
              </span>
            </div>
          </div>
        </div>

        {/* 2. Recognized. Respected. Recommended. */}
        <div className="space-y-10">
          <div className="text-center space-y-2">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
              Featured In
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2C3026] font-normal">
              Recognized. Respected. Recommended.
            </h2>
            <p className="text-xs text-[#666B5F] max-w-md mx-auto">
              Lovneet&apos;s expert insights and nutrition philosophy have been featured in leading media platforms across the country.
            </p>
          </div>

          {/* Two Large Sand Cards: Founder Story + Book */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Card: Founder Story */}
            <div className="lg:col-span-6 rounded-[28px] bg-[#F2EFE6] border border-[#E8E2D4] p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A8073] font-semibold">
                  Founder Story
                </p>
                <h3 className="font-serif text-3xl text-[#2C3026] leading-tight">
                  A journey rooted in <br />
                  <span className="italic">purpose</span> and <span className="italic">care.</span>
                </h3>
                <p className="text-xs text-[#5E6459] leading-relaxed">
                  Lovneet Batra&apos;s journey began with a simple belief&mdash;that real healing happens when nutrition is personalized, sustainable, and built on understanding, not restriction.
                </p>
                <p className="text-xs text-[#5E6459] leading-relaxed">
                  From helping one person at a time to becoming a trusted name in holistic nutrition, her mission remains the same: to transform lives through science, empathy, and real food.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-full max-w-[270px] rounded-2xl overflow-hidden shadow-card">
                  <img
                    src="/images/cropped/story-lovneet.png"
                    alt="Clinical Nutritionist Lovneet Batra seated with fresh salads and green smoothies"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </div>
                <div>
                  <p className="font-serif text-xl text-[#2C3026]">Lovneet Batra</p>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-[#5E6459] font-bold">
                    Clinical Nutritionist &amp; Founder
                  </p>
                  <p className="text-[10px] text-[#7A8073]">Nutrition by Lovneet</p>
                </div>
              </div>
            </div>

            {/* Right Card: My Book (50 desi super drinks) */}
            <div className="lg:col-span-6 rounded-[28px] bg-[#F2EFE6] border border-[#E8E2D4] p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-1 text-center">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#7A8073] font-semibold">
                  My Book
                </p>
                <h3 className="font-serif text-3xl text-[#2C3026] leading-tight">
                  50 desi <br /> super <br /> drinks
                </h3>
              </div>

              <div className="max-w-[340px] mx-auto rounded-2xl overflow-hidden shadow-soft">
                <img
                  src="/images/cropped/book-drinks.png"
                  alt="50 Desi Super Drinks book by Lovneet Batra photographed on textured linen"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>

              <div className="space-y-4 max-w-xs mx-auto text-center sm:text-left">
                <p className="text-xs text-[#5E6459] leading-relaxed">
                  A practical guide to building a healthy relationship with food, your body, and yourself.
                </p>
                <button
                  onClick={onOpenQuiz}
                  className="px-6 py-3 rounded-full bg-[#1F441E] text-white text-[11px] font-semibold hover:bg-[#163115] transition-colors inline-flex items-center gap-2"
                >
                  <span>Explore the Book</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 3-Column Endorsement Quote Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[#EAE4D7] p-5 flex flex-col justify-between gap-4 shadow-card hover:shadow-soft transition-shadow"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2 flex-1">
                    <span className="font-serif text-2xl text-[#D2CCBC] leading-none block">&ldquo;&rdquo;</span>
                    <p className="text-[8px] uppercase tracking-[0.16em] text-[#8E9386] font-semibold">
                      {item.tag}
                    </p>
                    <p className="font-serif text-lg text-[#2C3026] leading-snug">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <img
                    src={item.avatar}
                    alt={`${item.name} — ${item.role}`}
                    loading="lazy"
                    decoding="async"
                    className="w-24 h-32 rounded-xl object-cover shrink-0 border border-[#EAE4D7]"
                  />
                </div>

                <div className="pt-2 border-t border-[#F2EFE6] flex items-center gap-2 text-[10px] text-[#7A8073]">
                  <span className="w-4 h-4 rounded-full bg-[#F2EFE6] flex items-center justify-center text-[#616B47]">
                    &#10003;
                  </span>
                  <span>{item.role}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Full-width Dark Olive Endorsement Strip */}
          <div className="rounded-xl bg-[#243E1A] text-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-soft">
            <p className="font-serif text-base sm:text-lg text-[#F2EFE6]">
              Trusted by celebrities, professionals and families seeking sustainable wellness.
            </p>
            <button
              onClick={onOpenBooking}
              className="shrink-0 px-5 py-2.5 rounded-full bg-white text-[#233F16] text-[11px] font-semibold hover:bg-[#F7F4EC] transition-colors inline-flex items-center gap-1.5"
            >
              <span>Begin Your Wellness Journey</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
