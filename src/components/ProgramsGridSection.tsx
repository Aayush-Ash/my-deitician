import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { HEALTH_HUBS } from '@/data/healthHubs';

export const ProgramsGridSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#FAF8F3]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-10 sm:mb-12 space-y-3">
          <div className="flex items-center gap-3">
            <span className="eyebrow-hairline" />
            <p className="eyebrow-tracked">Health Hubs</p>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-light text-[#1C3358]">
            Care for what you&apos;re living with.
          </h2>
          <p className="text-base text-[#4B5E7B] font-light">
            Start by exploring clear clinical guides, common lab questions, and
            Indian recipes organized around your focus area.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {HEALTH_HUBS.map((hub, idx) => (
            <Link
              key={hub.slug}
              href={`/health-hubs/${hub.slug}`}
              className="group rounded-[22px] bg-white border border-[#1C3358]/10 p-6 sm:p-7 shadow-card hover:shadow-soft hover:border-[#197A6B]/40 transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#DCEBE4]/70 text-[#0F3D35] text-[11px] font-medium uppercase tracking-[0.14em]">
                    {hub.topics[0]}
                  </span>
                  <span className="font-serif text-sm text-[#6D5A28]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-normal text-[#1C3358] group-hover:text-[#197A6B] transition-colors">
                  {hub.title}
                </h3>

                <p className="text-sm text-[#4B5E7B] font-light leading-relaxed">
                  {hub.heroDescription}
                </p>
              </div>

              <div className="pt-3 border-t border-[#1C3358]/10 flex items-center justify-between text-sm font-medium text-[#197A6B]">
                <span>Explore hub</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-sm text-[#4B5E7B] font-light">
            Looking for 1:1 clinician-led nutrition programs?
          </p>
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#197A6B] hover:text-[#0F3D35] transition-colors"
          >
            <span>See all 6 Care Programs</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
};
