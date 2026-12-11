import React from 'react';

export const AwardSection: React.FC = () => {
  return (
    <section
      aria-labelledby="awq"
      className="pt-16 pb-10 lg:pt-20 lg:pb-12"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-8 lg:gap-14 items-center">
        <figure className="m-0 rounded-[28px] overflow-hidden bg-[#EDE8E3] shadow-[0_30px_60px_-40px_rgba(22,63,67,0.45)]">
          <picture>
            <source
              media="(max-width:700px)"
              srcSet="/img/award-cosmo-sq.jpg"
              width={800}
              height={800}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/award-cosmo-wide.jpg"
              width={1600}
              height={900}
              alt="Cosmopolitan Blogger Awards 2024–25 trophy, a green rotary phone on a plaque reading Nutritionist of the Year, Popular Choice, Lovneet Batra"
              loading="lazy"
              className="w-full h-auto block"
            />
          </picture>
        </figure>

        <div className="order-first md:order-none">
          <p className="kick mb-3.5">Recognition</p>
          <h2
            id="awq"
            className="text-[clamp(32px,3.8vw,50px)] font-normal tracking-[-0.025em] leading-[1.08] text-[#163F43] mb-3.5"
          >
            Nutritionist of the Year.
          </h2>
          <p className="text-[clamp(18px,1.5vw,20px)] font-light text-[#53686A] max-w-[30em]">
            Lovneet was named Nutritionist of the Year, Popular Choice, at the
            Cosmopolitan Blogger Awards 2024–25.
          </p>
          <p className="flex flex-wrap gap-2 mt-5 m-0">
            <span className="px-3.5 py-2 rounded-full border border-[#E3D9CE] text-[14px] text-[#163F43]">
              Cosmopolitan Blogger Awards
            </span>
            <span className="px-3.5 py-2 rounded-full border border-[#E3D9CE] text-[14px] text-[#163F43]">
              2024–25
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};
