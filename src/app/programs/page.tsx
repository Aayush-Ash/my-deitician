import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, Info } from 'lucide-react';
import { ABOUT_FEES_COPY, PROGRAMS } from '@/data/programs';

export const metadata: Metadata = {
  title: 'Care Programs',
  description:
    'Explore six clinician-led nutrition programs by Lovneet Batra: Weight & Metabolic Health, Hormonal Health, Mothers & Mothers-to-be, Gut & Holistic Health, Skin & Hair, and Children’s Nutrition.',
  alternates: { canonical: '/programs' },
};

export default function ProgramsListingPage() {
  return (
    <div className="bg-[#FAF8F3] py-14 sm:py-18">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        {/* Header */}
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-3">
            <span className="eyebrow-hairline" />
            <p className="eyebrow-tracked">Care Programs</p>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1C3358] leading-tight">
            Personalized nutrition care,{' '}
            <span className="italic text-[#197A6B]">personally led.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#4B5E7B] font-light leading-relaxed">
            Six clinical areas of care led by Lovneet Batra and her senior team.
            No automated PDFs, fixed tiers, or rush-checkout walls.
          </p>
        </div>

        {/* About Fees Calm Transparency Strip (No prices or tiers) */}
        <div className="rounded-[22px] bg-[#DCEBE4] border border-[#BFD6CC] p-5 sm:p-6 flex items-start gap-3.5 text-[#0F3D35]">
          <Info className="w-5 h-5 shrink-0 mt-0.5 text-[#197A6B]" aria-hidden="true" />
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.2em] font-medium">
              About fees
            </p>
            <p className="text-sm sm:text-base font-light text-[#1C3358]">
              {ABOUT_FEES_COPY}
            </p>
          </div>
        </div>

        {/* 6 Care Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="rounded-[22px] bg-white border border-[#1C3358]/10 overflow-hidden shadow-card hover:shadow-soft transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 bg-[#E8EEF2] overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 text-[#1C3358] font-serif italic text-sm shadow-sm">
                    {program.roman}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <p className="eyebrow-tracked text-[10px]">
                    {program.categoryPill}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-[1.7rem] font-normal text-[#1C3358]">
                    {program.title}
                  </h2>
                  <p className="text-sm text-[#4B5E7B] font-light leading-relaxed">
                    {program.shortDesc}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#1C3358]/10 flex flex-col gap-2.5">
                <Link
                  href={`/programs/${program.slug}`}
                  className="inline-flex items-center justify-between py-2 text-sm font-medium text-[#197A6B] hover:text-[#0F3D35]"
                >
                  <span>See what&apos;s included</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/enquire?program=${encodeURIComponent(program.slug)}`}
                  className="w-full py-2.5 px-4 rounded-full bg-[#1C3358] text-white text-center text-xs font-medium hover:bg-[#0F3D35] transition-colors"
                >
                  Enquire about this program
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Care Finder Strip */}
        <div className="dark-band rounded-[22px] p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="eyebrow-tracked text-[#C6A24A]">Care Finder</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-white">
              Unsure which program matches what you&apos;re feeling?
            </h2>
            <p className="text-sm text-[#FAF8F3]/80 font-light">
              Answer three quick taps and receive a tailored starting point.
            </p>
          </div>
          <Link
            href="/care-finder"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] shrink-0"
          >
            <span>Start the Care Finder</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
