import React from 'react';
import Link from 'next/link';
import { CELEBS } from '@/data/stories';

const FEATURED_NAMES = [
  'Sanjeev Kapoor',
  'Soha Ali Khan',
  'Neha Dhupia',
  'Justice A K Sikri',
];

export const WellKnownVoicesSection: React.FC = () => {
  const picks = FEATURED_NAMES.map((n) =>
    CELEBS.find((c) => c.name === n)
  ).filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <section
      aria-labelledby="hcq"
      className="bg-[var(--voicesBg)] py-[clamp(64px,8vw,112px)]"
    >
      <div className="max-w-[1200px] mx-auto px-[max(5vw,20px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 mb-8">
          <div>
            <p className="kick mb-1.5">Well-known voices</p>
            <h2
              id="hcq"
              className="text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.025em] text-[var(--ink)] m-0"
            >
              Trusted by names you know.
            </h2>
          </div>

          <Link
            href="/stories#ceq"
            className="inline-flex items-center gap-1.5 min-h-[44px] font-medium text-[var(--pri)] underline decoration-[1.5px] underline-offset-[6px]"
          >
            See all stories →
          </Link>
        </div>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-2 md:pb-0 no-scrollbar">
          {picks.map((c) => (
            <figure
              key={c.name}
              className="flex-none w-[82%] sm:w-[48%] md:w-auto snap-start m-0 rounded-[22px] bg-[var(--surf)] border border-[var(--line)] p-6 flex flex-col justify-between gap-5"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="block font-serif text-[48px] leading-[0.6] text-[var(--goldM)] mb-3"
                >
                  &ldquo;
                </span>
                <blockquote className="m-0 text-[15.5px] leading-[1.6] text-[var(--ink)]">
                  {c.quote}
                </blockquote>
              </div>

              <figcaption className="flex flex-col items-start gap-3 pt-4 border-t border-[var(--line)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.img}
                  alt={c.name}
                  width={72}
                  height={72}
                  loading="lazy"
                  className="w-[72px] h-[72px] rounded-full object-cover bg-[var(--careT)] ring-1 ring-[#D9B985] ring-offset-2 ring-offset-[var(--surf)]"
                />
                <span className="flex flex-col gap-0.5 min-w-0">
                  <b className="font-semibold text-[15px] text-[var(--ink)]">
                    {c.name}
                  </b>
                  {c.role && (
                    <small className="text-[13px] text-[var(--mut)] lg:min-h-[3.08em]">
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
  );
};
