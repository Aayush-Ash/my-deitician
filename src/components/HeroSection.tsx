'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const SLIDES = [
  {
    src: '/img/hero-lovneet.jpg',
    width: 606,
    height: 700,
    alt: 'Lovneet Batra, clinical nutritionist, in a white coat among fresh greens',
  },
  {
    src: '/img/hero-lovneet-2.jpg',
    width: 350,
    height: 420,
    alt: 'Lovneet Batra smiling, in a green silk shirt',
  },
  {
    src: '/img/hero-lovneet-3.jpg',
    width: 228,
    height: 274,
    alt: 'Lovneet Batra at a table with fresh salads and drinks',
  },
];

export const HeroSection: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setIdx((prev) => (prev + 1) % SLIDES.length);
      }
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused]);

  const whatsappUrl =
    'https://wa.me/919811000000?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20a%20consultation%20with%20Lovneet.';

  return (
    <section
      aria-labelledby="h1"
      className="relative isolate hero-glow pt-8 pb-12 lg:pt-12 lg:pb-16"
    >
      <div className="relative z-10 max-w-[1040px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_0.92fr] gap-12 lg:gap-16 items-start">
        {/* Left Column: Eyebrow, H1, Subtitle, Intro, Divider, Quote, Badge, Stats, CTAs */}
        <div className="flex flex-col">
          <h1
            id="h1"
            className="font-light tracking-[-0.025em] text-[var(--ink)] m-0"
          >
            <span className="block mb-3 text-[13px] font-semibold leading-[1.3] tracking-[0.14em] uppercase text-[var(--kick)]">
              Clinical nutritionist &amp; author
            </span>
            <span className="block text-4xl lg:text-[44px] font-medium tracking-[-0.03em] leading-tight">
              Lovneet Batra
            </span>
            <span className="block mt-1.5 text-[22px] lg:text-[26px] font-light leading-[1.2] tracking-[-0.015em] text-[var(--ink)]">
              <strong className="font-semibold">Award-winning</strong> clinical
              nutritionist.
            </span>
          </h1>

          <p className="mt-4 text-[17px] lg:text-[18px] font-light text-[var(--mut)] max-w-[38ch] leading-[1.6] m-0">
            Food is more powerful than you think. With the science of
            nutrition, a clear strategy and changes that feel easy, we help you
            feel your best and live well, every day.
          </p>

          <div aria-hidden="true" className="border-t border-white/10 my-6" />

          {/* Quote, Award Badge & Stats */}
          <div className="flex flex-col">
            <p className="say text-[19px] sm:text-[21px] leading-[1.35] text-[var(--ink)] max-w-[28em] m-0 mb-5">
              &ldquo;We don&rsquo;t just give you a plan. We walk with you until
              healthy becomes your way of life.&rdquo;
              <span className="block mt-1.5 text-[17px] text-[var(--kick)]">
                Lovneet
              </span>
            </p>

            <a
              href="#aq"
              aria-label="Nutritionist of the Year, Popular Choice, Cosmopolitan Blogger Awards 2024–25. See the award."
              className="relative hbadge-gold inline-flex items-center self-start w-max max-w-full gap-3 p-1.5 pr-3 sm:p-2 sm:pr-4 rounded-[20px] bg-[var(--surf)] border border-[var(--line)] shadow-[0_18px_36px_-20px_rgba(22,60,45,0.5)] text-[var(--ink)] no-underline hover:-translate-y-0.5 transition-transform"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/award-cosmo-sq.jpg"
                width={800}
                height={800}
                alt=""
                className="w-11 h-11 sm:w-14 sm:h-14 rounded-[11px] sm:rounded-[14px] object-cover bg-[#EDE8E3] shrink-0"
              />
              <span>
                <small className="block text-[10px] sm:text-[11px] font-semibold tracking-[0.1em] uppercase text-[var(--kick)] leading-[1.3]">
                  Cosmopolitan · 2024–25
                </small>
                <b className="block text-[14px] sm:text-[16px] font-semibold leading-[1.25] mt-0.5">
                  Nutritionist of the Year
                </b>
              </span>
            </a>

            <dl
              aria-label="Lovneet in numbers"
              className="grid grid-cols-3 max-w-[500px] my-6 py-4 border-y border-white/10"
            >
              <div className="pr-3 sm:pr-5 flex flex-col gap-1.5">
                <dt className="text-[24px] sm:text-[clamp(26px,2.4vw,30px)] font-semibold leading-none tracking-[-0.02em] text-[var(--ink)]">
                  15+
                </dt>
                <dd className="m-0 text-[12px] sm:text-[13px] leading-[1.35] text-[var(--mut)]">
                  Years in clinical practice
                </dd>
              </div>
              <div className="px-3 sm:px-5 border-l border-white/10 flex flex-col gap-1.5">
                <dt className="text-[24px] sm:text-[clamp(26px,2.4vw,30px)] font-semibold leading-none tracking-[-0.02em] text-[var(--ink)]">
                  10,000+
                </dt>
                <dd className="m-0 text-[12px] sm:text-[13px] leading-[1.35] text-[var(--mut)]">
                  Clients helped
                </dd>
              </div>
              <div className="pl-3 sm:pl-5 border-l border-white/10 flex flex-col gap-1.5">
                <dt className="flex items-baseline gap-1 text-[24px] sm:text-[clamp(26px,2.4vw,30px)] font-semibold leading-none tracking-[-0.02em] text-[var(--ink)]">
                  <span>4.9</span>
                  <span
                    className="text-[#E0A526] text-[0.65em] -translate-y-0.5"
                    aria-hidden="true"
                  >
                    ★
                  </span>
                </dt>
                <dd className="m-0 text-[12px] sm:text-[13px] leading-[1.35] text-[var(--mut)]">
                  Google rating, 300+ reviews
                </dd>
              </div>
            </dl>
          </div>

          <div
            id="heroacts"
            className="flex flex-col items-stretch sm:items-start gap-3"
          >
            <Link
              href="#enquire"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[54px] px-[28px] rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-[16px] font-medium transition-all hover:-translate-y-[1px]"
            >
              <span>Request a consultation</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[54px] px-6 rounded-full border-[1.5px] border-[var(--ink)] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] text-[16px] font-medium transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="w-5 h-5 fill-none stroke-current"
                strokeWidth="1.7"
                strokeLinejoin="round"
              >
                <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
                <path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1.2-1.2 1.8.9-.3 1.5c-3.6.4-7.7-3.7-7.3-7.3l1.5-.3.9 1.8z" />
              </svg>
              <span>Let&rsquo;s connect on WhatsApp</span>
            </a>
          </div>

          <p className="inline-flex items-center gap-2.5 mt-4 text-[14px] font-medium text-[var(--ink)] m-0">
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[var(--care)] pulse-dot shrink-0"
            />
            <span>Online consultations · India &amp; worldwide</span>
          </p>
        </div>

        {/* Right Column: Carousel Portrait Card aligned beside intro/lower-middle */}
        <figure className="pic-card relative w-full max-w-[440px] mx-auto lg:mx-0 lg:justify-self-end lg:self-center pt-3 pr-3 md:pt-[18px] md:pr-[18px] mb-1">
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Photos of Lovneet Batra"
            className="relative z-[1] rounded-[24px] overflow-hidden aspect-[4/5] bg-[var(--sunk)] shadow-[0_30px_60px_-36px_rgba(22,60,45,0.55)]"
          >
            <div
              className="flex h-full transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.2,1)]"
              style={{ transform: `translateX(${-idx * 100}%)` }}
            >
              {SLIDES.map((s, sIdx) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.src}
                  src={s.src}
                  width={s.width}
                  height={s.height}
                  alt={s.alt}
                  aria-hidden={sIdx !== idx}
                  fetchPriority={sIdx === 0 ? 'high' : 'auto'}
                  loading={sIdx === 0 ? 'eager' : 'lazy'}
                  draggable={false}
                  className={`flex-none w-full h-full object-cover object-[center_20%] transition-transform duration-[6000ms] ease-out select-none ${
                    sIdx === idx ? 'scale-100' : 'scale-105'
                  }`}
                />
              ))}
            </div>

            {/* Top-Right Horizontal Slide Controls */}
            <div className="absolute top-3 right-3 md:top-4 md:right-4 flex flex-row items-center pr-2.5 rounded-full bg-[color-mix(in_srgb,var(--surf)_76%,transparent)] backdrop-blur-md shadow-[0_8px_20px_-10px_rgba(22,60,45,0.5)]">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                className="w-10 h-10 rounded-full text-[var(--ink)] flex items-center justify-center cursor-pointer"
              >
                <svg viewBox="0 0 16 16" aria-hidden="true" className="w-[13px] h-[13px] fill-current">
                  {paused ? (
                    <path d="M5 3l8 5-8 5z" />
                  ) : (
                    <path d="M4 3h3v10H4zM9 3h3v10H9z" />
                  )}
                </svg>
              </button>
              <div className="flex flex-row">
                {SLIDES.map((s, sIdx) => (
                  <button
                    key={s.src}
                    type="button"
                    aria-label={`Show photo ${sIdx + 1} of ${SLIDES.length}`}
                    aria-current={sIdx === idx}
                    onClick={() => {
                      setIdx(sIdx);
                      setPaused(true);
                    }}
                    className="w-[22px] h-10 flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`block h-[7px] rounded-full transition-all duration-300 ${
                        sIdx === idx
                          ? 'w-[18px] bg-[var(--pri)] opacity-100'
                          : 'w-[7px] bg-[var(--ink)] opacity-35'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
};
