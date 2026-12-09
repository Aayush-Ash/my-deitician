import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

export const FounderNoteSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#FAF8F3]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Portrait Image */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-[22px] overflow-hidden border border-[#1C3358]/10 shadow-soft bg-[#E8EEF2]">
              <Image
                src="/images/cropped/note-lovneet.png"
                alt="Lovneet Batra in consultation studio"
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Warm Cream Quote Card (#EFE6C8) */}
          <div className="lg:col-span-7">
            <div className="rounded-[22px] bg-[#EFE6C8] border border-[#C6A24A]/35 p-7 sm:p-10 lg:p-12 space-y-6 shadow-card">
              <div className="flex items-center gap-3">
                <span className="eyebrow-hairline" />
                <p className="eyebrow-tracked text-[#6D5A28]">
                  In Lovneet&apos;s Words
                </p>
              </div>

              <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[2.15rem] leading-[1.32] font-light text-[#1C3358]">
                &ldquo;Food should never feel like a spreadsheet or a punishment.
                When medical science respects the quiet wisdom of an Indian
                kitchen, healing stops being temporary.&rdquo;
              </blockquote>

              {/* Single Script Signature instance */}
              <div className="pt-1">
                <p className="font-script text-3xl text-[#197A6B] leading-none">
                  Lovneet Batra
                </p>
                <p className="text-xs text-[#4B5E7B] mt-1">
                  Founder &amp; Lead Clinical Nutritionist
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3.5 py-1.5 rounded-full bg-white/80 border border-[#1C3358]/10 text-xs text-[#1C3358]">
                  Author · 50 Desi Super Drinks
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/80 border border-[#1C3358]/10 text-xs text-[#1C3358]">
                  14+ Years Clinical Practice
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white/80 border border-[#1C3358]/10 text-xs text-[#1C3358]">
                  India &amp; Global Online Care
                </span>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#0F3D35] hover:text-[#197A6B] transition-colors"
                >
                  <span>Read Lovneet&apos;s story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
