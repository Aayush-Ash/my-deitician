'use client';

import React from 'react';
import { Sprout, Users, Layers, Heart } from 'lucide-react';

export const FounderNoteSection: React.FC = () => {
  return (
    <section id="founder-note" className="w-full bg-[#FBF9F4] py-16 lg:py-20 border-t border-[#ECE7DA]">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Centered Eyebrow */}
        <div className="text-center mb-10 space-y-1.5">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            A Note From
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C3026] font-normal leading-tight">
            Nutritionist Lovneet <br /> Batra
          </h2>
        </div>

        {/* Hairline left divider with leaf */}
        <div className="flex items-center gap-2 mb-8">
          <span className="w-10 h-[1px] bg-[#DFD9C9]" />
          <Sprout className="w-3.5 h-3.5 text-[#616B47]" />
          <span className="w-10 h-[1px] bg-[#DFD9C9]" />
        </div>

        {/* Two-Column Editorial Note & Arched Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5">
            <h3 className="font-serif text-3xl sm:text-[42px] leading-[1.1] text-[#2C3026] font-normal">
              Food can heal. <br />
              <span className="italic text-[#2C3026]">So can choices.</span>
            </h3>

            <p className="text-sm text-[#5E6459] leading-relaxed">
              My mission is simple &ndash; to help you build a positive, balanced relationship with food that feels nourishing rather than restrictive. I believe in realistic wellness that fits your real life, not a perfect version of it.
            </p>

            <p className="text-sm text-[#5E6459] leading-relaxed">
              Together, we&apos;ll move beyond temporary fixes and create long-lasting habits that support your body, mind and goals. With personalized guidance and the right tools, you can feel energetic, confident and truly in control of your health.
            </p>

            <div className="pt-3">
              <p className="font-script text-3xl text-[#2C3026]">
                Lovneet Batra <span className="text-sm align-middle">&hearts;</span>
              </p>
              <p className="text-[9px] uppercase tracking-[0.18em] text-[#2C3026] mt-1 font-bold">
                Clinical Nutritionist
              </p>
              <p className="text-[9px] uppercase tracking-[0.16em] text-[#7A8073] mt-0.5">
                Speaker &bull; Author &bull; Wellness Mentor
              </p>
            </div>
          </div>

          {/* Right Arched Portrait (already includes overlapping dark olive quote box) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px]">
              <img
                src="/images/cropped/note-lovneet.png"
                alt="Arched portrait of Nutritionist Lovneet Batra with quote: Nutrition is not about perfection"
                loading="lazy"
                decoding="async"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>

        {/* Bottom 4-Column White Trust Strip Card matching Html -> Body-2.png */}
        <div className="mt-10 bg-white rounded-2xl border border-[#EAE4D7] shadow-card py-6 px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="space-y-1 md:border-r md:border-[#EFECE2]">
            <Sprout className="w-3.5 h-3.5 mx-auto text-[#616B47]" />
            <p className="font-serif text-xl text-[#2C3026]">15+</p>
            <p className="text-[8px] uppercase tracking-[0.16em] text-[#7A8073]">
              Years <br /> of Experience
            </p>
          </div>

          <div className="space-y-1 md:border-r md:border-[#EFECE2]">
            <Users className="w-3.5 h-3.5 mx-auto text-[#4B688A]" />
            <p className="font-serif text-xl text-[#2C3026]">1000+</p>
            <p className="text-[8px] uppercase tracking-[0.16em] text-[#7A8073]">
              Lives <br /> Transformed
            </p>
          </div>

          <div className="space-y-1 md:border-r md:border-[#EFECE2]">
            <Layers className="w-3.5 h-3.5 mx-auto text-[#5E6459]" />
            <p className="font-serif text-lg text-[#2C3026]">Evidence-Based</p>
            <p className="text-[8px] uppercase tracking-[0.16em] text-[#7A8073]">
              Approach
            </p>
          </div>

          <div className="space-y-1">
            <Heart className="w-3.5 h-3.5 mx-auto text-[#B54B4B] fill-[#B54B4B]" />
            <p className="font-serif text-lg text-[#2C3026]">Personalized</p>
            <p className="text-[8px] uppercase tracking-[0.16em] text-[#7A8073]">
              Wellness
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
