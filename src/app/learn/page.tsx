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
    <div className="relative isolate hero-glow py-14 sm:py-18">
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--line)] pb-10">
          <div className="max-w-2xl space-y-4">
            <p className="kick">Learn</p>
            <h1 className="text-[clamp(36px,4.5vw,58px)] font-light tracking-[-0.025em] text-[var(--ink)] leading-[1.06]">
              The clinical journal &amp;{' '}
              <strong className="font-semibold">free guides.</strong>
            </h1>
            <p className="text-[17px] text-[var(--mut)] font-light">
              Grounded articles, pantry references, and five free clinical
              eBooks you can read at home.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search
              className="w-4 h-4 text-[var(--mut)] absolute left-4 top-1/2 -translate-y-1/2"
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
              className="w-full rounded-full border border-[var(--line)] bg-[var(--surf)] pl-10 pr-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--mut)]/75 focus:outline-none focus:border-[var(--pri)]"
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
                className={`px-4 py-2 rounded-full text-xs sm:text-sm border transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[var(--pri)] text-[var(--on)] border-[var(--pri)] font-medium'
                    : 'bg-[var(--surf)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--pri)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-10 text-center space-y-3">
              <p className="text-2xl font-medium text-[var(--ink)]">
                No journal articles match that search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setQuery('');
                }}
                className="px-5 py-2.5 rounded-full bg-[var(--pri)] text-[var(--on)] text-xs font-medium cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  href={`/learn/${post.slug}`}
                  className="group rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--pri)] overflow-hidden transition-all hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-48 bg-[var(--sunk)]">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 400px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-6 space-y-2.5">
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--goldM)]">
                        {post.category} · {post.readTime}
                      </span>
                      <h2 className="text-xl font-medium text-[var(--ink)] group-hover:text-[var(--pri)] transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-sm text-[var(--mut)] font-light line-clamp-2">
                        {post.summary}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 pt-2 flex items-center gap-1.5 text-sm font-medium text-[var(--pri)]">
                    <span>Read article</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        {/* 5 Free eBooks */}
        <section className="space-y-6 pt-4">
          <div className="space-y-2">
            <p className="kick">Free Downloads</p>
            <h2 className="text-3xl sm:text-4xl font-light text-[var(--ink)]">
              Five clinical <strong className="font-semibold">starter eBooks.</strong>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FREE_EBOOKS.map((book) => {
              const saved = downloadedId === book.id;
              return (
                <div
                  key={book.id}
                  className="rounded-[24px] bg-[var(--surf)] border border-[var(--gold)]/35 p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--goldK)]">
                        {book.number} · {book.pages}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[var(--sunk)] border border-[var(--line)] text-[var(--ink)] text-[11px]">
                        {book.highlight}
                      </span>
                    </div>
                    <h3 className="text-2xl font-medium text-[var(--ink)]">
                      {book.title}
                    </h3>
                    <p className="text-sm text-[var(--mut)] font-light">
                      {book.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setDownloadedId(book.id)}
                    className={`w-full py-2.5 px-4 rounded-full text-xs font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                      saved
                        ? 'bg-[var(--pri)] text-[var(--on)]'
                        : 'bg-[var(--sunk)] border border-[var(--line)] text-[var(--ink)] hover:border-[var(--pri)]'
                    }`}
                  >
                    {saved ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Starter Guide Unlocked</span>
                      </>
                    ) : (
                      <>
                        <BookOpen className="w-4 h-4 text-[var(--pri)]" />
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
        <section className="rounded-[28px] bg-[var(--form)] border border-[var(--line)] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="kick text-[var(--goldK)]">Monthly Note</p>
            <h2 className="text-3xl font-light text-[var(--ink)]">
              One note a month. <strong className="font-semibold">Nothing daily.</strong>
            </h2>
            <p className="text-sm text-[var(--mut)] font-light">
              Seasonal kitchen recipes, clear blood-marker explainers, and gentle
              clinical reminders from Lovneet.
            </p>
          </div>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--pri)] text-[var(--on)] text-sm font-medium">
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
                className="sm:w-64 rounded-full bg-[var(--surf)] border border-[var(--line)] px-5 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--mut)]/75 focus:outline-none focus:border-[var(--pri)]"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-sm font-medium cursor-pointer transition-colors"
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
