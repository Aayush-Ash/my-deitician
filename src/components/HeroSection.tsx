'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, User, Star, Heart, Share2, Check } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface HeroSectionProps {
  onBookConsultation: () => void;
  onExplorePrograms: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookConsultation,
  onExplorePrograms,
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'Nutrition by Lovneet — Science. Soul. Sustainable Wellness.',
      text: 'Science-backed nutrition rooted in Indian wisdom to help you feel better, inside out.',
      url: window.location.href,
    };

    trackEvent('social_share', { location: 'hero' });

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="w-full bg-[#FBF9F4] pt-7 pb-12 lg:pt-12 lg:pb-16"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        {/*
          Responsive Grid:
          - Mobile (< lg): Top row has Headline on left (col-span-7) & Portrait at TOP RIGHT (col-span-5).
            Below them, Subtitle + CTAs + Stats span full width (col-span-12).
          - Desktop (lg+): Left column has Headline + Subtitle/CTAs/Stats (col-span-6),
            Right column spans 2 rows with the full portrait (col-span-6 row-span-2).
        */}
        <div className="grid grid-cols-12 gap-x-4 gap-y-5 lg:gap-x-12 lg:gap-y-6 items-start lg:items-center">
          {/* Block 1: Eyebrow & Headline (Top Left on mobile & desktop) */}
          <div className="col-span-7 lg:col-span-6 lg:self-end space-y-3 sm:space-y-5">
            <p className="text-[9px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#666B5F] font-medium leading-snug">
              Clinical Nutritionist &bull; Author &bull; Mother
            </p>

            <h1
              id="hero-heading"
              className="font-serif text-[32px] sm:text-5xl lg:text-6xl xl:text-[68px] font-normal text-[#2C3026] leading-[1.04] tracking-tight"
            >
              Heal your <br />
              relationship <br />
              <span className="italic text-[#616B47]">with food.</span>
            </h1>
          </div>

          {/* Block 2: Hero Portrait (TOP RIGHT on mobile, full right column on desktop) */}
          <div className="col-span-5 lg:col-span-6 lg:row-span-2 flex justify-end">
            <div className="relative w-full max-w-[200px] sm:max-w-[300px] lg:max-w-[606px] rounded-2xl sm:rounded-[28px] overflow-hidden shadow-soft border border-[#EAE4D7]">
              <Image
                src="/images/cropped/hero-lovneet.png"
                alt="Clinical Nutritionist Lovneet Batra in a white lab coat alongside fresh green vegetables, lemons, and nutrition books"
                width={606}
                height={700}
                priority
                sizes="(max-width: 640px) 42vw, (max-width: 1024px) 40vw, 606px"
                className="w-full h-auto object-cover object-top block"
              />
            </div>
          </div>

          {/* Block 3: Subtitle, Clear CTAs & 3 Stat Dividers */}
          <div className="col-span-12 lg:col-span-6 lg:self-start space-y-6">
            <p className="text-sm sm:text-base lg:text-lg text-[#5E6459] max-w-md leading-relaxed font-normal">
              Science-backed nutrition rooted in Indian wisdom to help you feel better, inside out.
            </p>

            {/* Clear Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  trackEvent('book_consultation', { source: 'hero_cta' });
                  onBookConsultation();
                }}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-[#1F441E] text-white text-[11px] font-semibold uppercase tracking-[0.13em] hover:bg-[#163115] hover:shadow-lg active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] focus-visible:ring-offset-2"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExplorePrograms}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full bg-transparent text-[#2C3026] border border-[#D2CCBC] text-[11px] font-semibold uppercase tracking-[0.13em] hover:bg-[#F2EFE6] hover:border-[#ABA390] active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16]"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleShare}
                aria-label="Share this page"
                title="Share page"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-full border border-[#E4DFD2] text-[#5E6459] hover:text-[#233F16] hover:bg-[#F2EFE6] text-[11px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1F441E]" aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Share</span>
                  </>
                )}
              </button>
            </div>

            {/* 3 Stat Blocks with Vertical Hairlines */}
            <div className="pt-3 grid grid-cols-3 gap-3 sm:gap-6 max-w-lg">
              <div className="pr-2 sm:pr-5 border-r border-[#E4DFD2] space-y-1.5">
                <User className="w-3.5 h-3.5 text-[#7A8073] stroke-[1.6]" aria-hidden="true" />
                <p className="font-serif text-2xl sm:text-[28px] text-[#2C3026] leading-none">
                  10K+
                </p>
                <p className="text-[9px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#666B5F] leading-snug font-medium">
                  Clients <br />Transformed
                </p>
              </div>

              <div className="pr-2 sm:pr-5 border-r border-[#E4DFD2] space-y-1.5">
                <Star className="w-3.5 h-3.5 text-[#7A8073] stroke-[1.6]" aria-hidden="true" />
                <p className="font-serif text-2xl sm:text-[28px] text-[#2C3026] leading-none">
                  14+
                </p>
                <p className="text-[9px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#666B5F] leading-snug font-medium">
                  Years of <br />Experience
                </p>
              </div>

              <div className="space-y-1.5">
                <Heart className="w-3.5 h-3.5 text-[#7A8073] stroke-[1.6]" aria-hidden="true" />
                <p className="font-serif text-2xl sm:text-[28px] text-[#2C3026] leading-none">
                  100%
                </p>
                <p className="text-[9px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#666B5F] leading-snug font-medium">
                  Holistic &amp; <br />Individualized Care
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
