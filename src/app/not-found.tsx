'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Search } from 'lucide-react';

export default function NotFoundPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/recipes?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="bg-[var(--bg)] py-20 sm:py-28">
      <div className="max-w-2xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <p className="kick mx-auto">404</p>
        <h1 className="text-[clamp(34px,4.5vw,52px)] font-light tracking-[-0.025em] leading-[1.08] text-[var(--ink)]">
          This page has <strong className="font-semibold">moved on.</strong>
        </h1>
        <p className="text-[17px] text-[var(--mut)] font-light leading-[1.6]">
          The link you followed may be older or mistyped. Search recipes and
          guides below, or pick a direct starting point.
        </p>

        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2"
        >
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[var(--mut)] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search recipes or topics..."
              aria-label="Search site"
              className="w-full rounded-full border border-[var(--line)] bg-[var(--surf)] pl-10 pr-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--mut)] focus:outline-none focus:border-[var(--pri)]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Search</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-2.5 pt-4">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-sm text-[var(--ink)] hover:border-[var(--pri)] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/programs"
            className="px-5 py-2.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-sm text-[var(--ink)] hover:border-[var(--pri)] transition-colors"
          >
            Programs
          </Link>
          <Link
            href="/recipes"
            className="px-5 py-2.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-sm text-[var(--ink)] hover:border-[var(--pri)] transition-colors"
          >
            Recipes
          </Link>
          <Link
            href="/about#faq"
            className="px-5 py-2.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-sm text-[var(--ink)] hover:border-[var(--pri)] transition-colors"
          >
            FAQ
          </Link>
          <Link
            href="/enquire"
            className="px-5 py-2.5 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-sm font-medium transition-colors"
          >
            Request a consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
