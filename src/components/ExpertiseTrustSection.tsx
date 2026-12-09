import React from 'react';
import { Award, BookOpen, GraduationCap, Mic } from 'lucide-react';

const PATCHES = [
  {
    id: 'award',
    title: 'Award-winning',
    body: 'Times of India Health Honors · Best Clinical Nutritionist & Hormonal Wellness Leader.',
    icon: Award,
  },
  {
    id: 'qualified',
    title: 'Clinically qualified',
    body: 'M.Sc. Food & Nutrition (University of Delhi) · Registered Clinical Nutritionist (15+ years).',
    icon: GraduationCap,
  },
  {
    id: 'book',
    title: 'Published author',
    body: '50 Desi Super Drinks: traditional Indian drinks, explained by a clinician.',
    icon: BookOpen,
  },
  {
    id: 'press',
    title: 'Featured in',
    body: 'Vogue India · Femina · Forbes India · Hindustan Times · India Today · The Ranveer Show',
    icon: Mic,
  },
];

export const ExpertiseTrustSection: React.FC = () => {
  return (
    <section
      aria-labelledby="th"
      className="bg-[#195A5F] text-[#F3EDE6] py-[clamp(40px,5vw,64px)]"
    >
      <div className="max-w-[1240px] mx-auto px-[max(5vw,16px)]">
        <div className="flex flex-wrap justify-between items-end gap-x-10 gap-y-3 mb-7">
          <h2
            id="th"
            className="text-[clamp(30px,3.4vw,42px)] font-light tracking-[-0.03em] leading-[1.04]"
          >
            Expertise you can check.
          </h2>
          <p className="max-w-[28em] text-[#F3EDE6]/80">
            Recognised in her field, trusted by the press, and in clinical
            practice for over 15 years.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PATCHES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex flex-col gap-2.5 p-[22px] rounded-[22px] bg-[#F3EDE6]/[0.07] border border-[#F3EDE6]/[0.16]"
              >
                <span
                  aria-hidden="true"
                  className="w-12 h-12 rounded-full bg-[#12B8B0] text-[#05201F] flex items-center justify-center shrink-0"
                >
                  <Icon className="w-6 h-6" strokeWidth={1.8} />
                </span>
                <b className="text-[20px] font-medium tracking-[-0.01em] text-[#F3EDE6]">
                  {item.title}
                </b>
                <p className="text-[15px] text-[#F3EDE6]/80 leading-relaxed">
                  {item.body}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
