'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { CELEBS, STORY_LIST, STORY_TOPICS } from '@/data/stories';

export default function StoriesPage() {
  const [topic, setTopic] = useState<string>('All');

  const filtered = useMemo(() => {
    if (topic === 'All') return STORY_LIST;
    return STORY_LIST.filter((s) => s.topics.includes(topic));
  }, [topic]);

  const featured = filtered.find((s) => s.featured) || filtered[0];
  const rest = filtered.filter((s) => s !== featured);

  const countFor = (t: string) =>
    t === 'All'
      ? STORY_LIST.length
      : STORY_LIST.filter((s) => s.topics.includes(t)).length;

  return (
    <div>
      {/* Hero */}
      <section
        aria-labelledby="h1"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 pt-[clamp(40px,6vw,88px)] pb-[clamp(20px,3vw,32px)]"
      >
        <p className="kick mb-2.5">Client stories</p>
        <h1
          id="h1"
          className="text-[clamp(40px,5vw,68px)] font-light tracking-[-0.025em] leading-[1.03] max-w-[16ch] text-[var(--ink)] mb-4"
        >
          Stories from the people{' '}
          <strong className="font-semibold">we work with.</strong>
        </h1>
        <p className="text-[clamp(18px,1.5vw,20px)] font-light text-[var(--mut)] max-w-[40em]">
          Real clients in their own words, and the well-known names who trust
          Lovneet&apos;s work. Every story is shared with permission, and
          results vary from person to person.
        </p>

        <div className="flex flex-wrap items-center gap-x-[clamp(24px,4vw,56px)] gap-y-4 mt-7 pt-6 border-t border-[var(--line)]">
          <div className="flex flex-col gap-0.5">
            <b className="text-[clamp(24px,2.4vw,30px)] font-medium text-[var(--ink)] leading-tight">
              4.9
              <span className="text-[#D9A93B] text-[0.8em] ml-1" aria-hidden="true">
                ★
              </span>
            </b>
            <span className="text-[14px] text-[var(--mut)]">
              Google rating · 300+ reviews
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <b className="text-[clamp(24px,2.4vw,30px)] font-medium text-[var(--ink)] leading-tight">
              10,000+
            </b>
            <span className="text-[14px] text-[var(--mut)]">clients helped</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <b className="text-[clamp(24px,2.4vw,30px)] font-medium text-[var(--ink)] leading-tight">
              15+ years
            </b>
            <span className="text-[14px] text-[var(--mut)]">
              in clinical practice
            </span>
          </div>
        </div>
      </section>

      {/* Client Stories List + Filter */}
      <section
        aria-labelledby="clq"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col gap-6 pt-5 pb-14"
      >
        <div>
          <p className="kick m-0">From our clients</p>
          <h2
            id="clq"
            className="text-[clamp(28px,3.2vw,42px)] font-normal text-[var(--ink)] mt-1.5"
          >
            In their own words.
          </h2>
        </div>

        <div
          role="group"
          aria-label="Show stories about"
          className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          {STORY_TOPICS.map((t) => {
            const count = countFor(t);
            const active = topic === t;
            return (
              <button
                key={t}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(t)}
                className={`shrink-0 min-h-[44px] px-4 rounded-full border text-[14.5px] font-medium inline-flex items-center gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--pri)] border-[var(--pri)] text-[var(--on)]'
                    : 'bg-[var(--surf)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--pri)]'
                }`}
              >
                <span>{t}</span>
                <span className="text-[12px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Story Banner */}
        {featured && (
          <article
            aria-live="polite"
            className="rounded-[28px] bg-[var(--form)] text-[#F3EDE6] p-[clamp(28px,4vw,52px)] border border-[var(--line)]"
          >
            <div className="flex flex-wrap gap-2 mb-4">
              {featured.topics.map((t) => (
                <span
                  key={t}
                  className="text-[11.5px] font-semibold tracking-[0.08em] uppercase px-2.5 py-1 rounded-full bg-[#9FD9B5]/15 text-[#9FD9B5]"
                >
                  {t}
                </span>
              ))}
            </div>
            <blockquote className="say text-[clamp(26px,3vw,42px)] leading-[1.18] text-[#F3EDE6] max-w-[34em]">
              &ldquo;{featured.quote}&rdquo;
            </blockquote>
            <p className="mt-5 flex flex-col gap-0.5">
              <b className="font-semibold text-[15px] text-[#F3EDE6]">
                {featured.name}
              </b>
              <span className="text-[14px] text-[#F3EDE6]/70">
                {featured.program}
              </span>
            </p>
            <div className="mt-6">
              <Link
                href="/#enquire"
                className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] font-medium text-[16px] transition-colors"
              >
                <span>Talk to Lovneet about this</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        )}

        {/* Stories Grid */}
        {rest.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
            {rest.map((s) => (
              <article
                key={s.name}
                className="rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-6 flex flex-col gap-4"
              >
                <div className="flex flex-wrap gap-2">
                  {s.topics.map((t) => (
                    <span
                      key={t}
                      className="text-[11.5px] font-semibold tracking-[0.08em] uppercase px-2.5 py-1 rounded-full bg-[var(--careT)] text-[var(--kick)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <blockquote className="say text-[19px] sm:text-[21px] leading-[1.38] text-[var(--ink)]">
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                <p className="mt-auto pt-2 border-t border-[var(--line)] flex flex-col gap-0.5">
                  <b className="font-semibold text-[15px] text-[var(--ink)]">
                    {s.name}
                  </b>
                  <span className="text-[13.5px] text-[var(--mut)]">
                    {s.program}
                  </span>
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Well-Known Voices */}
      <section
        id="ceq"
        aria-labelledby="ce-heading"
        className="bg-[var(--voicesBg)] border-y border-[var(--line)] py-[clamp(48px,6vw,88px)]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
          <p className="kick m-0">Well-known voices</p>
          <h2
            id="ce-heading"
            className="text-[clamp(28px,3.2vw,42px)] font-normal text-[var(--ink)] mt-1.5"
          >
            Trusted by names you know.
          </h2>
          <p className="text-[var(--mut)] mt-2.5 max-w-[40em]">
            What public figures have said about Lovneet&apos;s books and her
            approach to food.
          </p>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 mt-8 space-y-5">
            {CELEBS.map((c) => (
              <figure
                key={c.name}
                className="break-inside-avoid rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-6 flex flex-col gap-5"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-serif text-[48px] leading-[0.6] text-[var(--goldM)] mb-3"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="text-[15.5px] leading-[1.6] text-[var(--ink)]">
                    {c.quote}
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-4 pt-4 border-t border-[var(--line)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={c.img}
                    alt={c.name}
                    width={72}
                    height={72}
                    loading="lazy"
                    className="w-[72px] h-[72px] rounded-full object-cover shrink-0 bg-[var(--careT)] ring-1 ring-[#D9B985] ring-offset-2 ring-offset-[var(--surf)]"
                  />
                  <span className="flex flex-col gap-0.5 min-w-0">
                    <b className="font-semibold text-[15px] text-[var(--ink)]">
                      {c.name}
                    </b>
                    {c.role && (
                      <small className="text-[13px] text-[var(--mut)]">
                        {c.role}
                      </small>
                    )}
                    <em className="not-italic text-[11.5px] font-semibold tracking-[0.1em] uppercase text-[var(--goldM)] mt-1">
                      On {c.on}
                    </em>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Story + CTA */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-14 space-y-10">
        <div className="rounded-[28px] bg-[var(--careT)] border border-[var(--line)] p-[clamp(26px,3.4vw,44px)] flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="kick m-0">For our clients</p>
            <h2 className="text-[clamp(24px,2.6vw,34px)] font-normal text-[var(--ink)] mt-1.5 mb-2">
              Worked with Lovneet? Share your story.
            </h2>
            <p className="text-[var(--mut)] max-w-[44em] m-0">
              Your story could help someone take their first step. We always ask
              before publishing anything, and you choose whether we use your
              name, your photo or neither.
            </p>
          </div>
          <a
            href="mailto:lb@nutritionbylovneet.com?subject=Sharing%20my%20story"
            className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] font-medium text-[16px] transition-colors"
          >
            <span>Share your story</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="rounded-[clamp(28px,3vw,40px)] bg-[var(--form)] border border-[var(--line)] text-[var(--ink)] p-[clamp(28px,5vw,56px)] flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="text-[clamp(30px,3.6vw,46px)] font-light tracking-[-0.025em] text-[var(--ink)]">
              Ready to start <strong className="font-semibold">your own story?</strong>
            </h2>
            <p className="text-[var(--mut)] mt-2 max-w-[30em] m-0">
              Tell Lovneet what&apos;s going on. The care team will reply within
              1 working day.
            </p>
          </div>
          <Link
            href="/#enquire"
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
