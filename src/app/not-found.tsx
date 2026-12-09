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
    <div className="bg-[#FAF8F3] py-20 sm:py-28">
      <div className="max-w-2xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <p className="eyebrow-tracked mx-auto">404</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1C3358]">
          This page has moved on.
        </h1>
        <p className="text-base text-[#4B5E7B] font-light">
          The link you followed may be older or mistyped. Search recipes and
          guides below, or pick a direct starting point.
        </p>

        <form
          onSubmit={handleSearch}
          className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto pt-2"
        >
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#6A7B93] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search recipes or topics..."
              aria-label="Search site"
              className="w-full rounded-full border border-[#1C3358]/20 bg-white pl-10 pr-4 py-3 text-sm text-[#1C3358] focus:outline-none focus:border-[#197A6B]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-[#197A6B] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5"
          >
            <span>Search</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-2.5 pt-4">
          <Link
            href="/"
            className="px-5 py-2.5 rounded-full bg-white border border-[#1C3358]/15 text-sm text-[#1C3358] hover:border-[#197A6B]"
          >
            Home
          </Link>
          <Link
            href="/programs"
            className="px-5 py-2.5 rounded-full bg-white border border-[#1C3358]/15 text-sm text-[#1C3358] hover:border-[#197A6B]"
          >
            Care programs
          </Link>
          <Link
            href="/health-hubs"
            className="px-5 py-2.5 rounded-full bg-white border border-[#1C3358]/15 text-sm text-[#1C3358] hover:border-[#197A6B]"
          >
            Health hubs
          </Link>
          <Link
            href="/recipes"
            className="px-5 py-2.5 rounded-full bg-white border border-[#1C3358]/15 text-sm text-[#1C3358] hover:border-[#197A6B]"
          >
            Recipes
          </Link>
          <Link
            href="/enquire"
            className="px-5 py-2.5 rounded-full bg-[#197A6B] text-white text-sm font-medium"
          >
            Request a consultation
          </Link>
        </div>
      </div>
    </div>
  );
}
