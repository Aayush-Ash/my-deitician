'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const LATEST_ARTICLES = [
  {
    num: '01',
    outlet: 'NDTV Food',
    title: "Does coffee help or harm your skin? Let's hear it from an expert",
  },
  {
    num: '02',
    outlet: 'NDTV',
    title: 'Nutritionist discusses 3 signs why your hairfall is not stopping',
  },
  {
    num: '03',
    outlet: 'News Karnataka',
    title: 'Beat the bloat: 5 summer foods that soothe your gut naturally',
  },
];

const TOP_BLOGS = [
  {
    num: '01',
    tag: 'Weight',
    title: '7 Best Fat Loss Exercises At Home',
    href: 'https://www.nutritionbylovneet.com/blogs/weight-management/7-best-fat-loss-exercises-at-home',
  },
  {
    num: '02',
    tag: 'Weight',
    title: 'Weight Loss vs Fat Loss: The Difference, Explained',
    href: 'https://www.nutritionbylovneet.com/blogs/weight-management/weight-loss-vs-fat-loss-the-difference-explained',
  },
  {
    num: '03',
    tag: 'Weight',
    title: '10 Weight Loss Drinks That Can Be Made At Home With Ease',
    href: 'https://www.nutritionbylovneet.com/blogs/weight-management/10-weight-loss-drinks-that-can-be-made-at-home-with-ease',
  },
  {
    num: '04',
    tag: 'Weight',
    title: '10 Effective Ways on How to Reduce Weight Naturally (Backed by Science)',
    href: 'https://www.nutritionbylovneet.com/blogs/weight-management/how-to-reduce-weight-naturally',
  },
  {
    num: '05',
    tag: 'Weight',
    title: 'Top 10 Easily Available Indian Breakfast Options For Weight Loss',
    href: 'https://www.nutritionbylovneet.com/blogs/weight-management/top-10-easily-available-indian-breakfast-options-for-weight-loss',
  },
  {
    num: '06',
    tag: 'Weight',
    title: 'Intermittent Fasting For Weight Loss: All You Need To Know',
    href: 'https://www.nutritionbylovneet.com/blogs/weight-management/intermittent-fasting-for-weight-loss-all-you-need-to-know',
  },
  {
    num: '07',
    tag: 'Weight',
    title: 'Best 15 Foods For Weight Loss, Proven By Science',
    href: 'https://www.nutritionbylovneet.com/blogs/weight-management/best-15-foods-for-weight-loss-proven-by-science',
  },
  {
    num: '08',
    tag: 'PCOS',
    title: 'Best PCOS Weight Loss Diet & Nutrition Guidelines',
    href: 'https://www.nutritionbylovneet.com/blogs/pcos/best-pcos-weight-loss-diet-nutrition-guidelines',
  },
  {
    num: '09',
    tag: 'Pregnancy',
    title: "9 Superfoods You Can't Miss During the First Trimester",
    href: 'https://www.nutritionbylovneet.com/blogs/pregnancy/9-superfoods-you-cant-miss-during-the-first-trimester',
  },
  {
    num: '10',
    tag: 'Weight',
    title: 'Weight Loss to Weight Management',
    href: 'https://www.nutritionbylovneet.com/blogs/weight-management/weight-loss-to-weight-management',
  },
];

export const FeaturedWritingSection: React.FC = () => {
  const [tab, setTab] = useState<'articles' | 'blogs'>('articles');

  return (
    <section
      aria-labelledby="awq"
      className="bg-[var(--revsBg)] py-[72px]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div>
            <p className="kick flex items-center gap-2.5 mb-2">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-[#C0533F] shadow-[0_0_0_4px_rgba(192,83,63,0.15)]"
              />
              <span>Actively writing</span>
            </p>
            <h2
              id="awq"
              className="text-[clamp(32px,3.8vw,50px)] font-normal leading-[1.08] tracking-[-0.025em] text-[var(--ink)] m-0"
            >
              Featured articles and blogs.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Writing type"
            className="inline-flex gap-1.5 p-1.5 rounded-full bg-[var(--medLabelBg)] self-stretch md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'articles'}
              onClick={() => setTab('articles')}
              className={`flex-1 md:flex-initial min-h-[44px] px-4 sm:px-5 rounded-full text-[14px] sm:text-[15px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors ${
                tab === 'articles'
                  ? 'bg-[var(--pri)] text-[var(--on)]'
                  : 'text-[var(--ink)] hover:bg-white/5'
              }`}
            >
              <span>Latest articles</span>
              <span
                className={`text-[12px] px-2 py-0.5 rounded-full ${
                  tab === 'articles'
                    ? 'bg-black/15 text-[var(--on)]'
                    : 'bg-[var(--ink)]/10 text-[var(--ink)]'
                }`}
              >
                3
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'blogs'}
              onClick={() => setTab('blogs')}
              className={`flex-1 md:flex-initial min-h-[44px] px-4 sm:px-5 rounded-full text-[14px] sm:text-[15px] font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer transition-colors ${
                tab === 'blogs'
                  ? 'bg-[var(--pri)] text-[var(--on)]'
                  : 'text-[var(--ink)] hover:bg-white/5'
              }`}
            >
              <span>Top blogs</span>
              <span
                className={`text-[12px] px-2 py-0.5 rounded-full ${
                  tab === 'blogs'
                    ? 'bg-black/15 text-[var(--on)]'
                    : 'bg-[var(--ink)]/10 text-[var(--ink)]'
                }`}
              >
                10
              </span>
            </button>
          </div>
        </div>

        {tab === 'articles' ? (
          <div role="tabpanel">
            <ul className="list-none m-0 p-0 grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {LATEST_ARTICLES.map((art) => (
                <li key={art.num}>
                  <div className="h-full flex flex-col gap-2 p-5 rounded-2xl bg-[var(--revCardBg)] ring-1 ring-inset ring-[var(--line)]">
                    <span className="say text-[22px] leading-none text-[#A07C46]">
                      {art.num}
                    </span>
                    <small className="text-[11.5px] tracking-[0.1em] uppercase text-[#3E8A68] font-semibold">
                      {art.outlet}
                    </small>
                    <b className="text-[15.5px] leading-[1.35] font-semibold text-[var(--ink)]">
                      {art.title}
                    </b>
                    <span className="mt-auto pt-2 text-[13px] text-[var(--mut)]">
                      Latest article
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div role="tabpanel">
            <ul className="list-none m-0 pt-1 pb-4 flex gap-3.5 overflow-x-auto snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0">
              {TOP_BLOGS.map((blog) => (
                <li key={blog.num} className="flex-none w-[76%] sm:w-[270px] snap-start">
                  <a
                    href={blog.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-full flex flex-col gap-2 p-5 rounded-2xl bg-[var(--revCardBg)] ring-1 ring-inset ring-[var(--line)] text-inherit no-underline hover:-translate-y-0.5 hover:ring-[#C9B591] transition-all"
                  >
                    <span className="say text-[22px] leading-none text-[#A07C46]">
                      {blog.num}
                    </span>
                    <small className="text-[11.5px] tracking-[0.1em] uppercase text-[#3E8A68] font-semibold">
                      {blog.tag}
                    </small>
                    <b className="text-[15.5px] leading-[1.35] font-semibold text-[var(--ink)]">
                      {blog.title}
                    </b>
                    <span className="mt-auto pt-2 text-[13px] text-[var(--mut)]">
                      Read article ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2">
              <Link
                href="/learn"
                className="inline-flex items-center gap-1.5 min-h-[44px] font-medium text-[var(--pri)] underline decoration-[1.5px] underline-offset-[6px]"
              >
                All blogs &amp; health guides →
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
