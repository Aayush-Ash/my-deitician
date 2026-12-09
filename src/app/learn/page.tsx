'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen, CheckCircle2, Search } from 'lucide-react';
import { BLOGS, FREE_EBOOKS } from '@/data/recipes';
import { trackEvent } from '@/lib/analytics';

const CATEGORIES = [
  'All',
  'PCOS & Hormones',
  'Thyroid',
  'Gut Health',
  'Weight & Metabolic',
];

export default function LearnPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [noteEmail, setNoteEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filteredPosts = useMemo(() => {
    return BLOGS.filter((post) => {
      const catMatch =
        selectedCategory === 'All' || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const searchMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [selectedCategory, query]);

  return (
    <div className="bg-[#FAF8F3] py-14 sm:py-18">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#1C3358]/10 pb-10">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="eyebrow-hairline" />
              <p className="eyebrow-tracked">Learn</p>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1C3358] leading-tight">
              The clinical journal &amp;{' '}
              <span className="italic text-[#197A6B]">free guides.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#4B5E7B] font-light">
              Grounded articles, pantry references, and five free clinical
              eBooks you can read at home.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search
              className="w-4 h-4 text-[#6A7B93] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <label htmlFor="learn-search" className="sr-only">
              Search journal articles
            </label>
            <input
              id="learn-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search PCOS, insulin, gut..."
              className="w-full rounded-full border border-[#1C3358]/20 bg-white pl-10 pr-4 py-2.5 text-sm text-[#1C3358] focus:outline-none focus:border-[#197A6B]"
            />
          </div>
        </div>

        {/* Category Filter Tabs + Journal Cards */}
        <section className="space-y-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#0F3D35] text-white border-[#0F3D35]'
                    : 'bg-white text-[#1C3358] border-[#1C3358]/15 hover:border-[#197A6B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-[22px] bg-white border border-[#1C3358]/10 p-10 text-center space-y-3">
              <p className="font-serif text-2xl text-[#1C3358]">
                No journal articles match that search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="px-5 py-2.5 rounded-full bg-[#197A6B] text-white text-xs font-medium"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/learn/${post.slug}`}
                  className="group rounded-[22px] bg-white border border-[#1C3358]/10 overflow-hidden shadow-card hover:shadow-soft transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 bg-[#E8EEF2]">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D5A28]">
                        {post.category} · {post.readTime}
                      </span>
                      <h2 className="font-serif text-2xl font-normal text-[#1C3358] group-hover:text-[#197A6B]">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[#4B5E7B] font-light line-clamp-2">
                        {post.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-2 flex items-center gap-1.5 text-sm font-medium text-[#197A6B]">
                    <span>Read article</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 5 Free eBooks */}
        <section className="space-y-6 pt-4">
          <div className="space-y-2">
            <p className="eyebrow-tracked">Free Downloads</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1C3358]">
              Five clinical starter eBooks.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FREE_EBOOKS.map((book) => {
              const saved = downloadedId === book.id;
              return (
                <div
                  key={book.id}
                  className="rounded-[22px] bg-[#EFE6C8]/65 border border-[#C6A24A]/35 p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="eyebrow-tracked text-[#6D5A28]">
                        {book.number} · {book.pages}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-white text-[#1C3358] text-[11px]">
                        {book.highlight}
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl font-normal text-[#1C3358]">
                      {book.title}
                    </h3>
                    <p className="text-sm text-[#4B5E7B] font-light">
                      {book.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDownloadedId(book.id)}
                    className={`w-full py-2.5 px-4 rounded-full text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                      saved
                        ? 'bg-[#0F3D35] text-white'
                        : 'bg-white border border-[#1C3358]/20 text-[#1C3358] hover:border-[#197A6B]'
                    }`}
                  >
                    {saved ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Starter Guide Unlocked</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="w-4 h-4 text-[#197A6B]" />
                        <span>Read Starter Guide</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Monthly Note Subscribe */}
        <section className="dark-band rounded-[22px] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="eyebrow-tracked text-[#C6A24A]">Monthly Note</p>
            <h2 className="font-serif text-3xl font-light text-white">
              One note a month. Nothing daily.
            </h2>
            <p className="text-sm text-[#FAF8F3]/80 font-light">
              Seasonal kitchen recipes, clear blood-marker explainers, and gentle
              clinical reminders from Lovneet.
            </p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#197A6B] text-white text-sm">
              <CheckCircle2 className="w-4 h-4" />
              <span>Subscribed cleanly.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!noteEmail.trim()) return;
                trackEvent('newsletter_subscribe', { location: 'learn_page' });
                setSubscribed(true);
                setNoteEmail('');
              }}
              className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto"
            >
              <label htmlFor="learn-note-email" className="sr-only">
                Email address
              </label>
              <input
                id="learn-note-email"
                type="email"
                required
                value={noteEmail}
                onChange={(e) => setNoteEmail(e.target.value)}
                placeholder="Your email address"
                className="sm:w-64 rounded-full bg-white/10 border border-white/25 px-5 py-3 text-sm text-white placeholder:text-white/55 focus:outline-none focus:border-[#C6A24A]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054]"
              >
                Subscribe
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
