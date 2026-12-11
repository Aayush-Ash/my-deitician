'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ConcernIconSvg } from '@/components/ConcernIconSvg';
import { PROGRAMS } from '@/data/programs';

const INCLUDES = [
  {
    b: 'She listens first',
    span: 'Your history, reports, routine and the food you grew up with.',
  },
  {
    b: 'A plan for your kitchen',
    span: 'Real Indian meals, matched to your body and your day.',
  },
  {
    b: 'She stays with you',
    span: 'Regular check-ins, with your plan adjusted as you change.',
  },
  {
    b: 'Change that lasts',
    span: 'Habits you keep long after you stop needing her.',
  },
];

function QueryParamSync({ onParam }: { onParam: (val: string) => void }) {
  const sp = useSearchParams();
  const q = sp.get('q') || '';
  useEffect(() => {
    if (q) onParam(q);
  }, [q, onParam]);
  return null;
}

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9 ]/g, ' ');

export default function ProgramsPage() {
  const [query, setQuery] = useState('');

  const handleParam = useCallback((v: string) => setQuery(v), []);

  const terms = useMemo(() => normalize(query).split(/\s+/).filter(Boolean), [query]);

  const matchedPrograms = useMemo(() => {
    if (terms.length === 0) return PROGRAMS;
    return PROGRAMS.filter((p) => {
      const hay = normalize(
        [p.name, p.line, p.who, p.conds.join(' '), p.keys].join(' ')
      );
      return terms.every((t) => hay.includes(t));
    });
  }, [terms]);

  const renderCondition = (cond: string) => {
    const matchedTerm = terms.find((t) => normalize(cond).includes(t));
    if (!matchedTerm) return cond;
    const regex = new RegExp(
      `(${matchedTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`,
      'i'
    );
    const parts = cond.split(regex);
    return (
      <>
        {parts.map((part, idx) =>
          regex.test(part) ? (
            <mark
              key={idx}
              className="bg-[#E2F1EE] text-[#163F43] rounded px-0.5"
            >
              {part}
            </mark>
          ) : (
            <span key={idx}>{part}</span>
          )
        )}
      </>
    );
  };

  return (
    <div>
      <Suspense fallback={null}>
        <QueryParamSync onParam={handleParam} />
      </Suspense>

      {/* Hero */}
      <section
        aria-labelledby="h1"
        className="max-w-[1200px] mx-auto px-[max(5vw,20px)] pt-[clamp(32px,5vw,72px)] pb-[clamp(28px,4vw,48px)]"
      >
        <p className="kick mb-3.5">Care programs</p>
        <h1
          id="h1"
          className="text-[clamp(40px,5vw,68px)] font-light tracking-[-0.025em] leading-[1.02] max-w-[14em] text-[#163F43]"
        >
          Care for the health problem you{' '}
          <strong className="font-semibold">actually have.</strong>
        </h1>
        <p className="text-[clamp(18px,1.5vw,20px)] font-light text-[#53686A] max-w-[30em] mt-5">
          Every program is led by Lovneet and shaped around your reports, your
          routine and your kitchen. Not sure which one fits? Search what
          you&apos;re dealing with.
        </p>

        <div className="relative max-w-[560px] mt-8" role="search">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
            className="w-[22px] h-[22px] text-[#53686A] absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16l4.5 4.5" />
          </svg>
          <label htmlFor="prog-q" className="sr-only">
            Search a condition
          </label>
          <input
            id="prog-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a condition, like thyroid or acidity"
            autoComplete="off"
            enterKeyHint="search"
            aria-describedby="prog-count"
            className="w-full min-h-[60px] pl-[54px] pr-5 rounded-full border-[1.5px] border-[#E3D9CE] bg-[#FBF8F4] text-[#163F43] text-[17px] focus:outline-none focus:border-[#1E5358] focus:shadow-[0_0_0_4px_rgba(43,181,165,0.22)]"
          />
        </div>

        <p
          id="prog-count"
          aria-live="polite"
          className="mt-3 text-[15px] text-[#53686A] min-h-[24px]"
        >
          {terms.length > 0
            ? matchedPrograms.length > 0
              ? `${matchedPrograms.length} program${
                  matchedPrograms.length > 1 ? 's' : ''
                } for “${query.trim()}”`
              : ''
            : `${PROGRAMS.length} programs, all online across India and worldwide`}
        </p>
      </section>

      {/* Main Programs Index + Cards */}
      <section
        aria-label="All programs"
        className="max-w-[1200px] mx-auto px-[max(5vw,20px)] grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-[clamp(28px,4vw,64px)] items-start pb-[clamp(56px,7vw,96px)]"
      >
        {/* Sticky Jump Index (Desktop) */}
        <nav
          aria-label="Jump to a program"
          className="hidden lg:flex sticky top-24 flex-col gap-0.5"
        >
          {matchedPrograms.map((p) => (
            <a
              key={p.id}
              href={`#${p.id}`}
              className="flex items-center gap-3 min-h-[44px] px-3 rounded-[14px] text-[15px] text-[#53686A] hover:bg-[#FBF8F4] hover:text-[#163F43] transition-colors no-underline"
            >
              <ConcernIconSvg
                type={p.icon}
                className="w-5 h-5 shrink-0 text-[#1E5358]"
              />
              <span>{p.name}</span>
            </a>
          ))}
        </nav>

        {/* Detailed Program Cards */}
        <div className="flex flex-col gap-[18px]">
          {matchedPrograms.length === 0 ? (
            <div className="bg-[#FBF8F4] rounded-[28px] p-9 text-center flex flex-col items-center gap-3.5">
              <span className="w-[52px] h-[52px] rounded-2xl bg-[#E2F1EE] text-[#1E5358] flex items-center justify-center">
                <ConcernIconSvg type="unsure" className="w-[26px] h-[26px]" />
              </span>
              <h3 className="text-[20px] font-medium text-[#163F43]">
                No program matches that yet.
              </h3>
              <p className="text-[#53686A] max-w-[28em] m-0">
                Lovneet sees many conditions that aren&apos;t listed here. Tell
                us what&apos;s going on and the care team will tell you honestly
                whether she can help.
              </p>
              <Link
                href="/?topic=Not%20sure#enquire"
                className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-full bg-[#1E5358] text-white text-[16px] font-medium"
              >
                Ask the care team →
              </Link>
            </div>
          ) : (
            matchedPrograms.map((p) => (
              <article
                key={p.id}
                id={p.id}
                aria-labelledby={`${p.id}-h`}
                className="bg-[#FBF8F4] rounded-[28px] p-[clamp(24px,3.4vw,44px)] scroll-mt-[92px]"
              >
                <div className="flex items-start sm:items-center gap-[18px] mb-6">
                  <span className="w-[52px] h-[52px] rounded-2xl bg-[#E2F1EE] text-[#1E5358] flex items-center justify-center shrink-0">
                    <ConcernIconSvg
                      type={p.icon}
                      className="w-[26px] h-[26px]"
                    />
                  </span>
                  <div>
                    <h2
                      id={`${p.id}-h`}
                      className="text-[clamp(26px,2.6vw,34px)] font-medium tracking-[-0.02em] text-[#163F43]"
                    >
                      {p.name}
                    </h2>
                    <p className="text-[#53686A] mt-1 m-0">{p.line}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-[clamp(24px,4vw,56px)]">
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[#23756E] mb-2.5">
                      Who it&apos;s for
                    </p>
                    <p className="text-[#163F43] m-0">{p.who}</p>

                    <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[#23756E] mt-[22px] mb-2.5">
                      Conditions we often see
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {p.conds.map((c) => (
                        <span
                          key={c}
                          className="text-[14px] py-1.5 px-3.5 rounded-full border border-[#E3D9CE] text-[#163F43]"
                        >
                          {renderCondition(c)}
                        </span>
                      ))}
                    </div>

                    {p.doc && (
                      <p className="flex gap-2.5 mt-[18px] py-3 px-3.5 rounded-[14px] bg-[#E2F1EE] text-[14px] text-[#163F43]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="w-5 h-5 shrink-0 text-[#1E5358] mt-0.5"
                        >
                          <path d="M12 3l7 3v5.2c0 4.6-3.1 7.8-7 9.8-3.9-2-7-5.2-7-9.8V6z" />
                          <path d="M9 12l2 2 4-4" />
                        </svg>
                        <span>
                          Planned alongside your doctor&apos;s treatment. We
                          never ask you to stop or change medicines.
                        </span>
                      </p>
                    )}
                  </div>

                  <div>
                    <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[#23756E] mb-2.5">
                      How Lovneet helps
                    </p>
                    <ul className="list-none p-0 m-0">
                      {p.helps.map((h) => (
                        <li
                          key={h}
                          className="grid grid-cols-[24px_1fr] gap-3.5 py-1.5 text-[16px] text-[#163F43]"
                        >
                          <svg
                            viewBox="0 0 20 20"
                            aria-hidden="true"
                            className="w-5 h-5 mt-0.5 stroke-[#23756E]"
                          >
                            <path
                              d="M4 10.5l4 4 8-9"
                              fill="none"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={`/?topic=${encodeURIComponent(p.topic)}#enquire`}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-full bg-[#1E5358] hover:bg-[#163F43] text-white text-[16px] font-medium mt-[18px] transition-colors"
                    >
                      <span>Ask about {p.name.toLowerCase()}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      {/* In Every Program */}
      <section
        aria-labelledby="iq"
        className="max-w-[1200px] mx-auto px-[max(5vw,20px)]"
      >
        <p className="kick mb-3.5">In every program</p>
        <h2
          id="iq"
          className="text-[clamp(32px,3.8vw,50px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#163F43]"
        >
          Not a diet chart. A partner in your health.
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-7 list-none p-0 m-0">
          {INCLUDES.map((item) => (
            <li
              key={item.b}
              className="pt-4 border-t-2 border-[#2BB5A5]"
            >
              <b className="block font-medium mb-1 text-[#163F43]">{item.b}</b>
              <span className="text-[15px] text-[#53686A]">{item.span}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Bottom CTA Band */}
      <section
        aria-labelledby="cq-band"
        className="max-w-[1200px] mx-auto px-[max(5vw,20px)] py-[clamp(64px,8vw,120px)]"
      >
        <div className="bg-[#1E5358] text-[#F3EDE6] rounded-[clamp(28px,3vw,40px)] p-[clamp(28px,5vw,56px)] flex flex-wrap items-center justify-between gap-5 sm:gap-10">
          <div>
            <h2
              id="cq-band"
              className="text-[clamp(32px,3.8vw,50px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#F3EDE6]"
            >
              Not sure where you fit?
            </h2>
            <p className="text-[#F3EDE6]/80 mt-2.5 max-w-[30em] m-0">
              Most people have more than one thing going on. Tell Lovneet
              what&apos;s happening and the care team will suggest where to
              start.
            </p>
          </div>
          <Link
            href="/?topic=Not%20sure#enquire"
            className="inline-flex items-center justify-center gap-2 min-h-[56px] px-[30px] rounded-full bg-[#F3EDE6] hover:bg-white text-[#163F43] text-[17px] font-medium transition-colors"
          >
            <span>Request a consultation</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
