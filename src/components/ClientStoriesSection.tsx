'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const STORIES = [
  {
    tag: 'Weight',
    who: 'Client Care · 38',
    where: 'Delhi',
    progId: 'weight-loss',
    progName: 'Weight loss',
    topic: 'Weight Loss',
    quote: 'I lost it slowly, and for the first time it stayed off.',
  },
  {
    tag: 'PCOS',
    who: 'Client Care · 27',
    where: 'Mumbai',
    progId: 'womens-health',
    progName: "Women's health",
    topic: "Women's health",
    quote: 'My cycles are regular again, and my skin finally calmed down.',
  },
  {
    tag: 'Diabetes',
    who: 'Client Care',
    where: '',
    progId: 'diabetes',
    progName: 'Diabetes management',
    topic: 'Diabetes',
    quote: "She didn't hand me a diet. She changed how my whole family eats.",
  },
];

export const ClientStoriesSection: React.FC = () => {
  const [curIdx, setCurIdx] = useState(0);
  const [videoNotice, setVideoNotice] = useState(false);

  const active = STORIES[curIdx];

  const handleTalk = () => {
    window.dispatchEvent(
      new CustomEvent('nbl:set-topics', { detail: [active.topic] })
    );
  };

  return (
    <section
      id="stories"
      aria-labelledby="sq"
      className="bg-[#1B4247] text-[#F3EDE6] py-16 lg:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-x-10 gap-y-4 mb-10">
          <div>
            <p className="text-[13px] font-medium tracking-[0.16em] uppercase text-[#7FD9CF] mb-3.5">
              In their words
            </p>
            <h2
              id="sq"
              className="text-[clamp(32px,3.8vw,50px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#F3EDE6]"
            >
              People who were where you are.
            </h2>
          </div>

          <p className="flex items-center gap-2.5 text-[15px] text-[#F3EDE6]/80 m-0">
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="w-[22px] h-[22px] shrink-0 fill-none stroke-[#7FD9CF]"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 3l7 3v5.2c0 4.6-3.1 7.8-7 9.8-3.9-2-7-5.2-7-9.8V6z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <span>Every story is shared with the client&apos;s permission.</span>
          </p>
        </div>

        {/* Selectable Picker Cards */}
        <div
          role="group"
          aria-label="Choose a story to read"
          className="order-2 md:order-3 flex md:grid md:grid-cols-3 gap-2 md:gap-3.5 overflow-x-auto pb-1 mb-6 md:mb-0 md:mt-[clamp(32px,4vw,56px)]"
        >
          {STORIES.map((s, idx) => {
            const pressed = idx === curIdx;
            return (
              <button
                key={s.tag}
                type="button"
                aria-pressed={pressed}
                aria-controls="fq-story"
                onClick={() => setCurIdx(idx)}
                className={`flex-none md:flex-initial flex flex-row md:flex-col items-center md:items-start gap-2.5 py-2 pr-4 pl-2 md:p-5 rounded-full md:rounded-[22px] border text-left transition-all cursor-pointer ${
                  pressed
                    ? 'bg-[#F3EDE6] border-[#F3EDE6] text-[#163F43]'
                    : 'bg-[#F3EDE6]/5 border-[#F3EDE6]/15 text-[#F3EDE6] hover:bg-[#F3EDE6]/10 hover:-translate-y-0.5'
                }`}
              >
                <span
                  className={`text-[13px] sm:text-[14px] font-medium rounded-full px-3.5 py-1 ${
                    pressed
                      ? 'bg-[#E2F1EE] text-[#1E5358]'
                      : 'bg-[#7FD9CF]/15 text-[#BFEDE7]'
                  }`}
                >
                  {s.tag}
                </span>
                <span className="hidden md:block say text-[19px] leading-[1.3] line-clamp-2">
                  &ldquo;{s.quote}&rdquo;
                </span>
                <small
                  className={`text-[14px] whitespace-nowrap ${
                    pressed ? 'text-[#53686A]' : 'text-[#F3EDE6]/70'
                  }`}
                >
                  {s.who}
                  {s.where ? ` · ${s.where}` : ''}
                </small>
              </button>
            );
          })}
        </div>

        {/* Featured Story Grid */}
        <div className="order-3 md:order-2 grid grid-cols-1 md:grid-cols-[minmax(240px,320px)_minmax(0,1fr)] gap-7 md:gap-[clamp(28px,5vw,72px)] items-center">
          {/* Video Slot */}
          <button
            type="button"
            onClick={() => setVideoNotice((p) => !p)}
            aria-label="Client video, 60 to 90 seconds"
            className="order-2 md:order-1 relative aspect-[16/10] md:aspect-[4/5] w-full rounded-[28px] border border-[#F3EDE6]/15 p-5 flex flex-col justify-between items-start text-left text-[#F3EDE6] cursor-pointer overflow-hidden"
            style={{
              background:
                'radial-gradient(120% 90% at 20% 10%, rgba(43,181,165,0.35), transparent 60%), linear-gradient(160deg, #24565B, #143438)',
            }}
          >
            <span
              aria-hidden="true"
              className="absolute right-3.5 -top-8 say text-[160px] md:text-[220px] leading-none text-[#F3EDE6]/10 pointer-events-none"
            >
              &ldquo;
            </span>
            <span
              aria-hidden="true"
              className="w-16 h-16 rounded-full bg-[#F3EDE6] text-[#1B4247] flex items-center justify-center m-auto relative transition-transform hover:scale-105"
            >
              <svg viewBox="0 0 20 20" className="w-5 h-5 ml-1 fill-current">
                <path d="M5 3l12 7-12 7z" />
              </svg>
            </span>
            <div>
              <b className="block font-medium text-[17px]">
                {videoNotice
                  ? 'Client videos coming soon'
                  : "Watch a client's story"}
              </b>
              <small className="text-[14px] text-[#F3EDE6]/70">
                Video · 60–90 sec
              </small>
            </div>
          </button>

          {/* Active Quote Panel */}
          <div
            id="fq-story"
            aria-live="polite"
            className="order-1 md:order-2 flex flex-col items-start gap-[22px] animate-rise"
          >
            <span className="hidden md:inline-block text-[14px] font-medium rounded-full px-3.5 py-1 bg-[#7FD9CF]/15 text-[#BFEDE7]">
              {active.tag}
            </span>
            <blockquote className="m-0">
              <p className="say text-[clamp(30px,3.6vw,48px)] leading-[1.16] text-[#F3EDE6]">
                &ldquo;{active.quote}&rdquo;
              </p>
            </blockquote>
            <p className="flex items-center gap-3.5 m-0">
              <span
                aria-hidden="true"
                className="w-12 h-12 rounded-full bg-[#F3EDE6] text-[#1B4247] flex items-center justify-center font-medium shrink-0"
              >
                {active.tag[0]}
              </span>
              <span>
                <b className="block font-medium text-[#F3EDE6]">{active.who}</b>
                <small className="block text-[14px] text-[#F3EDE6]/70">
                  {active.where ? `${active.where} · ` : ''}
                  {active.progName}
                </small>
              </span>
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-1 w-full md:w-auto">
              <a
                href="#enquire"
                onClick={handleTalk}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2.5 min-h-[56px] px-[30px] rounded-full bg-[#F3EDE6] hover:bg-white text-[#163F43] text-[17px] font-medium transition-colors"
              >
                <span>
                  Talk to Lovneet about{' '}
                  {active.tag === 'PCOS' ? 'PCOS' : active.tag.toLowerCase()}
                </span>
                <span aria-hidden="true">→</span>
              </a>
              <Link
                href={`/programs#${active.progId}`}
                className="min-h-[44px] inline-flex items-center font-medium text-[#F3EDE6] underline decoration-[1.5px] underline-offset-[6px]"
              >
                See the {active.progName.toLowerCase()} program
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
