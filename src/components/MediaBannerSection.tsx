import React from 'react';

const MEDIA_NAMES = [
  'iDiva',
  'Cosmopolitan India',
  'NDTV',
  'NDTV Food',
  'Headlines Today',
  "The Men's Health Show",
  'The Hindu',
  'News Karnataka',
];

export const MediaBannerSection: React.FC = () => {
  return (
    <section
      aria-labelledby="mdq"
      className="medband flex items-stretch bg-[var(--medBg)] text-[var(--ink)] border-y border-[var(--line)] overflow-hidden mb-[clamp(56px,7vw,96px)]"
    >
      <h2
        id="mdq"
        className="flex-none flex flex-col justify-center items-start gap-1 m-0 px-4 sm:px-9 lg:pl-[max(20px,calc((100vw-1160px)/2))] bg-[var(--medLabelBg)] text-[var(--medLabelInk)] text-[10.5px] sm:text-[12px] tracking-[0.16em] uppercase font-semibold whitespace-nowrap relative z-10 shadow-[12px_0_18px_-10px_rgba(30,77,58,0.18)]"
      >
        <span>As seen in</span>
        <span
          aria-hidden="true"
          className="w-7 h-0.5 rounded-full bg-[#A07C46]"
        />
      </h2>

      <div
        className="flex-1 flex items-center overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 60px), transparent)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 60px), transparent)',
        }}
      >
        <div className="medmove">
          {[0, 1].map((dupIdx) => (
            <ul
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex list-none m-0 p-0"
            >
              {MEDIA_NAMES.map((name) => (
                <li
                  key={`${dupIdx}-${name}`}
                  className="relative flex items-center py-6 px-7 sm:py-8 sm:px-11 say text-[20px] sm:text-[26px] leading-none text-[var(--ink)] tracking-[0.01em] whitespace-nowrap"
                >
                  <span>{name}</span>
                  <span
                    aria-hidden="true"
                    className="absolute right-0 top-1/2 w-1.5 h-1.5 rounded-full bg-[#C9B591] translate-x-1/2 -translate-y-1/2"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
};
