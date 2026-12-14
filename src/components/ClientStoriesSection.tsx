'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { STORY_LIST } from '@/data/stories';

const AVATAR_TONES = [
  '#1E4D3A',
  '#3E8A68',
  '#A07C46',
  '#7A4B5C',
  '#2F6D8A',
  '#8A5A2B',
  '#4F5D2F',
  '#5B4A8A',
];

export const ClientStoriesSection: React.FC = () => {
  const railRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const scrollRail = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({
      left: dir * 356,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  };

  return (
    <section
      id="reviews"
      aria-labelledby="rvq"
      className="bg-[var(--revsBg)] py-[56px] md:py-[72px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5 md:gap-6 mb-6">
          <div>
            <p className="kick mb-1.5">Client reviews</p>
            <h2
              id="rvq"
              className="text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.025em] text-[var(--ink)] m-0"
            >
              In their own words.
            </h2>
          </div>
          <p className="max-w-[340px] m-0 text-[var(--mut)] text-[16px] leading-[1.55]">
            What clients wrote after working with Lovneet, as they wrote it.
          </p>
        </div>

        <div
          ref={railRef}
          role="region"
          aria-label="Client reviews, scroll sideways"
          tabIndex={0}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pt-1 pb-4 -mx-5 px-5 md:mx-0 md:px-0 no-scrollbar"
        >
          {STORY_LIST.map((s, idx) => {
            const initials = s.name
              .split(' ')
              .filter(Boolean)
              .map((w) => w[0])
              .slice(0, 2)
              .join('');
            const isOpen = Boolean(expanded[s.name]);
            const isLong = s.quote.length > 165;
            const feat = Boolean(s.featured);

            return (
              <figure
                key={s.name}
                className={`flex-none w-[84%] sm:w-[340px] snap-start m-0 rounded-[20px] p-6 flex flex-col gap-3 shadow-[0_1px_0_rgba(30,77,58,0.06),0_10px_30px_-18px_rgba(30,77,58,0.35)] ${
                  feat
                    ? 'bg-[var(--revFeatBg)] text-[#F6F1EA]'
                    : 'bg-[var(--revCardBg)] text-[var(--ink)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`font-serif text-[58px] leading-[0.8] h-[26px] -mt-1.5 -mb-2 ${
                    feat ? 'text-[#A07C46]' : 'text-[#D9C7AE]'
                  }`}
                >
                  &ldquo;
                </span>

                <blockquote className="m-0">
                  <p
                    className={`m-0 ${
                      feat
                        ? 'font-serif text-[18px] leading-[1.5] text-[#F6F1EA]'
                        : 'text-[15px] leading-[1.6] text-[var(--ink)]/90'
                    } ${!isOpen ? 'line-clamp-5' : ''}`}
                  >
                    {s.quote}
                  </p>
                </blockquote>

                {isLong && (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpanded((prev) => ({
                        ...prev,
                        [s.name]: !prev[s.name],
                      }))
                    }
                    className={`self-start -mt-1 py-1 text-[14px] font-semibold underline underline-offset-4 cursor-pointer min-h-[32px] ${
                      feat ? 'text-[#E8D6B8]' : 'text-[var(--pri)]'
                    }`}
                  >
                    {isOpen ? 'Read less' : 'Read more'}
                  </button>
                )}

                <figcaption
                  className={`mt-auto flex items-center gap-3 pt-3 border-t ${
                    feat ? 'border-white/15' : 'border-[var(--line)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-[13px] shrink-0"
                    style={{
                      backgroundColor: feat
                        ? '#A07C46'
                        : AVATAR_TONES[idx % AVATAR_TONES.length],
                    }}
                  >
                    {initials}
                  </span>
                  <span className="min-w-0">
                    <b
                      className={`block text-[15px] font-semibold ${
                        feat ? 'text-white' : 'text-[var(--ink)]'
                      }`}
                    >
                      {s.name}
                    </b>
                    <small
                      className={`block text-[13px] ${
                        feat ? 'text-white/70' : 'text-[var(--mut)]'
                      }`}
                    >
                      Client · {s.program}
                    </small>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-6 mt-1">
          <Link
            href="/stories"
            className="inline-flex items-center gap-1.5 min-h-[44px] font-medium text-[var(--pri)] underline decoration-[1.5px] underline-offset-[6px]"
          >
            Read every client story →
          </Link>

          <div className="hidden md:flex gap-2">
            <button
              type="button"
              onClick={() => scrollRail(-1)}
              aria-label="Previous reviews"
              className="w-11 h-11 rounded-full border border-[var(--pri)] text-[var(--pri)] hover:bg-[var(--pri)] hover:text-[var(--on)] transition-colors text-[18px] cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollRail(1)}
              aria-label="Next reviews"
              className="w-11 h-11 rounded-full border border-[var(--pri)] text-[var(--pri)] hover:bg-[var(--pri)] hover:text-[var(--on)] transition-colors text-[18px] cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
