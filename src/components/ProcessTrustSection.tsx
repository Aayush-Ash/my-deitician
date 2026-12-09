import React from 'react';

const STEPS = [
  {
    num: '1',
    title: 'Reach out',
    body: 'Send the form, WhatsApp or email. Whichever is easiest for you.',
  },
  {
    num: '2',
    title: 'We reply within 1 working day',
    body: 'By email or WhatsApp, your choice.',
  },
  {
    num: '3',
    title: 'Talk it through',
    body: 'A short discussion about your needs. We recommend a program and share its fee.',
  },
  {
    num: '4',
    title: 'Confirm your consultation',
    body: 'Ready to go ahead? We send a secure payment link, then confirm your time.',
  },
];

export const ProcessTrustSection: React.FC = () => {
  return (
    <section
      aria-labelledby="sh"
      className="py-[clamp(56px,7vw,108px)] bg-[#195A5F] text-[#F3EDE6]"
    >
      <div className="max-w-[1240px] mx-auto px-[max(5vw,16px)]">
        <div className="flex flex-wrap justify-between items-end gap-5 mb-10">
          <div className="flex flex-col gap-3.5 max-w-[660px]">
            <span className="kicker text-[#F3EDE6]">How it works</span>
            <h2
              id="sh"
              className="text-[clamp(34px,4.2vw,54px)] font-light tracking-[-0.03em] leading-[1.04]"
            >
              Begin with a conversation, not a checkout.
            </h2>
            <p className="text-[19px] font-light text-[#F3EDE6]/80 max-w-[32em]">
              No prices to compare and no slots to pick. Tell us what&apos;s
              going on and the care team takes it from there.
            </p>
          </div>
          <a
            href="#enquire"
            className="inline-flex items-center justify-center min-h-[54px] px-7 rounded-full bg-[#F3EDE6] hover:bg-white text-[#195A5F] text-[16px] font-medium transition-colors"
          >
            Send an enquiry
          </a>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 list-none p-0 m-0">
          {STEPS.map((s) => (
            <li
              key={s.num}
              className="pt-7 pr-7 pb-2 border-t border-[#F3EDE6]/20 flex flex-col gap-2"
            >
              <span className="w-11 h-11 rounded-full bg-[#12B8B0] text-[#05201F] flex items-center justify-center text-[18px] font-semibold mb-2.5">
                {s.num}
              </span>
              <h3 className="text-[20px] font-medium leading-[1.3] text-[#F3EDE6]">
                {s.title}
              </h3>
              <p className="text-[15px] text-[#F3EDE6]/80 leading-relaxed">
                {s.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
