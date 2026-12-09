'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Play, X } from 'lucide-react';

const STATS = [
  { value: '14+ yrs', label: 'Clinical practice' },
  { value: '10,000+', label: 'Clients worldwide' },
  { value: '100%', label: 'Real-food plans' },
];

const DISCIPLINES = [
  'PCOS & Hormones',
  'Thyroid Care',
  'Gut Health',
  'Metabolic Weight',
  'Motherhood & Kids',
];

export const HeroSection: React.FC = () => {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <section className="relative overflow-hidden bg-[#FAF8F3] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:py-16">
      {/* Soft Mist / Sage ambient gradient accents matching Hi-Fi spec */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#DCEBE4]/60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#E8EEF2]/80 blur-3xl"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Left Copy Column: col-span-7 on mobile next to top-right portrait */}
          <div className="col-span-7 lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3">
              <span className="eyebrow-hairline hidden sm:inline-block" />
              <p className="eyebrow-tracked text-[10px] sm:text-[11px] leading-relaxed">
                Lovneet Batra · Clinical Nutritionist
              </p>
            </div>

            <h1 className="font-serif text-[2rem] leading-[1.06] sm:text-5xl lg:text-[4.1rem] lg:leading-[1.03] font-light text-[#1C3358]">
              Clinical nutrition, <br />
              <span className="italic text-[#197A6B]">personally</span> led.
            </h1>

            {/* Subtitle, CTAs & stats flow smoothly across full width on xs, inline on lg+ */}
            <div className="hidden lg:block space-y-7 pt-1">
              <p className="text-lg text-[#4B5E7B] font-light max-w-xl leading-relaxed">
                Rooted in medical science. Built around real Indian food. Every
                plan begins with listening to your life, labs, and kitchen.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/enquire"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors shadow-sm"
                >
                  <span>Request a consultation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/care-finder"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#1C3358]/20 bg-white/80 text-[#1C3358] text-sm font-normal hover:border-[#197A6B] hover:text-[#197A6B] transition-colors"
                >
                  <span>Not sure where to start?</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 max-w-xl pt-2">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[22px] bg-white/85 border border-[#1C3358]/10 px-4 py-3.5 shadow-card"
                  >
                    <p className="font-serif text-2xl font-normal text-[#1C3358]">
                      {stat.value}
                    </p>
                    <p className="text-xs text-[#4B5E7B] font-light mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Portrait Card: top-right on mobile (col-span-5), dark botanical-navy card on desktop */}
          <div className="col-span-5 lg:col-span-5">
            <div className="relative rounded-[22px] overflow-hidden dark-band p-2 sm:p-3 shadow-lift">
              <div className="relative aspect-[4/5] rounded-[18px] overflow-hidden bg-[#144D43]">
                <Image
                  src="/images/cropped/hero-lovneet.png"
                  alt="Clinical nutritionist Lovneet Batra smiling in white clinical coat with fresh whole greens"
                  fill
                  priority
                  sizes="(max-width: 1024px) 42vw, 480px"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0F3D35]/90 via-transparent to-transparent"
                />

                {/* Video introduction pill */}
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  aria-label="Watch Lovneet clinic introduction video"
                  className="hidden sm:inline-flex absolute top-3 right-3 items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 text-[#1C3358] text-[11px] font-medium hover:bg-white transition-colors shadow-sm"
                >
                  <Play className="w-3 h-3 fill-current text-[#197A6B]" />
                  <span>Clinic film</span>
                </button>

                {/* Discipline strip overlaid quietly on dark base */}
                <div className="hidden sm:block absolute bottom-3 left-3 right-3 rounded-2xl glass-dark px-4 py-3 text-[#FAF8F3]">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6A24A] mb-1.5">
                    Specializing In
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {DISCIPLINES.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-white/90 font-light"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Subtitle, Dual CTAs & Stacked Stat Pills (< lg) */}
          <div className="col-span-12 lg:hidden space-y-5 pt-1">
            <p className="text-base text-[#4B5E7B] font-light leading-relaxed">
              Rooted in medical science. Built around real Indian food. Every
              plan begins with listening to your life, labs, and kitchen.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/enquire"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors"
              >
                <span>Request a consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/care-finder"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#1C3358]/20 bg-white text-[#1C3358] text-sm font-normal"
              >
                <span>Not sure where to start?</span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white border border-[#1C3358]/10 px-3 py-3 text-center shadow-card"
                >
                  <p className="font-serif text-lg font-normal text-[#1C3358]">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-[#4B5E7B] leading-tight mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Optional Lightbox Video Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Clinical nutrition approach film"
          className="fixed inset-0 z-50 bg-[#1C3358]/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="relative w-full max-w-2xl rounded-[22px] overflow-hidden bg-[#0F3D35] border border-white/20 shadow-lift">
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video dialog"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white text-[#1C3358] inline-flex items-center justify-center shadow"
            >
              <X className="w-4 h-4" />
            </button>
            <video
              controls
              autoPlay
              muted
              playsInline
              poster="/images/hero-salad-poster.png"
              className="w-full aspect-video object-cover"
            >
              <source src="/videos/hero-salad-loop.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      )}
    </section>
  );
};
