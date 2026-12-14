'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const CHAPTERS = [
  { id: 'bp0', label: 'Recognised' },
  { id: 'bp1', label: 'Trusted by' },
  { id: 'bp2', label: 'On screen & air' },
  { id: 'bp3', label: 'In the news' },
  { id: 'bp4', label: 'The author' },
  { id: 'bp5', label: 'On stage' },
  { id: 'bp6', label: 'Along the way' },
  { id: 'bp7', label: 'Memberships' },
] as const;

export const AboutChaptersBook: React.FC = () => {
  const [cur, setCur] = useState(0);
  const N = CHAPTERS.length;

  const go = (n: number) => setCur((n + N) % N);

  return (
    <section
      aria-labelledby="chq"
      className="relative overflow-hidden bg-[var(--band)] border-y border-[var(--line)] text-[var(--ink)] py-[clamp(40px,5vw,72px)]"
      style={{
        backgroundImage:
          'radial-gradient(rgba(110,211,156,0.08) 1.2px, transparent 1.3px)',
        backgroundSize: '22px 22px',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 relative">
        <h2 id="chq" className="sr-only">
          The journey, chapter by chapter
        </h2>

        {/* Chapter Tabs */}
        <div
          role="tablist"
          aria-label="Chapters"
          className="flex gap-2 overflow-x-auto pb-1.5 mb-8 md:mb-12 no-scrollbar"
        >
          {CHAPTERS.map((ch, idx) => {
            const selected = cur === idx;
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={ch.id}
                onClick={() => go(idx)}
                className={`flex-none min-h-[44px] px-[18px] rounded-full border text-[14.5px] font-medium transition-colors cursor-pointer ${
                  selected
                    ? 'bg-[var(--pri)] text-[var(--on)] border-[var(--pri)]'
                    : 'bg-[var(--surf)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--pri)]'
                }`}
              >
                {ch.label}
              </button>
            );
          })}
        </div>

        {/* Active Spread */}
        <div className="min-h-[420px] md:min-h-[540px] flex items-center">
          {cur === 0 && (
            <article
              id="bp0"
              role="tabpanel"
              className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-[72px] items-center animate-rise"
            >
              <div>
                <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#D9B985] mb-2.5">
                  Chapter 01
                </p>
                <h3 className="text-[clamp(26px,2.8vw,38px)] font-normal leading-[1.15] text-[#F3EDE6] mb-4">
                  Every milestone is a reminder of the impact we&rsquo;re
                  creating.
                </h3>
                <ul className="list-none p-0 m-0">
                  {[
                    ['Nutritionist of the Year', 'Cosmopolitan India Blogger Awards, 2024–25'],
                    ['Emerging Leader', '4th edition of the Wellbeing Awards, BW Wellbeing World'],
                    ['Bitiya Gaurav Award', '2019'],
                    ['Good Food Ambassador', 'IHW Council'],
                  ].map(([b, s], idx, arr) => (
                    <li
                      key={b}
                      className={`py-3 border-t border-[#F3EDE6]/15 flex flex-col gap-0.5 ${
                        idx === arr.length - 1 ? 'border-b' : ''
                      }`}
                    >
                      <b className="font-medium text-[16.5px] text-[#F3EDE6]">
                        {b}
                      </b>
                      <span className="text-[14px] text-[#F3EDE6]/70">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 items-start">
                <figure className="sm:col-span-3 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-3 transition-transform hover:rotate-0 hover:scale-[1.02]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/award-cosmo-stage.jpg"
                    alt="Lovneet receiving the Cosmopolitan Nutritionist of the Year award on stage"
                    className="w-full h-[220px] sm:h-[260px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1 truncate">
                    Nutritionist of the Year
                  </figcaption>
                </figure>
                <figure className="sm:col-span-3 sm:mt-7 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl rotate-2 transition-transform hover:rotate-0 hover:scale-[1.02]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/award-wellbeing.jpg"
                    alt="Lovneet receiving the Emerging Leader trophy at the Wellbeing Awards"
                    className="w-full h-[220px] sm:h-[260px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1 truncate">
                    Emerging Leader
                  </figcaption>
                </figure>
                <figure className="col-span-2 sm:col-span-4 sm:col-start-2 sm:-mt-8 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-1 z-[2] transition-transform hover:rotate-0 hover:scale-[1.02]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/award-bitiya.jpg"
                    alt="Lovneet receiving the Bitiya Gaurav Award"
                    className="w-full h-[200px] sm:h-[220px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1 truncate">
                    Bitiya Gaurav Award
                  </figcaption>
                </figure>
              </div>
            </article>
          )}

          {cur === 1 && (
            <article
              id="bp1"
              role="tabpanel"
              className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-[72px] items-center animate-rise"
            >
              <div>
                <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#D9B985] mb-2.5">
                  Chapter 02
                </p>
                <h3 className="text-[clamp(26px,2.8vw,38px)] font-normal leading-[1.15] text-[#F3EDE6] mb-4">
                  Grateful for the trust of top organisations.
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#F3EDE6]/80 max-w-[34em]">
                  Hospitals, sports bodies and colleges have relied on
                  Lovneet&rsquo;s expertise, from patient care to elite
                  athletes.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ['Hospital', 'Fortis Hospitals', 'Consultant', '-rotate-1'],
                  ['Sport', 'Sports Authority of India', 'Consultant', 'rotate-1 sm:mt-4'],
                  ['Sport', 'Commonwealth Games Federation', 'Nutritionist for elite athletes', 'rotate-1'],
                  ['Education', 'IHM Pusa', 'Visiting faculty member', '-rotate-1 sm:mt-4'],
                ].map(([sm, b, sp, rot]) => (
                  <div
                    key={b}
                    className={`p-5 rounded-[6px] bg-[#FFFDF9] text-[#1E2A24] shadow-xl flex flex-col gap-1 ${rot}`}
                  >
                    <small className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A07C46]">
                      {sm}
                    </small>
                    <b className="text-[19px] font-medium mt-1">{b}</b>
                    <span className="say text-[18px] text-[#4A4A45]">{sp}</span>
                  </div>
                ))}
              </div>
            </article>
          )}

          {cur === 2 && (
            <article
              id="bp2"
              role="tabpanel"
              className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-[72px] items-center animate-rise"
            >
              <div>
                <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#D9B985] mb-2.5">
                  Chapter 03
                </p>
                <h3 className="text-[clamp(26px,2.8vw,38px)] font-normal leading-[1.15] text-[#F3EDE6] mb-4">
                  My shows helped me make nutrition simple for everyone.
                </h3>
                <ul className="list-none p-0 m-0">
                  {[
                    ['Headlines Today', 'Nutrition segments on national TV'],
                    ['Restaurant Spy', "The Men's Health Show"],
                    ['Podcast host', 'Red FM 93.5'],
                  ].map(([b, s], idx, arr) => (
                    <li
                      key={b}
                      className={`py-3 border-t border-[#F3EDE6]/15 flex flex-col gap-0.5 ${
                        idx === arr.length - 1 ? 'border-b' : ''
                      }`}
                    >
                      <b className="font-medium text-[16.5px] text-[#F3EDE6]">
                        {b}
                      </b>
                      <span className="text-[14px] text-[#F3EDE6]/70">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-4">
                <figure className="w-[85%] p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/tv-headlines.jpg"
                    alt="Lovneet presenting a nutrition segment on Headlines Today"
                    className="w-full h-[220px] sm:h-[260px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    On Headlines Today
                  </figcaption>
                </figure>
                <figure className="w-[70%] self-end -mt-12 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl rotate-2 z-[2]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/tv-restaurant-spy.jpg"
                    alt="Lovneet hosting Restaurant Spy on The Men's Health Show"
                    className="w-full h-[190px] sm:h-[220px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    Restaurant Spy
                  </figcaption>
                </figure>
              </div>
            </article>
          )}

          {cur === 3 && (
            <article
              id="bp3"
              role="tabpanel"
              className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-[72px] items-center animate-rise"
            >
              <div>
                <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#D9B985] mb-2.5">
                  Chapter 04
                </p>
                <h3 className="text-[clamp(26px,2.8vw,38px)] font-normal leading-[1.15] text-[#F3EDE6] mb-4">
                  Nutrition that makes headlines for the right reasons.
                </h3>
                <ul className="list-none p-0 m-0">
                  {[
                    ['NDTV Food', 'Does coffee help or harm your skin?'],
                    ['NDTV', '3 signs why your hairfall is not stopping'],
                    ['News Karnataka', '5 summer foods that soothe your gut'],
                    ["Men's Health", 'The Big Indian Feast, Restaurant Spy'],
                  ].map(([b, s], idx, arr) => (
                    <li
                      key={b}
                      className={`py-3 border-t border-[#F3EDE6]/15 flex flex-col gap-0.5 ${
                        idx === arr.length - 1 ? 'border-b' : ''
                      }`}
                    >
                      <b className="font-medium text-[16.5px] text-[#F3EDE6]">
                        {b}
                      </b>
                      <span className="text-[14px] text-[#F3EDE6]/70">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-4">
                <figure className="w-[85%] p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/news-online.jpg"
                    alt="Online news articles quoting Lovneet on NDTV Food, NDTV and News Karnataka"
                    className="w-full h-[220px] sm:h-[260px] object-cover object-left-top rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    Quoted online
                  </figcaption>
                </figure>
                <figure className="w-[70%] self-end -mt-12 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl rotate-2 z-[2]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/news-magazine.jpg"
                    alt="Men's Health magazine feature, The Big Indian Feast, with Lovneet"
                    className="w-full h-[180px] sm:h-[210px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    In Men&rsquo;s Health
                  </figcaption>
                </figure>
              </div>
            </article>
          )}

          {cur === 4 && (
            <article
              id="bp4"
              role="tabpanel"
              className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-[72px] items-center animate-rise"
            >
              <div>
                <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#D9B985] mb-2.5">
                  Chapter 05
                </p>
                <h3 className="text-[clamp(26px,2.8vw,38px)] font-normal leading-[1.15] text-[#F3EDE6] mb-4">
                  Author of{' '}
                  <em className="say text-[#D9B985]">50 Desi Super Drinks.</em>
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#F3EDE6]/80 mb-4 max-w-[34em]">
                  Traditional Indian drinks for everyday health, with a foreword
                  by Sanjeev Kapoor. Soha Ali Khan calls it &ldquo;a must read
                  for anyone looking for simple, long-term solutions to
                  nutrition, diet and healthy living.&rdquo;
                </p>
                <Link
                  href="/stories#ceq"
                  className="inline-flex items-center gap-1.5 text-[#9FD9B5] font-medium underline underline-offset-4"
                >
                  What well-known readers said →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-6 gap-4 items-start">
                <figure className="sm:col-span-3 sm:row-span-2 p-2.5 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/book-cover.jpg"
                    alt="Cover of 50 Desi Super Drinks by Lovneet Batra, foreword by Sanjeev Kapoor"
                    className="w-full h-auto object-cover rounded-[3px]"
                  />
                </figure>
                <figure className="sm:col-span-3 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl rotate-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/author-signing.jpg"
                    alt="Lovneet signing copies in a bookshop"
                    className="w-full h-[180px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    Book signing
                  </figcaption>
                </figure>
                <figure className="sm:col-span-3 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/author-bookshop.jpg"
                    alt="Lovneet holding her book in a bookshop"
                    className="w-full h-[180px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    At the bookshop
                  </figcaption>
                </figure>
              </div>
            </article>
          )}

          {cur === 5 && (
            <article
              id="bp5"
              role="tabpanel"
              className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-[72px] items-center animate-rise"
            >
              <div>
                <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#D9B985] mb-2.5">
                  Chapter 06
                </p>
                <h3 className="text-[clamp(26px,2.8vw,38px)] font-normal leading-[1.15] text-[#F3EDE6] mb-4">
                  Sharing the power of good nutrition from every stage.
                </h3>
                <ul className="list-none p-0 m-0">
                  {[
                    ['FICCI FLO', 'Interactive session on food and health'],
                    ['Go Red for Women', 'Heart health awareness for women'],
                    ['Community work', 'Nutrition support for mothers'],
                  ].map(([b, s], idx, arr) => (
                    <li
                      key={b}
                      className={`py-3 border-t border-[#F3EDE6]/15 flex flex-col gap-0.5 ${
                        idx === arr.length - 1 ? 'border-b' : ''
                      }`}
                    >
                      <b className="font-medium text-[16.5px] text-[#F3EDE6]">
                        {b}
                      </b>
                      <span className="text-[14px] text-[#F3EDE6]/70">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 items-start">
                <figure className="sm:col-span-3 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/stage-ficci.jpg"
                    alt="Lovneet speaking with a microphone at a FICCI FLO interactive session"
                    className="w-full h-[220px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    FICCI FLO session
                  </figcaption>
                </figure>
                <figure className="sm:col-span-3 sm:mt-7 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl rotate-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/go-red.jpg"
                    alt="Lovneet at a Go Red for Women heart health event"
                    className="w-full h-[220px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    Go Red for Women
                  </figcaption>
                </figure>
                <figure className="col-span-2 sm:col-span-4 sm:col-start-2 sm:-mt-8 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-1 z-[2]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/community-moms.jpg"
                    alt="Lovneet with a group of women at a community nutrition programme"
                    className="w-full h-[200px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    Working with mothers
                  </figcaption>
                </figure>
              </div>
            </article>
          )}

          {cur === 6 && (
            <article
              id="bp6"
              role="tabpanel"
              className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-[72px] items-center animate-rise"
            >
              <div>
                <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#D9B985] mb-2.5">
                  Chapter 07
                </p>
                <h3 className="text-[clamp(26px,2.8vw,38px)] font-normal leading-[1.15] text-[#F3EDE6] mb-4">
                  Along the way.
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#F3EDE6]/80 max-w-[34em]">
                  Moments with people who share a love for food, fitness and
                  health.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-6 gap-4 items-start">
                <figure className="sm:col-span-3 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/with-milind-soman.jpg"
                    alt="Lovneet with Milind Soman at a Women's Health event"
                    className="w-full h-[220px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    With Milind Soman
                  </figcaption>
                </figure>
                <figure className="sm:col-span-3 sm:mt-7 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl rotate-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/with-mary-kom.jpg"
                    alt="Lovneet with boxer Mary Kom"
                    className="w-full h-[220px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    With Mary Kom
                  </figcaption>
                </figure>
                <figure className="col-span-2 sm:col-span-4 sm:col-start-2 sm:-mt-8 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-1 z-[2]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/journey/with-vikas-khanna.jpg"
                    alt="Lovneet with chef Vikas Khanna"
                    className="w-full h-[200px] object-cover rounded-[3px]"
                  />
                  <figcaption className="say text-[17px] text-[#3B3A36] mt-2 px-1">
                    With Vikas Khanna
                  </figcaption>
                </figure>
              </div>
            </article>
          )}

          {cur === 7 && (
            <article
              id="bp7"
              role="tabpanel"
              className="w-full grid grid-cols-1 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-[72px] items-center animate-rise"
            >
              <div>
                <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#D9B985] mb-2.5">
                  Chapter 08
                </p>
                <h3 className="text-[clamp(26px,2.8vw,38px)] font-normal leading-[1.15] text-[#F3EDE6] mb-4">
                  Proud member of.
                </h3>
                <p className="text-[16px] leading-[1.6] text-[#F3EDE6]/80 max-w-[34em]">
                  Part of the professional bodies that keep nutrition practice
                  honest and up to date.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  ['India', 'Indian Dietetic Association', 'Member', '-rotate-1'],
                  ['USA', 'American Dietetic Association', 'Member, eatright PRO', 'rotate-1 sm:mt-4'],
                  ['Industry', 'FICCI FLO Indore', 'Advisory Council member, 2020–21', 'rotate-1'],
                  ['Wellness', 'IHW Council', 'Good Food Ambassador', '-rotate-1 sm:mt-4'],
                ].map(([sm, b, sp, rot]) => (
                  <div
                    key={b}
                    className={`p-5 rounded-[6px] bg-[#FFFDF9] text-[#1E2A24] shadow-xl flex flex-col gap-1 ${rot}`}
                  >
                    <small className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#A07C46]">
                      {sm}
                    </small>
                    <b className="text-[19px] font-medium mt-1">{b}</b>
                    <span className="say text-[18px] text-[#4A4A45]">{sp}</span>
                  </div>
                ))}
              </div>
            </article>
          )}
        </div>

        {/* Bottom Prev / Next Bar */}
        <div className="flex items-center justify-between gap-4 mt-8 md:mt-11 pt-5 border-t border-[#F3EDE6]/15">
          <button
            type="button"
            onClick={() => go(cur - 1)}
            aria-label="Previous chapter"
            className="w-11 h-11 rounded-full border border-[#F3EDE6]/30 text-[#F3EDE6] flex items-center justify-center hover:border-[#F3EDE6] cursor-pointer"
          >
            <svg viewBox="0 0 20 20" aria-hidden="true" className="w-[18px] h-[18px]">
              <path
                d="M12 4l-6 6 6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <p
            aria-live="polite"
            className="m-0 text-[14px] tracking-[0.1em] text-[#F3EDE6]/70"
          >
            {cur + 1} / {N}
          </p>

          <button
            type="button"
            onClick={() => go(cur + 1)}
            className="min-h-[44px] px-4 sm:px-5 rounded-full bg-[#F3EDE6] text-[#1E4D3A] font-medium text-[14px] sm:text-[15px] cursor-pointer hover:bg-white transition-colors"
          >
            Next: {CHAPTERS[(cur + 1) % N].label} →
          </button>
        </div>
      </div>
    </section>
  );
};
