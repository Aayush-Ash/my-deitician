import React from 'react';

const WHAT_YOU_GET = [
  {
    b: 'A plan built on your reports',
    small: 'Your blood work, history and routine come first. No templates.',
  },
  {
    b: 'The food you already love',
    small: 'Indian home cooking, adjusted, not replaced. No starving.',
  },
  {
    b: 'Gaps found and filled',
    small: 'Fortification where your body is falling short.',
  },
  {
    b: 'Regular check-ins',
    small: 'Your plan changes as your body does.',
  },
  {
    b: 'Your doctor in the loop',
    small: 'For conditions under treatment, we plan alongside them.',
  },
];

const WHAT_CHANGES = [
  { pre: 'More energy through the day, and better sleep at night' },
  { pre: 'Progress you can see in your reports, not just on the scale' },
  {
    pre: 'Small, ',
    b1: 'doable',
    mid: ' habits that ',
    b2: 'last for years',
    post: ', not weeks',
  },
  { pre: 'Enjoying food again, without the guilt' },
];

export const WhyNutritionSection: React.FC = () => {
  return (
    <section
      aria-labelledby="mq"
      className="max-w-[860px] mx-auto px-[max(5vw,20px)] pt-[clamp(48px,7vw,96px)] pb-[clamp(24px,4vw,48px)] text-left sm:text-center"
    >
      <p className="kick mb-2.5">My philosophy</p>
      <h2
        id="mq"
        className="text-[clamp(32px,4.2vw,52px)] font-normal leading-[1.08] tracking-[-0.025em] text-[var(--ink)] mt-2 mb-5"
      >
        Why it works for you
      </h2>

      <p className="text-[clamp(20px,2.1vw,27px)] leading-[1.5] tracking-[-0.01em] text-[var(--ink)] max-w-[34em] sm:mx-auto m-0">
        Every meal is a chance to feel a little better. What you eat shapes your
        energy, your mood, your sleep and your health, every single day.
      </p>

      <p className="text-[clamp(17px,1.5vw,19px)] leading-[1.55] text-[var(--mut)] max-w-[36em] sm:mx-auto mt-5 m-0">
        <b className="font-semibold text-[var(--ink)]">
          Chosen with care, food can change more than you imagine.
        </b>{' '}
        My work is to understand your body, and make that change feel easy.
      </p>

      <p className="mt-8 mb-0 text-[13px] font-semibold tracking-[0.14em] uppercase text-[var(--kick)] text-left">
        What you get
      </p>
      <ul className="list-none mt-4 p-0 grid gap-4 max-w-[40em] text-left">
        {WHAT_YOU_GET.map((item) => (
          <li key={item.b} className="relative pl-7">
            <span
              aria-hidden="true"
              className="absolute left-1 top-[0.55em] w-2.5 h-2.5 rounded-full bg-[var(--care)] shadow-[0_0_0_4px_rgba(59,170,114,0.28)]"
            />
            <span className="flex flex-col gap-0.5">
              <b className="text-[clamp(20px,2vw,24px)] leading-[1.25] font-semibold text-[var(--ink)]">
                {item.b}
              </b>
              <small className="text-[clamp(16px,1.4vw,18px)] leading-[1.4] text-[var(--mut)]">
                {item.small}
              </small>
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-9 mb-0 text-[13px] font-semibold tracking-[0.14em] uppercase text-[var(--kick)] text-left">
        What changes
      </p>
      <ul className="list-none mt-3.5 p-0 grid gap-2.5 max-w-[40em] text-left">
        {WHAT_CHANGES.map((c, idx) => (
          <li
            key={idx}
            className="relative pl-7 text-[clamp(17px,1.5vw,19px)] leading-[1.4] text-[var(--mut)]"
          >
            <span
              aria-hidden="true"
              className="absolute left-[5px] top-[0.62em] w-[7px] h-[7px] rounded-full bg-[var(--kick)]"
            />
            {c.pre}
            {c.b1 && <b className="font-semibold text-[var(--ink)]">{c.b1}</b>}
            {c.mid}
            {c.b2 && <b className="font-semibold text-[var(--ink)]">{c.b2}</b>}
            {c.post}
          </li>
        ))}
      </ul>

      <p className="mt-7 text-[clamp(17px,1.5vw,19px)] text-[var(--mut)] text-left max-w-[38em]">
        Because every goal runs on your health: the career you&rsquo;re
        building, the family you keep up with, a healthy pregnancy, growing older
        with strength.
      </p>

      <p className="say mt-5 text-[clamp(22px,2.2vw,28px)] text-[var(--ink)]">
        Your health starts with what you eat.
      </p>

      <div className="mt-6 flex flex-col items-start sm:items-center gap-0.5">
        <span
          aria-hidden="true"
          className="w-10 h-px bg-[var(--line)] mb-3.5 block"
        />
        <span className="say text-[clamp(26px,2.6vw,34px)] text-[var(--pri)] leading-[1.1]">
          Lovneet Batra
        </span>
        <small className="text-[12px] tracking-[0.12em] uppercase text-[var(--mut)]">
          Clinical nutritionist
        </small>
      </div>
    </section>
  );
};
