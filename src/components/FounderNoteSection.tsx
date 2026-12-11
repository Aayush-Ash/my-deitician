import React from 'react';
import Link from 'next/link';

const CREDS = [
  {
    b: 'Works with your doctors',
    span: 'and specialists, never against them',
  },
  {
    b: 'Michigan State alum',
    span: 'Food Science & Human Nutrition',
  },
  {
    b: 'Commonwealth & Asian Games',
    span: 'Sports nutrition',
  },
  {
    b: 'Ex-consultant, Fortis',
    span: 'Hospital-grade clinical care',
  },
];

export const FounderNoteSection: React.FC = () => {
  return (
    <section aria-labelledby="aq" className="pt-8 pb-16 lg:pt-10 lg:pb-20">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <p className="kick mb-4">Who you&apos;ll be consulting</p>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-14 items-center">
          <figure className="rounded-t-full rounded-b-[28px] overflow-hidden aspect-[5/6] bg-[#E7DFD5] max-w-[420px] w-full m-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/hero-lovneet-2.jpg"
              width={350}
              height={420}
              alt="Lovneet Batra, smiling, in a green silk shirt"
              loading="lazy"
              className="w-full h-full object-cover object-[center_25%]"
            />
          </figure>

          <div>
            <h2
              id="aq"
              className="text-[clamp(32px,3.8vw,50px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#163F43] mb-5"
            >
              Hi, I&apos;m Lovneet.
            </h2>
            <p className="text-[clamp(18px,1.5vw,20px)] font-light text-[#53686A] max-w-[34em]">
              For over fifteen years I&apos;ve sat across from people who were
              tired of being told what not to eat. My work is the opposite:
              finding what works for your body, with the food already in your
              kitchen.
            </p>
            <p
              className="say text-[34px] leading-none text-[#1E5358] mt-4 mb-7"
              aria-label="Signed, Lovneet"
            >
              Lovneet
            </p>

            <ul
              aria-label="Lovneet's credentials"
              className="grid grid-cols-2 gap-2.5 sm:gap-3.5 mb-3.5 list-none p-0 m-0"
            >
              {CREDS.map((c) => (
                <li
                  key={c.b}
                  className="bg-[#FBF8F4] rounded-[22px] p-4 sm:p-[22px_24px] flex flex-col gap-1"
                >
                  <b className="text-[19px] sm:text-[22px] font-semibold leading-[1.2] tracking-[-0.01em] text-[#163F43]">
                    {c.b}
                  </b>
                  <span className="text-[15px] text-[#53686A]">{c.span}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 items-center p-3.5 pr-5 rounded-[22px] bg-[#FBF8F4] mb-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/img/book-drinks.jpg"
                width={344}
                height={322}
                alt="Cover of 50 Desi Super Drinks by Lovneet Batra"
                loading="lazy"
                className="w-[72px] h-[88px] object-cover rounded-[10px] shadow-[0_10px_20px_-12px_rgba(22,63,67,0.5)]"
              />
              <p className="m-0">
                <small className="block text-[12px] font-medium tracking-[0.14em] uppercase text-[#23756E]">
                  Her book
                </small>
                <b className="block text-[19px] font-semibold leading-[1.3] text-[#163F43]">
                  50 Desi Super Drinks
                </b>
                <span className="block text-[15px] text-[#53686A]">
                  Traditional Indian drinks for everyday health. Featured in The
                  Hindu.
                </span>
              </p>
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 min-h-[44px] font-medium text-[#1E5358] underline decoration-[1.5px] underline-offset-[6px]"
            >
              Read Lovneet&apos;s story →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
