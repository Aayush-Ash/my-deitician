import React from 'react';
import Link from 'next/link';

export const WellnessKnowledgeSection: React.FC = () => {
  return (
    <section
      aria-labelledby="jh"
      className="pb-[clamp(56px,7vw,108px)] bg-[#F3EDE6]"
    >
      <div className="max-w-[1240px] mx-auto px-[max(5vw,16px)]">
        <div className="flex flex-wrap justify-between items-end gap-5 mb-10">
          <div className="flex flex-col gap-3.5 max-w-[660px]">
            <span className="kicker">Learn &amp; cook</span>
            <h2
              id="jh"
              className="text-[clamp(34px,4.2vw,54px)] font-light tracking-[-0.03em] leading-[1.04] text-[#12383B]"
            >
              Fresh from the journal.
            </h2>
          </div>
          <Link
            href="/learn"
            className="inline-flex items-center justify-center min-h-[54px] px-7 rounded-full border-[1.5px] border-[#12383B] text-[#12383B] hover:bg-[#D7EFEC] text-[16px] font-medium transition-colors"
          >
            Explore Learn &amp; eBooks
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Card 1: Care Teal Tint */}
          <Link
            href="/learn/pcos-diet-normal-indian-day"
            className="flex flex-col gap-3 p-[30px] rounded-[24px] bg-[#D7EFEC] min-h-[320px] no-underline transition-transform duration-200 hover:-translate-y-1"
          >
            <span className="text-[14px] text-[#4D6365]">
              PCOS &amp; hormones · 6 min read
            </span>
            <h3 className="text-[28px] font-normal leading-[1.12] tracking-[-0.02em] text-[#12383B]">
              PCOS diet: what to eat on a normal Indian day
            </h3>
            <p className="text-[16px] text-[#4D6365] leading-relaxed">
              Balanced Indian meals from morning to dinner, without imported
              powders, tiny portions or giving up home staples.
            </p>
            <span className="mt-auto font-medium text-[#195A5F] text-[15px]">
              Read article
            </span>
          </Link>

          {/* Card 2: Coral Tint */}
          <Link
            href="/learn/insulin-link-pcos-plans-miss"
            className="flex flex-col gap-3 p-[30px] rounded-[24px] bg-[#F7E2DB] min-h-[320px] no-underline transition-transform duration-200 hover:-translate-y-1"
          >
            <span className="text-[14px] text-[#4D6365]">
              PCOS &amp; hormones · 5 min read
            </span>
            <h3 className="text-[28px] font-normal leading-[1.12] tracking-[-0.02em] text-[#12383B]">
              The insulin link most PCOS plans miss
            </h3>
            <p className="text-[16px] text-[#4D6365] leading-relaxed">
              Normal fasting sugar doesn&apos;t rule out insulin resistance. Why
              fasting insulin and how you pair meals change energy and cycles.
            </p>
            <span className="mt-auto font-medium text-[#195A5F] text-[15px]">
              Read article
            </span>
          </Link>

          {/* Card 3: Split Book Card */}
          <Link
            href="/learn#ebooks"
            className="md:col-span-2 lg:col-span-1 grid grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] rounded-[24px] overflow-hidden bg-[#FBF8F4] min-h-[320px] no-underline transition-transform duration-200 hover:-translate-y-1"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/book-drinks.jpg"
              width={344}
              height={322}
              alt="Cover of the book 50 Desi Super Drinks by Lovneet Batra"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="p-[26px] flex flex-col gap-2.5">
              <span className="text-[14px] text-[#4D6365]">
                Book by Lovneet
              </span>
              <h3 className="text-[26px] font-normal leading-[1.12] tracking-[-0.02em] text-[#12383B]">
                50 Desi Super Drinks
              </h3>
              <p className="text-[15px] text-[#4D6365] leading-relaxed">
                Traditional Indian drinks, explained by a clinician.
              </p>
              <span className="mt-auto font-medium text-[#195A5F] text-[15px]">
                See the book
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};
