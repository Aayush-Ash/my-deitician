import React from 'react';

const JOURNEY_TILES = [
  {
    src: '/img/journey/idiva-cover.webp',
    alt: 'iDiva cover: Lovneet Batra, Faces of Influence, The Food Visionary, Making India Eat Better',
    caption: 'iDiva cover · Faces of Influence',
    imgClass: 'object-[center_36%]',
  },
  {
    src: '/img/journey/cosmo-phone.jpg',
    alt: 'Lovneet with her Cosmopolitan Nutritionist of the Year trophy',
    caption: 'Nutritionist of the Year',
  },
  {
    type: 'book' as const,
    src: '/img/about/role-author.jpg',
    coverSrc: '/img/journey/book-cover.jpg',
    alt: 'Lovneet signing copies of her book 50 Desi Super Drinks in a bookshop',
    caption: 'Book signing · 50 Desi Super Drinks',
  },
  {
    type: 'collage' as const,
    caption: 'With Milind, Mary Kom & Vikas Khanna',
  },
  {
    src: '/img/journey/community-moms.jpg',
    alt: 'Lovneet with a group of women at a community nutrition programme',
    caption: 'Working with mothers',
  },
  {
    src: '/img/journey/tv-headlines.jpg',
    alt: 'Lovneet presenting a nutrition segment on Headlines Today',
    caption: 'On Headlines Today',
  },
  {
    src: '/img/journey/award-wellbeing.jpg',
    alt: 'Lovneet receiving the Emerging Leader trophy at the Wellbeing Awards',
    caption: 'Emerging Leader award',
  },
  {
    src: '/img/journey/stage-ficci.jpg',
    alt: 'Lovneet speaking at a FICCI FLO session',
    caption: 'Speaking at FICCI FLO',
  },
  {
    src: '/img/journey/tv-restaurant-spy.jpg',
    alt: "Lovneet hosting Restaurant Spy on The Men's Health Show",
    caption: "Restaurant Spy, Men's Health",
  },
  {
    src: '/img/journey/news-online.jpg',
    alt: 'Online articles quoting Lovneet on NDTV Food, NDTV and News Karnataka',
    caption: 'Quoted by NDTV & more',
    imgClass: 'object-left-top',
  },
  {
    src: '/img/journey/go-red.jpg',
    alt: 'Lovneet at a Go Red for Women heart health event',
    caption: 'Go Red for Women',
  },
  {
    src: '/img/journey/award-bitiya.jpg',
    alt: 'Lovneet receiving the Bitiya Gaurav Award',
    caption: 'Bitiya Gaurav Award',
  },
];

export const PhotoJourneyGridSection: React.FC = () => {
  return (
    <section
      aria-labelledby="aq"
      className="py-[clamp(64px,8vw,112px)]"
    >
      <div className="max-w-[1200px] mx-auto px-[max(5vw,20px)]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 mb-7">
          <div>
            <p className="kick mb-1.5">Why people choose Lovneet</p>
            <h2
              id="aq"
              className="text-[clamp(28px,3.4vw,46px)] font-normal leading-[1.1] tracking-[-0.015em] text-[var(--ink)] m-0"
            >
              On stage, on screen and{' '}
              <em className="say text-[var(--goldM)]">in your corner.</em>
            </h2>
          </div>
          <p className="m-0 text-[16px] text-[var(--mut)]">
            Awards, national TV, a book and 15+ years of clinical practice.
          </p>
        </div>

        <ul
          aria-label="Moments from Lovneet's work"
          className="list-none m-0 p-0 grid grid-cols-3 lg:grid-cols-4 gap-[3px] lg:gap-1.5 rounded-[12px] lg:rounded-[18px] overflow-hidden"
        >
          {JOURNEY_TILES.map((tile) => {
            if (tile.type === 'collage') {
              return (
                <li
                  key={tile.caption}
                  className="relative aspect-square overflow-hidden bg-[#3E8A68] group"
                >
                  <div className="relative h-full w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/img/journey/with-milind-soman.jpg"
                      alt="Lovneet with Milind Soman at a Women's Health event"
                      loading="lazy"
                      className="absolute left-[5%] top-[4%] w-[52%] aspect-[4/3] object-cover object-[60%_center] border-2 lg:border-4 border-white rounded-[2px] shadow-md -rotate-4"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/img/journey/with-mary-kom.jpg"
                      alt="Lovneet with boxer Mary Kom"
                      loading="lazy"
                      className="absolute right-[4%] top-[24%] w-[52%] aspect-[4/3] object-cover object-[20%_center] border-2 lg:border-4 border-white rounded-[2px] shadow-md rotate-4 z-[1]"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/img/journey/with-vikas-khanna.jpg"
                      alt="Lovneet with chef Vikas Khanna"
                      loading="lazy"
                      className="absolute left-[9%] top-[44%] w-[52%] aspect-[4/3] object-cover object-[85%_center] border-2 lg:border-4 border-white rounded-[2px] shadow-md -rotate-2 z-[2]"
                    />
                  </div>
                  <span className="absolute inset-x-0 bottom-0 z-[3] px-2 pt-5 pb-1.5 lg:px-3 lg:pt-7 lg:pb-2.5 text-[11px] lg:text-[13px] font-medium leading-tight text-white bg-gradient-to-t from-black/70 to-transparent line-clamp-2">
                    {tile.caption}
                  </span>
                </li>
              );
            }

            if (tile.type === 'book') {
              return (
                <li
                  key={tile.caption}
                  className="relative aspect-square overflow-hidden bg-[#E3F1E8] group"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tile.src}
                    alt={tile.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={tile.coverSrc}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className="absolute right-1.5 bottom-7 lg:right-2.5 lg:bottom-8 w-[30%] lg:w-[28%] aspect-[705/1080] object-cover rounded-[3px] shadow-lg ring-2 ring-white rotate-[5deg] z-[1] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 z-[2] px-2 pt-5 pb-1.5 lg:px-3 lg:pt-7 lg:pb-2.5 text-[11px] lg:text-[13px] font-medium leading-tight text-white bg-gradient-to-t from-black/70 to-transparent line-clamp-2">
                    {tile.caption}
                  </span>
                </li>
              );
            }

            return (
              <li
                key={tile.caption}
                className="relative aspect-square overflow-hidden bg-[#E3F1E8] group"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tile.src}
                  alt={tile.alt}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    tile.imgClass || ''
                  }`}
                />
                <span className="absolute inset-x-0 bottom-0 px-2 pt-5 pb-1.5 lg:px-3 lg:pt-7 lg:pb-2.5 text-[11px] lg:text-[13px] font-medium leading-tight text-white bg-gradient-to-t from-black/70 to-transparent line-clamp-2">
                  {tile.caption}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mt-7">
          <a
            href="#enquire"
            className="inline-flex items-center justify-center gap-2.5 min-h-[56px] px-[30px] rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-[17px] font-medium transition-all"
          >
            <span>Request a consultation</span>
            <span aria-hidden="true">→</span>
          </a>
          <a
            href="https://www.instagram.com/lovneetb"
            target="_blank"
            rel="noopener noreferrer"
            className="self-center sm:self-auto text-[var(--pri)] font-medium border-b border-current pb-0.5 hover:opacity-80"
          >
            See more on Instagram ↗
          </a>
        </div>
      </div>
    </section>
  );
};
