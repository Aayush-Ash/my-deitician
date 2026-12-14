'use client';

import React, { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ConcernIconSvg } from '@/components/ConcernIconSvg';
import { LIFE_STAGE_PROGRAMS } from '@/data/programs';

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
    if (terms.length === 0) return LIFE_STAGE_PROGRAMS;
    return LIFE_STAGE_PROGRAMS.filter((p) => {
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
              className="bg-[var(--careT)] text-[var(--ink)] rounded px-0.5"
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
        <p className="kick mb-3.5">Programs</p>
        <h1
          id="h1"
          className="text-[clamp(40px,5vw,68px)] font-light tracking-[-0.025em] leading-[1.02] max-w-[14em] text-[var(--ink)]"
        >
          Two ways to work <strong className="font-semibold">with Lovneet.</strong>
        </h1>
        <p className="text-[clamp(18px,1.5vw,20px)] font-light text-[var(--mut)] max-w-[34em] mt-5">
          Have a health concern? Start with a 1-on-1 consultation. Going through
          a big life stage? Pick the program built for it. Every program is led
          by Lovneet and personalised to you. Not sure which fits? Search a goal
          or a health issue.
        </p>

        <div className="relative max-w-[560px] mt-8" role="search">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
            className="w-[22px] h-[22px] text-[var(--mut)] absolute left-5 top-1/2 -translate-y-1/2 pointer-events-none"
          >
            <circle cx="11" cy="11" r="6.5" />
            <path d="M16 16l4.5 4.5" />
          </svg>
          <label htmlFor="prog-q" className="sr-only">
            Search a goal or health issue
          </label>
          <input
            id="prog-q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, like thyroid, wedding or exams"
            autoComplete="off"
            enterKeyHint="search"
            aria-describedby="prog-count"
            className="w-full min-h-[60px] pl-[54px] pr-5 rounded-full border-[1.5px] border-[var(--line)] bg-[var(--surf)] text-[var(--ink)] text-[17px] placeholder:text-[var(--mut)] focus:outline-none focus:border-[var(--pri)] focus:shadow-[0_0_0_4px_rgba(59,170,114,0.22)]"
          />
        </div>

        <p
          id="prog-count"
          aria-live="polite"
          className="mt-3 text-[15px] text-[var(--mut)] min-h-[24px]"
        >
          {terms.length > 0
            ? matchedPrograms.length > 0
              ? `${matchedPrograms.length} program${
                  matchedPrograms.length > 1 ? 's' : ''
                } for “${query.trim()}”`
              : ''
            : `${LIFE_STAGE_PROGRAMS.length} programs, all online across India and worldwide`}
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
              className="flex items-center gap-3 min-h-[44px] px-3 rounded-[14px] text-[15px] text-[var(--mut)] hover:bg-[var(--surf)] hover:text-[var(--ink)] transition-colors no-underline"
            >
              <ConcernIconSvg
                type={p.icon}
                className="w-5 h-5 shrink-0 text-[var(--pri)]"
              />
              <span>{p.name}</span>
            </a>
          ))}
        </nav>

        {/* Detailed Program Cards */}
        <div className="flex flex-col gap-[18px]">
          {matchedPrograms.length === 0 ? (
            <div className="bg-[var(--surf)] border border-[var(--line)] rounded-[28px] p-9 text-center flex flex-col items-center gap-3.5">
              <span className="w-[52px] h-[52px] rounded-2xl bg-[var(--careT)] text-[var(--pri)] flex items-center justify-center">
                <ConcernIconSvg type="unsure" className="w-[26px] h-[26px]" />
              </span>
              <h3 className="text-[20px] font-medium text-[var(--ink)]">
                No program matches that yet.
              </h3>
              <p className="text-[var(--mut)] max-w-[28em] m-0">
                Lovneet works with many goals and conditions that aren&apos;t
                listed here. Tell us what&apos;s going on and the care team will
                tell you honestly whether she can help.
              </p>
              <Link
                href="/?topic=Not%20sure#enquire"
                className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-full bg-[var(--pri)] text-[var(--on)] text-[16px] font-medium"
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
                className="bg-[var(--surf)] rounded-[28px] p-[clamp(24px,3.4vw,44px)] scroll-mt-[92px] border border-[var(--line)]"
              >
                <div className="flex items-start sm:items-center gap-[18px] mb-6">
                  <span className="w-[52px] h-[52px] rounded-2xl bg-[var(--careT)] text-[var(--pri)] flex items-center justify-center shrink-0">
                    <ConcernIconSvg
                      type={p.icon}
                      className="w-[26px] h-[26px]"
                    />
                  </span>
                  <div>
                    {p.tag && (
                      <small className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-[var(--mut)] mb-1">
                        {p.tag}
                      </small>
                    )}
                    <h2
                      id={`${p.id}-h`}
                      className="text-[clamp(26px,2.6vw,34px)] font-medium tracking-[-0.02em] text-[var(--ink)]"
                    >
                      {p.name}
                    </h2>
                    <p className="text-[var(--mut)] mt-1 m-0">{p.line}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-[clamp(24px,4vw,56px)]">
                  <div>
                    <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[var(--kick)] mb-2.5">
                      Who it&apos;s for
                    </p>
                    <p className="text-[var(--ink)] m-0">{p.who}</p>

                    <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[var(--kick)] mt-[22px] mb-2.5">
                      What it covers
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {p.conds.map((c) => (
                        <span
                          key={c}
                          className="text-[14px] py-1.5 px-3.5 rounded-full border border-[var(--line)] text-[var(--ink)]"
                        >
                          {renderCondition(c)}
                        </span>
                      ))}
                    </div>

                    {p.doc && (
                      <p className="flex gap-2.5 mt-[18px] py-3 px-3.5 rounded-[14px] bg-[var(--careT)] text-[14px] text-[var(--ink)]">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                          className="w-5 h-5 shrink-0 text-[var(--pri)] mt-0.5"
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
                    <p className="text-[12px] font-medium tracking-[0.16em] uppercase text-[var(--kick)] mb-2.5">
                      How Lovneet helps
                    </p>
                    <ul className="list-none p-0 m-0">
                      {p.helps.map((h) => (
                        <li
                          key={h}
                          className="grid grid-cols-[24px_1fr] gap-3.5 py-1.5 text-[16px] text-[var(--ink)]"
                        >
                          <svg
                            viewBox="0 0 20 20"
                            aria-hidden="true"
                            className="w-5 h-5 mt-0.5 stroke-[var(--kick)]"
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
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-[16px] font-medium mt-[18px] transition-colors"
                    >
                      <span>Enquire about this program</span>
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
          className="text-[clamp(32px,3.8vw,50px)] font-normal tracking-[-0.025em] leading-[1.08] text-[var(--ink)]"
        >
          Not a diet chart. A partner in your health.
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-7 list-none p-0 m-0">
          {INCLUDES.map((item) => (
            <li
              key={item.b}
              className="pt-4 border-t-2 border-[var(--care)]"
            >
              <b className="block font-medium mb-1 text-[var(--ink)]">{item.b}</b>
              <span className="text-[15px] text-[var(--mut)]">{item.span}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Bottom CTA Band */}
      <section
        aria-labelledby="cq-band"
        className="max-w-[1200px] mx-auto px-[max(5vw,20px)] py-[clamp(64px,8vw,120px)]"
      >
        <div className="bg-[var(--form)] border border-[var(--line)] text-[var(--ink)] rounded-[clamp(28px,3vw,40px)] p-[clamp(28px,5vw,56px)] flex flex-wrap items-center justify-between gap-5 sm:gap-10">
          <div>
            <h2
              id="cq-band"
              className="text-[clamp(32px,3.8vw,50px)] font-light tracking-[-0.025em] leading-[1.08] text-[var(--ink)]"
            >
              Not sure where <strong className="font-semibold">you fit?</strong>
            </h2>
            <p className="text-[var(--mut)] mt-2.5 max-w-[30em] m-0">
              Most people have more than one thing going on. Tell Lovneet
              what&apos;s happening and the care team will suggest where to
              start.
            </p>
          </div>
          <Link
            href="/?topic=Not%20sure#enquire"
            className="inline-flex items-center justify-center gap-2 min-h-[56px] px-[30px] rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-[17px] font-medium transition-all hover:-translate-y-[1px]"
          >
            <span>Request a consultation</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
