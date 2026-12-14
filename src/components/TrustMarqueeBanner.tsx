import React from 'react';

const MEMBERSHIPS = [
  { org: 'Indian Dietetic Association', role: 'Member' },
  { org: 'American Dietetic Association', role: 'Member, eatright PRO' },
  { org: 'FICCI FLO Indore', role: 'Advisory Council, 2020–21' },
  { org: 'IHW Council', role: 'Good Food Ambassador' },
  { org: 'Red FM 93.5', role: 'Podcast host' },
];

export const TrustMarqueeBanner: React.FC = () => {
  return (
    <section
      aria-labelledby="mbq"
      className="memband flex items-stretch bg-[#1E4D3A] text-[#F6F1EA] overflow-hidden"
    >
      <h2
        id="mbq"
        className="flex-none flex items-center gap-2 m-0 px-4 sm:px-6 lg:pl-[max(20px,calc((100vw-1160px)/2))] lg:pr-6 bg-[#3E8A68] text-[13px] sm:text-[15px] font-medium tracking-[0.01em] text-white whitespace-nowrap relative z-10 shadow-[12px_0_18px_-6px_rgba(0,0,0,0.25)]"
      >
        <span aria-hidden="true" className="text-[#F5C04A]">
          ★
        </span>
        <span>Proud member of</span>
      </h2>

      <div
        className="flex-1 overflow-hidden"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 60px), transparent)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, #000 40px, #000 calc(100% - 60px), transparent)',
        }}
      >
        <div className="mbmove">
          {[0, 1].map((dupIdx) => (
            <ul
              key={dupIdx}
              aria-hidden={dupIdx === 1}
              className="flex list-none m-0 p-0"
            >
              {MEMBERSHIPS.map((m) => (
                <li
                  key={`${dupIdx}-${m.org}`}
                  className="relative flex items-baseline gap-2 py-3.5 sm:py-4 px-5 sm:px-7 whitespace-nowrap"
                >
                  <b className="text-[14px] sm:text-[15px] font-semibold text-white">
                    {m.org}
                  </b>
                  <span className="text-[12.5px] sm:text-[13.5px] text-[#F6F1EA]/70">
                    {m.role}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-0 top-1/2 w-[5px] h-[5px] rounded-full bg-[#A07C46] translate-x-1/2 -translate-y-1/2"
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
