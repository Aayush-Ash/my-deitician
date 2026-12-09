import React from 'react';
import Link from 'next/link';

const CREDENTIALS = [
  'Award-winning clinical nutritionist',
  'Founder, Nutrition by Lovneet',
  'Author, 50 Desi Super Drinks',
  '15+ years in clinical practice',
];

export const FounderNoteSection: React.FC = () => {
  return (
    <section
      aria-labelledby="nh"
      className="py-[clamp(56px,7vw,108px)] bg-[#F3EDE6]"
    >
      <div className="max-w-[1240px] mx-auto px-[max(5vw,16px)] grid grid-cols-1 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-[clamp(32px,5vw,80px)] items-center">
        <figure className="relative m-0 rounded-[28px] overflow-hidden aspect-square max-w-[420px] w-full bg-[#D7EFEC]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/story-lovneet.jpg"
            width={268}
            height={274}
            alt="Lovneet Batra at a table with fresh salads and drinks"
            loading="lazy"
            className="w-full h-full object-cover scale-[1.04]"
          />
        </figure>

        <div className="flex flex-col gap-5">
          <span className="kicker" id="nh">
            In Lovneet&apos;s words
          </span>
          <blockquote className="m-0 text-[clamp(28px,3.2vw,42px)] font-light leading-[1.18] tracking-[-0.02em] text-[#12383B]">
            &ldquo;Food should never feel like a spreadsheet or a punishment. When
            medical science respects the quiet wisdom of an Indian kitchen,
            healing stops being temporary.&rdquo;
          </blockquote>
          <p
            className="font-script text-[50px] leading-none text-[#A24E3C]"
            aria-label="Signed, Lovneet"
          >
            Lovneet
          </p>
          <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
            {CREDENTIALS.map((c) => (
              <li
                key={c}
                className="bg-[#FBF8F4] rounded-full py-2 px-4 text-[15px] text-[#12383B]"
              >
                {c}
              </li>
            ))}
          </ul>
          <Link
            href="/about"
            className="min-h-[44px] inline-flex items-center font-medium text-[#195A5F] underline decoration-1 underline-offset-[5px]"
          >
            Read Lovneet&apos;s story
          </Link>
        </div>
      </div>
    </section>
  );
};
