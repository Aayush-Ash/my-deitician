import React from 'react';
import Link from 'next/link';

const HOME_PROGRAMS = [
  {
    id: 'weight',
    name: 'Weight & Metabolic Health',
    href: '/programs/weight-metabolic',
    img: '/img/prog-1.jpg',
    alt: 'A balanced plate of grilled vegetables and greens',
    desc: 'Steady energy and a weight you feel good at, without crash diets.',
  },
  {
    id: 'hormonal',
    name: 'Hormonal Health',
    href: '/programs/hormonal',
    img: '/img/prog-5.jpg',
    alt: 'Two women smiling, with clear skin',
    desc: "PCOS, thyroid and cycles, with food that works alongside your doctor's care.",
  },
  {
    id: 'mothers',
    name: 'Mothers & Mothers-to-be',
    href: '/programs/mothers',
    img: '/img/prog-2.jpg',
    alt: 'A mother holding her newborn close',
    desc: 'Fertility, pregnancy, recovery and feeding little ones well.',
  },
  {
    id: 'gut',
    name: 'Gut & Holistic Health',
    href: '/programs/gut-holistic',
    img: '/img/prog-6.jpg',
    alt: 'A home-style breakfast plate with egg and greens',
    desc: 'Bloating, acidity and a calmer gut, through rhythm and simple staples.',
  },
];

const HUB_PILLS = [
  { name: 'PCOS', slug: 'pcos-hormones' },
  { name: 'Thyroid', slug: 'thyroid' },
  { name: 'Gut health', slug: 'gut-health' },
  { name: 'Weight', slug: 'weight' },
  { name: 'Motherhood', slug: 'motherhood' },
  { name: 'Skin & hair', slug: 'skin-hair' },
];

export const ProgramsGridSection: React.FC = () => {
  return (
    <section
      aria-labelledby="ph"
      className="py-[clamp(56px,7vw,108px)] bg-[#F3EDE6]"
    >
      <div className="max-w-[1240px] mx-auto px-[max(5vw,16px)]">
        <div className="flex flex-wrap justify-between items-end gap-5 mb-10">
          <div className="flex flex-col gap-3.5 max-w-[660px]">
            <span className="kicker">Care programs</span>
            <h2
              id="ph"
              className="text-[clamp(34px,4.2vw,54px)] font-light tracking-[-0.03em] leading-[1.04] text-[#12383B]"
            >
              Care for what you&apos;re living with.
            </h2>
            <p className="text-[19px] font-light text-[#4D6365] max-w-[32em]">
              One-to-one programs, planned around the food you already eat and
              reviewed with you as life changes.
            </p>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center justify-center min-h-[54px] px-7 rounded-full border-[1.5px] border-[#12383B] text-[#12383B] hover:bg-[#D7EFEC] text-[16px] font-medium transition-colors"
          >
            See all care programs
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOME_PROGRAMS.map((p) => (
            <Link
              key={p.id}
              href={p.href}
              className="group flex flex-col bg-[#FBF8F4] rounded-[24px] overflow-hidden no-underline transition-all duration-200 hover:-translate-y-1 hover:shadow-soft"
            >
              <figure className="m-0 aspect-[4/3] overflow-hidden bg-[#D7EFEC]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={p.img}
                  alt={p.alt}
                  loading="lazy"
                  className="w-full h-full object-cover scale-[1.08]"
                />
              </figure>
              <div className="p-[22px] flex flex-col gap-2 flex-1">
                <h3 className="text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-[#12383B]">
                  {p.name}
                </h3>
                <p className="text-[15px] text-[#4D6365] leading-relaxed">
                  {p.desc}
                </p>
                <span className="mt-auto pt-2.5 font-medium text-[#195A5F] text-[15px]">
                  Explore program
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mt-7 items-center">
          <span className="text-[14px] text-[#4D6365]">
            Read first in a health hub:
          </span>
          <span className="flex flex-wrap gap-2">
            {HUB_PILLS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/health-hubs/${hub.slug}`}
                className="min-h-[44px] inline-flex items-center px-[18px] rounded-full bg-[#D7EFEC] hover:bg-[#12B8B0] hover:text-[#05201F] text-[#12383B] text-[15px] transition-colors"
              >
                {hub.name}
              </Link>
            ))}
          </span>
        </div>
      </div>
    </section>
  );
};
