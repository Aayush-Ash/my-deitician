'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Award, MessageCircle, ShieldCheck } from 'lucide-react';

const SLIDES = [
  {
    src: '/img/hero-lovneet.jpg',
    width: 606,
    height: 700,
    alt: 'Lovneet Batra, clinical nutritionist, in a white coat among fresh greens',
    heading: 'Recently Awarded · Nutritionist of the Year (2024–25)',
  },
  {
    src: '/img/award-cosmo-sq.jpg',
    width: 800,
    height: 800,
    alt: 'Cosmopolitan Blogger Awards 2024–25 Nutritionist of the Year trophy awarded to Lovneet Batra',
    heading: 'Cosmopolitan Blogger Awards · Popular Choice Winner',
  },
  {
    src: '/img/hero-lovneet-2.jpg',
    width: 350,
    height: 420,
    alt: 'Lovneet Batra smiling in a green silk shirt',
    heading: 'MS Dietetics, Michigan State · Ex-Fortis Hospital Consultant',
  },
  {
    src: '/img/hero-lovneet-3.jpg',
    width: 228,
    height: 274,
    alt: 'Lovneet Batra at a table with fresh salads and Indian infusions',
    heading: '15+ Years Clinical Experience · India & Worldwide Online',
  },
];

const HERO_TESTIMONIALS = [
  {
    quote:
      "She didn't hand me a diet. She changed how my whole family eats.",
    attribution: 'Client Care Story · Diabetes & Family Health',
  },
  {
    quote:
      'I lost weight steadily on home-cooked ghar ka khana, and it finally stayed off.',
    attribution: 'Client Care Story · Weight Loss · Individual',
  },
  {
    quote:
      'My cycles are regular again, bloating eased, and my energy stays steady all day.',
    attribution: 'Client Care Story · Hormonal & Gut Health',
  },
  {
    quote:
      'In twelve weeks my cholesterol and sugar markers improved without strict restrictions.',
    attribution: 'Client Care Story · Cardiovascular Health',
  },
  {
    quote:
      'We felt light, glowing, and energized right through every wedding celebration.',
    attribution: 'Client Care Story · Get Fit for Wedding',
  },
];

export const HeroSection: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setSlideIdx((prev) => (prev + 1) % SLIDES.length);
      }
    }, 4000);
    const quoteTimer = window.setInterval(() => {
      if (!document.hidden) {
        setQuoteIdx((prev) => (prev + 1) % HERO_TESTIMONIALS.length);
      }
    }, 4500);
    return () => {
      window.clearInterval(id);
      window.clearInterval(quoteTimer);
    };
  }, []);

  const whatsappUrl =
    'https://wa.me/919811000000?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20a%20consultation%20with%20Lovneet.';

  return (
    <section
      aria-labelledby="h1"
      className="relative isolate hero-glow pt-2 pb-8 lg:pt-5 lg:pb-10"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] gap-6 lg:gap-12 lg:items-start">
        {/* Left Trustworthy Copy Column */}
        <div className="contents lg:flex lg:flex-col lg:gap-4 lg:pt-2">
          <h1
            id="h1"
            className="order-1 lg:order-none font-light tracking-[-0.025em] text-[clamp(36px,8vw,72px)] leading-[1.03] text-[#163F43]"
          >
            <span className="lg:whitespace-nowrap">Clinical nutrition,</span>{' '}
            <span className="whitespace-nowrap">
              <strong className="font-semibold">personally</strong> led.
            </span>
          </h1>

          <p className="order-2 lg:order-none text-[clamp(17px,1.45vw,19px)] font-light text-[#53686A] max-w-[32em] leading-[1.6]">
            Trusted by 10,000+ clients worldwide for honest, science-backed
            nutrition rooted in everyday Indian kitchens.
          </p>

          {/* Award Highlight & Verified Clinical Credentials Strip */}
          <div className="order-4 lg:order-none flex flex-col gap-3.5 pt-1 lg:pt-3 lg:border-t lg:border-[#E3D9CE]">
            <a
              href="#awq"
              className="inline-flex items-center self-start gap-2 px-3.5 py-1.5 rounded-full bg-[#E2F1EE] border border-[#2BB5A5]/40 text-[#1E5358] text-[13px] font-medium no-underline hover:bg-[#1E5358] hover:text-white transition-colors"
            >
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                Recently Awarded · Cosmopolitan Nutritionist of the Year (2024–25)
              </span>
            </a>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[#163F43]">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#23756E]" aria-hidden="true" />
                <span>MS Dietetics, Michigan State</span>
              </span>
              <span className="text-[#53686A]">·</span>
              <span className="inline-flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-[#23756E]" aria-hidden="true" />
                <span>Former Consultant, Fortis Hospitals</span>
              </span>
            </div>

            <dl
              aria-label="Clinical trust facts"
              className="grid grid-cols-3 gap-2.5 sm:gap-4 m-0"
            >
              <div className="flex flex-col gap-0.5">
                <dt className="text-[clamp(24px,2.4vw,30px)] font-medium tracking-[-0.02em] leading-[1.1] text-[#163F43]">
                  15+
                </dt>
                <dd className="m-0 text-[13px] sm:text-[14px] leading-[1.35] text-[#53686A]">
                  years in clinical practice
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-[clamp(24px,2.4vw,30px)] font-medium tracking-[-0.02em] leading-[1.1] text-[#163F43]">
                  10,000+
                </dt>
                <dd className="m-0 text-[13px] sm:text-[14px] leading-[1.35] text-[#53686A]">
                  clients helped globally
                </dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="text-[clamp(24px,2.4vw,30px)] font-medium tracking-[-0.02em] leading-[1.1] text-[#163F43]">
                  4.9
                  <span
                    className="text-[#E0A526] text-[0.8em] ml-1"
                    aria-hidden="true"
                  >
                    ★
                  </span>
                </dt>
                <dd className="m-0 text-[13px] sm:text-[14px] leading-[1.35] text-[#53686A]">
                  Google rating · 300+ reviews
                </dd>
              </div>
            </dl>
          </div>

          <div
            id="heroacts"
            className="order-5 lg:order-none flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1"
          >
            <Link
              href="#enquire"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 rounded-full bg-[#1E5358] hover:bg-[#163F43] text-white text-[16px] font-medium transition-all hover:-translate-y-[1px]"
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
              className="inline-flex items-center justify-center gap-2 min-h-[54px] px-6 rounded-full border-[1.5px] border-[#163F43] text-[#163F43] hover:bg-[#163F43] hover:text-[#F3EDE6] text-[16px] font-medium transition-colors"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>WhatsApp us</span>
            </a>

            <Link
              href="/issues"
              className="min-h-[44px] inline-flex items-center justify-center sm:justify-start px-2 font-medium text-[#1E5358] underline decoration-[1.5px] underline-offset-[6px] text-[15px]"
            >
              Why are you here? →
            </Link>
          </div>
        </div>

        {/* Right Auto-Swapping Trust Slider (zero buttons, dynamic heading pill per slide) */}
        <figure className="order-3 lg:order-none pic-tilt relative w-full max-w-[470px] mx-auto lg:mx-0 lg:justify-self-end pt-2 pr-3 sm:pt-2 sm:pr-4 mb-2 lg:mb-0">
          <div
            aria-label="Automatic recognition and clinic showcase of Lovneet Batra"
            className="relative rounded-[26px] sm:rounded-[32px] overflow-hidden aspect-[4/5] bg-[#E7DFD5] shadow-[0_30px_60px_-36px_rgba(22,63,67,0.55)] select-none"
          >
            {SLIDES.map((s, idx) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={s.src}
                src={s.src}
                width={s.width}
                height={s.height}
                alt={s.alt}
                aria-hidden={idx !== slideIdx}
                draggable={false}
                className={`absolute inset-0 w-full h-full object-cover object-[center_20%] transition-all duration-1000 ease-in-out ${
                  idx === slideIdx
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-[1.04]'
                }`}
              />
            ))}

            {/* Dynamic Slide Trust Heading Pill (No interactive controls) */}
            <div className="absolute top-3.5 left-3.5 right-3.5 z-10 pointer-events-none">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#163F43]/85 backdrop-blur-md text-[#F3EDE6] text-[12px] sm:text-[13px] font-medium shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#2BB5A5] shrink-0" />
                <span className="truncate">{SLIDES[slideIdx].heading}</span>
              </div>
            </div>
          </div>

          {/* Overlapping Moving Testimonial Slider Card */}
          <blockquote
            aria-label="Client testimonials"
            className="relative z-10 -mt-10 ml-0 sm:ml-[-24px] w-[88%] sm:w-[min(82%,380px)] bg-[#FBF8F4] rounded-[24px] p-[18px_20px] sm:p-[20px_24px] shadow-[0_24px_48px_-24px_rgba(22,63,67,0.45)] overflow-hidden"
          >
            <div className="grid">
              {HERO_TESTIMONIALS.map((t, idx) => {
                const isActive = idx === quoteIdx;
                const isPrev =
                  idx ===
                  (quoteIdx - 1 + HERO_TESTIMONIALS.length) %
                    HERO_TESTIMONIALS.length;
                return (
                  <div
                    key={t.attribution}
                    aria-hidden={!isActive}
                    className={`col-start-1 row-start-1 transition-all duration-700 ease-in-out ${
                      isActive
                        ? 'opacity-100 translate-x-0'
                        : isPrev
                          ? 'opacity-0 -translate-x-5 pointer-events-none'
                          : 'opacity-0 translate-x-5 pointer-events-none'
                    }`}
                  >
                    <p className="say text-[18px] sm:text-[20px] leading-[1.3] text-[#163F43]">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <small className="block mt-2.5 text-[13px] sm:text-[14px] text-[#53686A]">
                      {t.attribution}
                    </small>
                  </div>
                );
              })}
            </div>
          </blockquote>
        </figure>
      </div>
    </section>
  );
};
