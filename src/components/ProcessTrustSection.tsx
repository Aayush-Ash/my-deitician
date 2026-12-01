'use client';

import React from 'react';
import { MessageCircle, FileText, Heart, ArrowRight, Sprout, BookOpen, FlaskConical } from 'lucide-react';

interface ProcessTrustSectionProps {
  onOpenBooking: () => void;
}

const PROCESS_STEPS = [
  {
    num: '1',
    title: 'Discovery Call',
    desc: 'We begin by understanding your lifestyle, habits, health history and goals in depth.',
    icon: MessageCircle,
  },
  {
    num: '2',
    title: 'Personalized Protocol',
    desc: 'A custom nutrition, hormone support and wellness strategy designed just for you.',
    icon: FileText,
  },
  {
    num: '3',
    title: 'Guided Transformation',
    desc: 'Ongoing expert guidance, accountability and support for real, lasting change.',
    icon: Heart,
  },
];

export const ProcessTrustSection: React.FC<ProcessTrustSectionProps> = ({
  onOpenBooking,
}) => {
  return (
    <section id="the-process" className="w-full bg-[#F7F4EC] pt-16 pb-20">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* THE PROCESS Heading */}
        <div className="text-center max-w-xl mx-auto space-y-3 mb-14">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            The Process
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="w-10 h-[1px] bg-[#D8D2C2]" />
            <span className="text-[9px] text-[#7A8073]">&#9660;</span>
            <span className="w-10 h-[1px] bg-[#D8D2C2]" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#2C3026] font-normal">
            Your path for your <span className="italic">renewal.</span>
          </h2>
        </div>

        {/* 3 Horizontal Steps with Dotted Connector */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {/* Desktop dotted connector line */}
          <div className="hidden md:block absolute top-8 left-[18%] right-[18%] border-t border-dashed border-[#D4CEBE] pointer-events-none" />

          {PROCESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative flex flex-col items-center text-center space-y-4 z-10"
              >
                <div className="relative w-16 h-16 rounded-full bg-white border border-[#EAE4D7] shadow-card flex items-center justify-center text-[#7A8073]">
                  <Icon className="w-5 h-5 stroke-[1.6]" />
                  <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#233F16] text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                    {step.num}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-medium text-[#2C3026]">
                  {step.title}
                </h3>

                <p className="text-xs text-[#666B5F] leading-relaxed max-w-[240px]">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Deep Forest Green Trust Banner */}
        <div className="rounded-[28px] bg-gradient-to-br from-[#233E18] via-[#2C4B1E] to-[#1C3313] text-white px-7 py-10 sm:px-12 sm:py-12 shadow-lift relative overflow-hidden">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Statement */}
            <div className="lg:col-span-4 space-y-4">
              <h3 className="font-serif text-3xl sm:text-[34px] leading-[1.12] font-normal text-[#FAF7F0]">
                Trusted by thousands seeking sustainable healing.
              </h3>
              <div className="w-8 h-[1px] bg-white/30" />
            </div>

            {/* Center Stat Blocks */}
            <div className="lg:col-span-5 space-y-6">
              <div className="grid grid-cols-2 gap-6 text-center">
                <div className="space-y-1.5">
                  <Sprout className="w-4 h-4 mx-auto text-[#B8C7A8] stroke-[1.6]" />
                  <p className="font-serif text-2xl sm:text-3xl text-[#FAF7F0]">
                    1000+
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-[#C8D4BC]">
                    Transformations <br />and Counting
                  </p>
                </div>

                <div className="space-y-1.5">
                  <BookOpen className="w-4 h-4 mx-auto text-[#B8C7A8] stroke-[1.6]" />
                  <p className="font-serif text-2xl sm:text-3xl text-[#FAF7F0]">
                    14+
                  </p>
                  <p className="text-[9px] uppercase tracking-[0.16em] text-[#C8D4BC]">
                    Years <br />of Experience
                  </p>
                </div>
              </div>

              <div className="text-center space-y-1.5 pt-1">
                <FlaskConical className="w-4 h-4 mx-auto text-[#B8C7A8] stroke-[1.6]" />
                <p className="font-serif text-2xl text-[#FAF7F0]">
                  Science-backed Care
                </p>
                <p className="text-[9px] uppercase tracking-[0.16em] text-[#C8D4BC]">
                  Rooted in Evidence <br />and Expertise
                </p>
              </div>
            </div>

            {/* Right White Pill CTA */}
            <div className="lg:col-span-3 flex flex-col items-start lg:items-end space-y-3">
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white text-[#233F16] text-xs font-semibold hover:bg-[#F7F4EC] hover:shadow-lg active:scale-[0.98] transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Book Your Consultation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <p className="text-[10px] text-[#C8D4BC] lg:text-right leading-snug">
                Personal care. Real results. <br />A better you, for life.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
