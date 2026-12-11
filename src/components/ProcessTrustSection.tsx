import React from 'react';

const FLOW_STEPS = [
  {
    n: '1',
    title: 'She listens first',
    body: 'Your history, reports, routine and the food you grew up with.',
  },
  {
    n: '2',
    title: 'A plan built for your kitchen',
    body: 'Real Indian meals, matched to your body and your day.',
  },
  {
    n: '3',
    title: 'She stays with you',
    body: 'Regular check-ins, with your plan adjusted as you change.',
  },
  {
    n: '4',
    title: 'Change that lasts',
    body: 'Habits you keep long after you stop needing her.',
  },
];

export const ProcessTrustSection: React.FC = () => {
  return (
    <section
      aria-labelledby="gq"
      className="pt-2 pb-16 lg:pb-20 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10"
    >
      <div className="flex flex-wrap justify-between items-end gap-x-10 gap-y-4">
        <div>
          <p className="kick mb-3">How it works</p>
          <h2
            id="gq"
            className="text-[clamp(32px,3.8vw,48px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#163F43]"
          >
            Not a diet chart. A partner in your health.
          </h2>
        </div>
        <a
          href="#enquire"
          className="inline-flex items-center gap-1.5 min-h-[44px] font-medium text-[#1E5358] underline decoration-[1.5px] underline-offset-[6px]"
        >
          Start with a conversation →
        </a>
      </div>

      {/* Connected 4-Step Flow Timeline */}
      <ol className="relative grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 mt-10 list-none p-0 m-0">
        {/* Connector Line (Desktop Horizontal / Mobile Vertical) */}
        <span
          aria-hidden="true"
          className="hidden md:block absolute left-6 right-6 top-[23px] h-[2px]"
          style={{
            background:
              'linear-gradient(90deg, #2BB5A5, rgba(43, 181, 165, 0.15))',
          }}
        />
        <span
          aria-hidden="true"
          className="md:hidden absolute left-[23px] top-6 bottom-6 w-[2px]"
          style={{
            background:
              'linear-gradient(180deg, #2BB5A5, rgba(43, 181, 165, 0.15))',
          }}
        />

        {FLOW_STEPS.map((s) => (
          <li
            key={s.n}
            className="relative pl-[72px] md:pl-0 min-h-[48px]"
          >
            <span className="absolute left-0 top-0 md:static w-12 h-12 rounded-full bg-[#1E5358] text-white flex items-center justify-center text-[18px] font-medium shadow-[0_0_0_8px_#F3EDE6] md:mb-[22px]">
              {s.n}
            </span>
            <h3 className="text-[20px] font-medium leading-[1.3] text-[#163F43]">
              {s.title}
            </h3>
            <p className="text-[16px] text-[#53686A] mt-1.5 leading-relaxed">
              {s.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};
