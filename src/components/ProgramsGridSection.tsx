'use client';

import React from 'react';

const STAGE_PROGRAMS = [
  {
    num: '01',
    name: 'Wedding Ready',
    forWho: 'Brides, grooms, newlyweds and the wedding family',
    desc: 'Look and feel your best on the day, without crash diets.',
  },
  {
    num: '02',
    name: 'Mother to Be',
    forWho: 'Planning a pregnancy, expecting or new mothers',
    desc: 'We work with your gynaecologist, family and cook, using food and nutrition only, never medicine.',
  },
  {
    num: '03',
    name: 'Mother & Child Nutrition',
    forWho: 'Parents of babies, children and teens',
    desc: "Simple strategies to manage your child's nutrition, while you look after yourself first.",
  },
  {
    num: '04',
    name: 'Healthy Ageing',
    forWho: 'Adults over 50, or a gift for your parents',
    desc: 'Your health reports, turned into everyday meals that keep bones, muscles and energy strong.',
  },
  {
    num: '05',
    name: 'Couple Health',
    forWho: 'Couples sharing one kitchen',
    desc: 'Work towards one health goal together, and keep each other on track.',
  },
  {
    num: '06',
    name: 'Fresher in College',
    forWho: 'Students just starting college',
    desc: 'Canteen food and late nights add weight fast. Learn to eat smart, without missing out.',
  },
];

export const ProgramsGridSection: React.FC = () => {
  const pickProgram = (topic: string) => {
    window.dispatchEvent(new CustomEvent('nbl:set-topics', { detail: [topic] }));
  };

  return (
    <section
      id="programs"
      aria-labelledby="lpq"
      className="py-[clamp(48px,5.5vw,80px)] pb-[clamp(64px,8vw,112px)]"
    >
      <div className="max-w-[1200px] mx-auto px-[max(5vw,20px)] flex flex-col gap-5">
        <header className="grid grid-cols-1 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-4 md:gap-14 items-end mb-4">
          <div>
            <p className="kick mb-2.5">Programs</p>
            <h2
              id="lpq"
              className="text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.025em] text-[var(--ink)] m-0"
            >
              Made for where you are in life.
            </h2>
          </div>
          <p className="text-[clamp(18px,1.5vw,20px)] font-light text-[var(--mut)] max-w-[30em] m-0">
            Each program has grown out of 15+ years of working with all kinds
            of people, at every stage of life. Choose the one that fits you
            today, and we&rsquo;ll shape it around you.
          </p>
        </header>

        {/* Primary Program Feature */}
        <a
          href="#enquire"
          onClick={() => pickProgram('1-on-1 Diet Consultation')}
          className="group flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7 p-[clamp(22px,2.6vw,32px)] rounded-[28px] bg-[var(--form)] border border-[var(--line)] text-[var(--ink)] no-underline hover:border-[var(--pri)] hover:-translate-y-[3px] hover:shadow-[0_18px_40px_-26px_rgba(0,0,0,0.65)] transition-all"
        >
          <span className="flex-1 min-w-0">
            <small className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-[var(--kick)]">
              Primary program · For a health concern
            </small>
            <b className="block text-[clamp(22px,2.2vw,28px)] font-medium tracking-[-0.01em] text-[var(--ink)] mt-1 mb-1.5">
              1-on-1 Diet Consultation
            </b>
            <span className="block text-[15px] leading-[1.5] text-[var(--mut)] max-w-[46em]">
              Bring the issue that&rsquo;s bothering you. You get a plan made
              only for you, with regular check-ins and changes as you go.
            </span>
          </span>
          <span
            aria-hidden="true"
            className="flex-none text-[15px] font-medium px-6 py-3 rounded-full bg-[var(--pri)] group-hover:bg-[var(--priH)] text-[var(--on)] text-center transition-colors"
          >
            Enquire →
          </span>
        </a>

        {/* Divider Heading */}
        <h3
          id="lpoq"
          className="flex items-center gap-3.5 mt-8 mb-1 text-[13px] font-semibold tracking-[0.14em] uppercase text-[var(--kick)]"
        >
          <span>Other programs · For your stage of life</span>
          <span aria-hidden="true" className="flex-1 h-px bg-[var(--line)]" />
        </h3>

        {/* 01..06 Numbered Formal Stage Cards */}
        <ol
          aria-labelledby="lpoq"
          className="list-none m-0 p-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {STAGE_PROGRAMS.map((sp) => (
            <li key={sp.num} className="flex">
              <a
                href="#enquire"
                onClick={() => pickProgram(sp.name)}
                className="group w-full h-full flex flex-col p-[clamp(22px,2.2vw,30px)] rounded-[22px] bg-[var(--surf)] border border-[var(--line)] text-inherit no-underline hover:bg-[#1E4D3A] hover:border-[#1E4D3A] hover:-translate-y-[3px] hover:shadow-[0_22px_44px_-28px_rgba(22,60,45,0.6)] transition-all duration-300"
              >
                <span
                  aria-hidden="true"
                  className="flex items-center gap-3 text-[13px] font-semibold tracking-[0.16em] text-[var(--goldM)] mb-6"
                >
                  <span>{sp.num}</span>
                  <span className="w-7 h-[1.5px] bg-[var(--goldM)]" />
                </span>
                <b className="block text-[clamp(20px,1.8vw,23px)] font-medium tracking-[-0.01em] text-[var(--ink)] group-hover:text-[#F3EDE6] mb-1.5">
                  {sp.name}
                </b>
                <small className="block text-[11.5px] font-semibold tracking-[0.1em] uppercase text-[var(--kick)] group-hover:text-[#9FD9B5] leading-[1.5] mb-3.5">
                  {sp.forWho}
                </small>
                <span className="block text-[15px] leading-[1.55] text-[var(--mut)] group-hover:text-[#F3EDE6]/80">
                  {sp.desc}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-2 mt-auto pt-5 text-[14px] font-medium text-[var(--pri)] group-hover:text-[#F3EDE6]"
                >
                  <span>Enquire</span>
                  <i className="not-italic transition-transform group-hover:translate-x-1">
                    →
                  </i>
                </span>
              </a>
            </li>
          ))}
        </ol>

        {/* Bottom 2-Col Split: Work With My Doctor + Corporate Wellness */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href="#enquire"
            onClick={() => pickProgram('Work With My Doctor')}
            className="flex flex-col items-start gap-5 p-[clamp(22px,2.6vw,30px)] rounded-[28px] bg-[var(--careT)] border border-[#3BAA72]/45 text-inherit no-underline hover:-translate-y-[3px] hover:shadow-[0_18px_40px_-26px_rgba(22,60,45,0.45)] transition-all"
          >
            <div>
              <small className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-[var(--kick)]">
                For conditions under treatment
              </small>
              <b className="block text-[clamp(19px,1.7vw,22px)] font-medium tracking-[-0.01em] text-[var(--ink)] mt-1 mb-1.5">
                Work With My Doctor
              </b>
              <span className="block text-[15px] leading-[1.5] text-[var(--mut)]">
                For critical conditions that need your doctor and nutritionist
                working together. We plan your food in close collaboration with
                your doctor.
              </span>
            </div>
            <span
              aria-hidden="true"
              className="mt-auto text-[15px] font-medium px-5 py-3 rounded-full bg-[var(--pri)] text-[var(--on)] text-center w-full sm:w-auto"
            >
              Enquire →
            </span>
          </a>

          <a
            href="#enquire"
            onClick={() => pickProgram('Corporate Wellness')}
            className="flex flex-col items-start gap-5 p-[clamp(22px,2.6vw,30px)] rounded-[28px] bg-[var(--surf)] border border-dashed border-[var(--mut)]/45 text-inherit no-underline hover:-translate-y-[3px] hover:shadow-[0_18px_40px_-26px_rgba(22,60,45,0.45)] transition-all"
          >
            <div>
              <small className="block text-[12px] font-semibold tracking-[0.1em] uppercase text-[var(--mut)]">
                For teams &amp; workplaces
              </small>
              <b className="block text-[clamp(19px,1.7vw,22px)] font-medium tracking-[-0.01em] text-[var(--ink)] mt-1 mb-1.5">
                Corporate Wellness
              </b>
              <span className="block text-[15px] leading-[1.5] text-[var(--mut)]">
                Bring real change to your organisation by improving your
                employees&rsquo; health, through talks, workshops and team plans.
              </span>
            </div>
            <span
              aria-hidden="true"
              className="mt-auto text-[15px] font-medium px-5 py-3 rounded-full border border-[var(--line)] text-[var(--pri)] text-center w-full sm:w-auto"
            >
              Talk to us →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};
