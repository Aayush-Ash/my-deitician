'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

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

const GOALS = [
  {
    g: 'Steady energy all day',
    programId: 'weight',
    programName: 'Weight & Metabolic Health',
    tip: 'Add a protein to breakfast: curd, paneer, eggs or a besan chilla.',
  },
  {
    g: 'A weight I feel good at',
    programId: 'weight',
    programName: 'Weight & Metabolic Health',
    tip: 'Start lunch with a bowl of sabzi or salad before the roti and rice.',
  },
  {
    g: 'Regular, easier cycles',
    programId: 'hormonal',
    programName: 'Hormonal Health',
    tip: 'Swap the evening biscuits with your chai for a handful of roasted chana.',
  },
  {
    g: 'A calm, happy gut',
    programId: 'gut',
    programName: 'Gut & Holistic Health',
    tip: 'Finish dinner two to three hours before bed, and add homemade curd at lunch.',
  },
  {
    g: 'Clearer skin, stronger hair',
    programId: 'hormonal',
    programName: 'Hormonal Health',
    tip: 'Stir a spoon of mixed seeds into breakfast: pumpkin, sunflower and flax.',
  },
  {
    g: 'A healthy pregnancy',
    programId: 'mothers',
    programName: 'Mothers & Mothers-to-be',
    tip: 'Keep soaked almonds and a couple of dates ready for mid-morning.',
  },
  {
    g: 'A happy little eater',
    programId: 'mothers',
    programName: 'Mothers & Mothers-to-be',
    tip: "Let your child wash and pick one vegetable for tonight's dinner.",
  },
];

export const HeroSection: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const selectGoal = useCallback((idx: number) => {
    setSelectedIdx(idx);
    const goal = GOALS[idx];
    try {
      window.sessionStorage.setItem('nbl-goal', String(idx));
      window.dispatchEvent(
        new CustomEvent('nbl:select-program', { detail: goal.programId })
      );
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem('nbl-goal');
      if (saved !== null) {
        const idx = Number(saved);
        if (idx >= 0 && idx < GOALS.length) {
          selectGoal(idx);
        }
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setPaused(true);
      }
    } catch {
      // Ignore
    }
  }, [selectGoal]);

  useEffect(() => {
    if (paused || hoverPaused) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setSlideIdx((prev) => (prev + 1) % SLIDES.length);
      }
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, hoverPaused]);

  const goToSlide = (idx: number, userInitiated = false) => {
    setSlideIdx((idx + SLIDES.length) % SLIDES.length);
    if (userInitiated) setPaused(true);
  };

  const selectedGoal = selectedIdx !== null ? GOALS[selectedIdx] : null;
  const whatsappUrl =
    "https://wa.me/919811000000?text=Hello%20Nutrition%20by%20Lovneet%2C%20I%27d%20like%20to%20request%20a%20consultation.";

  return (
    <section aria-labelledby="h1">
      <div className="max-w-[1240px] mx-auto px-[max(5vw,16px)] py-[clamp(36px,6vw,88px)] flex flex-col md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,450px)] gap-[clamp(28px,5vw,80px)] md:items-center">
        {/* Copy Column (contents on mobile so elements reorder around the arch cleanly) */}
        <div className="contents md:flex md:flex-col md:gap-[26px] md:self-start md:pt-[clamp(0px,5vw,72px)]">
          <h1
            id="h1"
            className="order-1 font-light tracking-[-0.03em] text-[clamp(38px,9vw,76px)] leading-[0.98] text-[#12383B]"
          >
            <span className="md:whitespace-nowrap">Clinical nutrition,</span>{' '}
            <span className="whitespace-nowrap">
              <strong className="font-semibold">personally</strong> led.
            </span>
          </h1>

          <p className="order-2 text-[19px] font-light text-[#4D6365] max-w-[32em] leading-[1.6]">
            Lovneet Batra is an award-winning clinical nutritionist with 15+
            years in practice.{' '}
            <span className="hidden sm:inline">
              Every plan is built on medical science and real Indian food,
              starting with your life, your labs and your kitchen.
            </span>
          </p>

          <div className="order-4 flex flex-col sm:flex-row flex-wrap gap-3">
            <a
              href="#enquire"
              className="group inline-flex items-center justify-center gap-2.5 min-h-[54px] px-7 rounded-full bg-[#195A5F] hover:bg-[#134A4E] text-white text-[16px] font-medium transition-all hover:-translate-y-[1px]"
            >
              <span>Request a consultation</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[54px] px-7 rounded-full border-[1.5px] border-[#12383B] text-[#12383B] hover:bg-[#D7EFEC] text-[16px] font-medium transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp the care team</span>
            </a>
          </div>

          <ul
            aria-label="At a glance"
            className="order-5 grid grid-cols-3 gap-2.5 sm:gap-4 mt-2 list-none p-0"
          >
            <li className="border-t border-[#E3D9CE] pt-3.5 text-[14px] text-[#4D6365]">
              <b className="block text-[19px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#12383B] mb-0.5">
                15+ years
              </b>
              in clinical practice
            </li>
            <li className="border-t border-[#E3D9CE] pt-3.5 text-[14px] text-[#4D6365]">
              <b className="block text-[19px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#12383B] mb-0.5">
                Award-winning
              </b>
              clinical nutritionist
            </li>
            <li className="border-t border-[#E3D9CE] pt-3.5 text-[14px] text-[#4D6365]">
              <b className="block text-[19px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#12383B] mb-0.5">
                Published author
              </b>
              50 Desi Super Drinks
            </li>
          </ul>
        </div>

        {/* Visual Right Column: Care Teal Arch + 3-Slide Photo Carousel + Seal + Frosted Finder */}
        <div className="order-3 relative w-full max-w-[450px] mx-auto md:mx-0 md:justify-self-end pt-3 pr-3 sm:pt-[18px] sm:pr-[18px] mt-2 md:mt-0">
          {/* Care Teal Backdrop Arch */}
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-[calc(100%-12px)] sm:w-[calc(100%-18px)] aspect-square sm:aspect-[5/6] rounded-t-full rounded-b-[32px] bg-[#12B8B0] opacity-90"
          />

          {/* Photo Slider inside Front Arch */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Photos of Lovneet Batra"
            tabIndex={0}
            onMouseEnter={() => setHoverPaused(true)}
            onMouseLeave={() => setHoverPaused(false)}
            onFocus={() => setHoverPaused(true)}
            onBlur={() => setHoverPaused(false)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowRight') goToSlide(slideIdx + 1, true);
              if (e.key === 'ArrowLeft') goToSlide(slideIdx - 1, true);
            }}
            onPointerDown={(e) => {
              if (!(e.target as HTMLElement).closest('.sctl-btn')) {
                pointerStartX.current = e.clientX;
              }
            }}
            onPointerUp={(e) => {
              if (pointerStartX.current === null) return;
              const dx = e.clientX - pointerStartX.current;
              pointerStartX.current = null;
              if (Math.abs(dx) > 40) {
                goToSlide(slideIdx + (dx < 0 ? 1 : -1), true);
              }
            }}
            className="relative rounded-t-full rounded-b-[32px] overflow-hidden aspect-square sm:aspect-[5/6] bg-[#D7EFEC] select-none touch-pan-y focus:outline-none focus-visible:ring-2 focus-visible:ring-[#12B8B0]"
          >
            <div
              className="flex h-full transition-transform duration-700 ease-out"
              style={{ transform: `translateX(${-slideIdx * 100}%)` }}
            >
              {SLIDES.map((s, idx) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={s.src}
                  src={s.src}
                  width={s.width}
                  height={s.height}
                  alt={s.alt}
                  aria-roledescription="slide"
                  aria-label={`${idx + 1} of ${SLIDES.length}`}
                  aria-hidden={idx !== slideIdx}
                  draggable={false}
                  className={`flex-[0_0_100%] w-full h-full object-cover object-[center_18%] transition-transform duration-[6000ms] ease-out ${
                    idx === slideIdx ? 'scale-100' : 'scale-[1.06]'
                  }`}
                />
              ))}
            </div>

            {/* Slider Controls */}
            <div className="sctl-btn absolute left-1/2 bottom-[94px] sm:bottom-[164px] -translate-x-1/2 flex items-center gap-0.5 py-0.5 pr-1.5 pl-0.5 rounded-full bg-[#FBF8F4]/75 backdrop-blur-md shadow-soft z-10">
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                className="w-11 h-11 rounded-full text-[#12383B] flex items-center justify-center cursor-pointer"
              >
                {paused ? (
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                    <path d="M5 3l8 5-8 5z" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                    <path d="M4 3h3v10H4zM9 3h3v10H9z" />
                  </svg>
                )}
              </button>
              <div className="flex">
                {SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-label={`Show photo ${idx + 1} of ${SLIDES.length}`}
                    aria-current={idx === slideIdx ? 'true' : 'false'}
                    onClick={() => goToSlide(idx, true)}
                    className="w-7 h-11 flex items-center justify-center cursor-pointer"
                  >
                    <span
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === slideIdx
                          ? 'w-[22px] bg-[#195A5F] opacity-100'
                          : 'w-2 bg-[#12383B] opacity-35'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Floating Tag Badge */}
          <span className="absolute top-[30px] left-3 sm:-left-3.5 inline-flex items-center gap-2 bg-[#FBF8F4] rounded-full py-2 px-4 text-[14px] font-medium text-[#12383B] shadow-soft z-10">
            <span className="w-2 h-2 rounded-full bg-[#12B8B0] ring-4 ring-[#12B8B0]/25" />
            <span>Online · India &amp; worldwide</span>
          </span>

          {/* Floating Seal SVG */}
          <svg
            className="absolute -right-1.5 sm:-right-7 top-[34px] sm:top-[56px] z-10 w-[88px] h-[88px] sm:w-[116px] sm:h-[116px] drop-shadow-md"
            viewBox="0 0 120 120"
            role="img"
            aria-label="Award-winning clinical nutritionist, 15 plus years"
          >
            <defs>
              <path
                id="sealp-hero"
                d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"
              />
            </defs>
            <circle cx="60" cy="60" r="58" fill="#195A5F" />
            <circle
              cx="60"
              cy="60"
              r="52"
              fill="none"
              stroke="#D97F6C"
              strokeWidth="1.5"
            />
            <text fontSize="9.5" fontWeight="500" fill="#F3EDE6">
              <textPath
                href="#sealp-hero"
                textLength="270"
                lengthAdjust="spacing"
              >
                AWARD-WINNING · CLINICAL NUTRITIONIST ·
              </textPath>
            </text>
            <text
              x="60"
              y="64"
              textAnchor="middle"
              fontSize="26"
              fontWeight="600"
              fill="#F3EDE6"
            >
              15+
            </text>
            <text
              x="60"
              y="80"
              textAnchor="middle"
              fontSize="10"
              fill="#12B8B0"
              fontWeight="500"
            >
              YEARS
            </text>
          </svg>

          {/* Overlapping Frosted Glass Care Finder Card */}
          <div
            role="region"
            aria-labelledby="fq"
            className="glass-finder relative z-10 -mt-[80px] mx-3 sm:mt-[-150px] sm:mr-[8%] sm:ml-[-12%] rounded-[28px] p-[18px] sm:p-6 flex flex-col gap-3.5"
          >
            <h2
              id="fq"
              className="text-[24px] sm:text-[26px] font-normal leading-[1.12] tracking-[-0.02em] text-[#12383B]"
            >
              What would you love to feel more of?
            </h2>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Pick one goal"
            >
              {GOALS.map((item, idx) => {
                const pressed = selectedIdx === idx;
                return (
                  <button
                    key={item.g}
                    type="button"
                    aria-pressed={pressed}
                    onClick={() => selectGoal(idx)}
                    className={`min-h-[44px] px-3.5 sm:px-4 rounded-full border text-[14px] sm:text-[15px] transition-colors cursor-pointer ${
                      pressed
                        ? 'bg-[#12B8B0] border-[#12B8B0] text-[#05201F] font-medium'
                        : 'bg-[#FBF8F4] border-[#E3D9CE] text-[#12383B] hover:border-[#12B8B0]'
                    }`}
                  >
                    {item.g}
                  </button>
                );
              })}
            </div>

            {selectedGoal && (
              <div
                aria-live="polite"
                className="flex flex-col gap-2.5 border-t border-[#E3D9CE] pt-3.5 animate-rise"
              >
                <span className="text-[14px] text-[#4D6365]">
                  Your starting point
                </span>
                <p className="text-[24px] font-medium tracking-[-0.02em] text-[#12383B]">
                  {selectedGoal.programName}
                </p>
                <p className="bg-[#F7E2DB] rounded-2xl px-3.5 py-3 text-[15px] text-[#12383B]">
                  <b className="block text-[13px] font-semibold text-[#A24E3C] mb-0.5">
                    One thing to try today
                  </b>
                  {selectedGoal.tip}
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                  <a
                    href="#enquire"
                    className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-full bg-[#195A5F] hover:bg-[#134A4E] text-white text-[15px] font-medium transition-colors"
                  >
                    Start my conversation
                  </a>
                  <Link
                    href="/care-finder"
                    className="min-h-[44px] inline-flex items-center font-medium text-[#195A5F] underline decoration-1 underline-offset-[5px] text-[15px]"
                  >
                    Take the full Care Finder
                  </Link>
                </div>
                <p className="text-[14px] text-[#4D6365]">
                  A starting point, not a diagnosis. The care team shapes it
                  with you.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
