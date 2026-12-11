import React from 'react';
import Link from 'next/link';
import { ConcernIconSvg } from '@/components/ConcernIconSvg';
import { PROGRAMS } from '@/data/programs';

export const ProgramsGridSection: React.FC = () => {
  return (
    <section
      id="programs"
      aria-labelledby="pq"
      className="py-16 lg:py-20 border-t border-[#E3D9CE] max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10"
    >
      <div className="flex flex-wrap justify-between items-end gap-x-10 gap-y-4">
        <div>
          <p className="kick mb-3">Care programs</p>
          <h2
            id="pq"
            className="text-[clamp(32px,3.8vw,48px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#163F43]"
          >
            Care for every stage, and every condition.
          </h2>
        </div>
        <Link
          href="/programs"
          className="inline-flex items-center gap-1.5 min-h-[44px] font-medium text-[#1E5358] underline decoration-[1.5px] underline-offset-[6px]"
        >
          See all programs and conditions →
        </Link>
      </div>

      {/* 9-Program Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mt-10">
        {PROGRAMS.map((p, idx) => {
          const isBig = idx === 0;
          return (
            <Link
              key={p.id}
              href={`/programs#${p.id}`}
              className={`group rounded-[24px] no-underline transition-all duration-200 hover:-translate-y-0.5 ${
                isBig
                  ? 'sm:col-span-2 lg:row-span-2 bg-[#1E5358] text-white p-5 sm:p-9 flex flex-col gap-3.5 hover:shadow-[0_22px_44px_-30px_rgba(22,63,67,0.5)]'
                  : 'bg-[#FBF8F4] text-[#163F43] border border-transparent hover:border-[#E3D9CE] hover:shadow-[0_22px_44px_-30px_rgba(22,63,67,0.5)] grid grid-cols-[52px_1fr_auto] sm:flex sm:flex-col items-center sm:items-start gap-x-4 gap-y-1 sm:gap-2.5 p-4 sm:p-[26px]'
              }`}
            >
              <span
                className={`flex items-center justify-center shrink-0 rounded-2xl ${
                  isBig
                    ? 'w-14 h-14 sm:w-16 sm:h-16 sm:rounded-[20px] bg-white/15 text-white'
                    : 'row-span-2 sm:row-auto w-[52px] h-[52px] bg-[#E2F1EE] text-[#1E5358]'
                }`}
              >
                <ConcernIconSvg
                  type={p.icon}
                  className={isBig ? 'w-7 h-7 sm:w-8 sm:h-8' : 'w-[26px] h-[26px]'}
                />
              </span>

              <h3
                className={
                  isBig
                    ? 'text-[clamp(26px,2.8vw,40px)] font-normal tracking-[-0.02em] leading-[1.15] sm:mt-auto text-white'
                    : 'text-[18px] sm:text-[20px] font-medium leading-[1.3] sm:mt-1.5 text-[#163F43]'
                }
              >
                {p.name}
              </h3>

              <p
                className={
                  isBig
                    ? 'text-[16px] sm:text-[18px] text-white/80 max-w-[24em] m-0'
                    : 'col-start-2 text-[14px] sm:text-[15px] text-[#53686A] leading-[1.5] m-0 sm:line-clamp-2'
                }
              >
                {p.line}
              </p>

              {isBig && (
                <div className="hidden sm:flex flex-wrap gap-2 mt-1.5">
                  {p.conds.map((c) => (
                    <span
                      key={c}
                      className="text-[14px] px-3 py-1 rounded-full border border-white/30 text-white/95"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              )}

              <span
                aria-hidden="true"
                className={
                  isBig
                    ? 'mt-auto pt-1.5 text-[15px] font-medium text-white'
                    : 'col-start-3 row-start-1 row-end-3 sm:mt-auto sm:pt-1.5 text-[15px] font-medium text-[#1E5358]'
                }
              >
                <span className="hidden sm:inline">View program →</span>
                <span className="sm:hidden text-[20px]">→</span>
              </span>
            </Link>
          );
        })}
      </div>

      {/* Unsure dashed bar matching 16px grid gutter */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 mt-4 py-5 px-6 rounded-[24px] border-[1.5px] border-dashed border-[#53686A]/40">
        <p className="text-[#53686A] m-0">
          <b className="text-[#163F43] font-medium">Not sure which one fits?</b>{' '}
          Most people have more than one thing going on. Lovneet will tell you
          where to start.
        </p>
        <a
          href="#enquire"
          className="min-h-[44px] inline-flex items-center font-medium text-[#1E5358] underline decoration-[1.5px] underline-offset-[6px]"
        >
          Ask the care team →
        </a>
      </div>
    </section>
  );
};
