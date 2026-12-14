import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { AboutChaptersBook } from '@/components/AboutChaptersBook';
import { FaqSection } from '@/components/FaqSection';

export const metadata: Metadata = {
  title: 'Beyond the clinic: About Lovneet Batra',
  description:
    'Lovneet Batra beyond the clinic: Cosmopolitan Nutritionist of the Year 2024–25, consultant to Fortis and the Sports Authority of India, TV and radio host, author of 50 Desi Super Drinks.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section
        aria-labelledby="h1"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 pt-[clamp(40px,6vw,88px)] pb-[clamp(40px,5vw,72px)] grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-8 lg:gap-20 items-center"
      >
        <div>
          <p className="kick mb-2.5">About Lovneet</p>
          <h1
            id="h1"
            className="text-[clamp(40px,5vw,68px)] font-light tracking-[-0.025em] leading-[1.03] text-[var(--ink)] mb-4"
          >
            Beyond <strong className="font-semibold">the clinic.</strong>
          </h1>
          <p className="text-[clamp(18px,1.5vw,20px)] font-light text-[var(--mut)] max-w-[30em] mb-4">
            Clinical nutritionist, founder, author and mother. My journey
            started with one purpose: to make nutrition simple, relatable and
            backed by science, for everyone.
          </p>
          <p className="text-[17px] leading-[1.65] text-[var(--mut)] max-w-[38em] mb-5">
            That purpose has taken me from hospital wards and sports arenas to
            TV studios, radio, bookshops and stages across the country.
            Here&rsquo;s a look at the journey so far.
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/lovneet-signature.png"
            width={189}
            height={83}
            alt="Signed, Lovneet Batra"
            className="w-[170px] h-auto brightness-0 invert opacity-90"
          />
        </div>

        <div
          aria-hidden="true"
          className="relative aspect-square max-w-[440px] lg:max-w-[500px] w-full mx-auto"
        >
          <figure className="absolute right-0 top-0 w-[72%] m-0 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-xl -rotate-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/journey/cosmo-phone.jpg"
              width={1264}
              height={1140}
              alt=""
              className="w-full h-auto object-cover rounded-[3px]"
            />
          </figure>
          <figure className="absolute left-0 bottom-0 z-[2] w-[72%] m-0 p-2.5 pb-10 bg-[#FFFDF9] rounded-[6px] shadow-2xl rotate-[2.5deg]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/journey/portrait-red.jpg"
              width={1060}
              height={1140}
              alt=""
              className="w-full h-auto object-cover rounded-[3px]"
            />
            <figcaption className="say text-[16px] sm:text-[18px] text-[#3B3A36] mt-2 px-1 truncate">
              Better food, better nutrition
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Interactive Chapters Book */}
      <AboutChaptersBook />

      {/* Clinical FAQ */}
      <FaqSection />

      {/* Mission Quote */}
      <section
        aria-labelledby="mq"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-6"
      >
        <figure className="m-0 p-[clamp(28px,3.4vw,48px)] rounded-[24px] bg-[var(--surf)] border border-[var(--line)] text-[var(--ink)] flex flex-col gap-7">
          <p id="mq" className="kick m-0">
            What&rsquo;s next
          </p>
          <blockquote className="say text-[clamp(26px,2.6vw,36px)] leading-[1.22] m-0">
            &ldquo;My goal is to strengthen the health support system in the next
            five years, so that every home can manage sickness with food.&rdquo;
          </blockquote>
          <figcaption className="flex flex-wrap items-end justify-between gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/lovneet-signature.png"
              width={189}
              height={83}
              alt="Signed, Lovneet Batra"
              loading="lazy"
              className="w-[170px] h-auto brightness-0 invert opacity-90"
            />
            <span className="text-[13.5px] text-[var(--mut)]">
              Founder, Nutrition by Lovneet
            </span>
          </figcaption>
        </figure>
      </section>

      {/* CTA Band & Social */}
      <section
        aria-labelledby="cq"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-14"
      >
        <div className="bg-[var(--form)] border border-[var(--line)] text-[var(--ink)] rounded-[clamp(28px,3vw,40px)] p-[clamp(28px,5vw,56px)] flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2
              id="cq"
              className="text-[clamp(30px,3.6vw,46px)] font-light tracking-[-0.025em] text-[var(--ink)]"
            >
              Better food, better nutrition. <strong className="font-semibold">Let&rsquo;s begin.</strong>
            </h2>
            <p className="text-[var(--mut)] mt-2 max-w-[30em] m-0">
              Tell us what&rsquo;s going on. The care team will reply within 1
              working day.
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

        <p className="flex flex-wrap gap-x-5 gap-y-2 mt-6 text-[15px] text-[var(--mut)]">
          <span>Follow Lovneet:</span>
          <a
            href="https://www.instagram.com/lovneetb"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--pri)] font-medium hover:underline"
          >
            Instagram ↗
          </a>
          <a
            href="https://www.youtube.com/c/LovneetBatra"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--pri)] font-medium hover:underline"
          >
            YouTube ↗
          </a>
          <a
            href="https://www.facebook.com/nutritionbylovneet/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--pri)] font-medium hover:underline"
          >
            Facebook ↗
          </a>
          <a
            href="https://x.com/lovneetbatra"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--pri)] font-medium hover:underline"
          >
            X ↗
          </a>
        </p>
      </section>
    </div>
  );
}
