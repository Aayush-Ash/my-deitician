'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BlogPost } from '@/data/recipes';

export const HealthHubArticlesClient: React.FC<{
  hubTitle: string;
  articles: BlogPost[];
  topics: string[];
}> = ({ hubTitle, articles, topics }) => {
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [sortOrder, setSortOrder] = useState<'newest' | 'quickest'>('newest');
  const [limit, setLimit] = useState<number>(4);

  const filtered = useMemo(() => {
    const base =
      selectedTopic === 'All'
        ? articles
        : articles.filter(
            (a) =>
              a.title.toLowerCase().includes(selectedTopic.toLowerCase()) ||
              a.summary.toLowerCase().includes(selectedTopic.toLowerCase()) ||
              a.category.toLowerCase().includes(selectedTopic.toLowerCase())
          );

    if (sortOrder === 'quickest') {
      return [...base].sort(
        (a, b) => parseInt(a.readTime, 10) - parseInt(b.readTime, 10)
      );
    }
    return base;
  }, [articles, selectedTopic, sortOrder]);

  const visible = filtered.slice(0, limit);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="kick m-0">Library</p>
          <h2 className="text-3xl font-light text-[var(--ink)] mt-1">
            Everything on {hubTitle.toLowerCase()}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex flex-wrap gap-1.5">
            {['All', ...topics.slice(0, 3)].map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                  selectedTopic === topic
                    ? 'bg-[var(--pri)] text-[var(--on)] border-[var(--pri)] font-medium'
                    : 'bg-[var(--surf)] text-[var(--ink)] border-[var(--line)] hover:border-[var(--pri)]'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          <label htmlFor="hub-sort" className="sr-only">
            Sort articles
          </label>
          <select
            id="hub-sort"
            value={sortOrder}
            onChange={(e) =>
              setSortOrder(e.target.value as 'newest' | 'quickest')
            }
            className="rounded-full border border-[var(--line)] bg-[var(--surf)] px-3.5 py-1.5 text-xs text-[var(--ink)]"
          >
            <option value="newest">Most recent</option>
            <option value="quickest">Quickest read</option>
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-8 text-center space-y-3">
          <p className="text-2xl font-medium text-[var(--ink)]">
            No articles match that topic tag yet.
          </p>
          <button
            type="button"
            onClick={() => setSelectedTopic('All')}
            className="px-5 py-2 rounded-full bg-[var(--pri)] text-[var(--on)] text-xs font-medium cursor-pointer"
          >
            Show all articles
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[var(--line)] rounded-[24px] bg-[var(--surf)] border border-[var(--line)] overflow-hidden">
          {visible.map((post) => (
            <Link
              key={post.id}
              href={`/learn/${post.slug}`}
              className="group p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[var(--sunk)] transition-colors"
            >
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--goldM)]">
                  {post.category} · {post.readTime} · {post.date}
                </p>
                <h3 className="text-xl sm:text-2xl font-medium text-[var(--ink)] group-hover:text-[var(--pri)] transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[var(--mut)] font-light">
                  {post.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--pri)] shrink-0">
                <span>Read</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      )}

      {filtered.length > limit && (
        <div className="text-center pt-2">
          <button
            type="button"
            onClick={() => setLimit((l) => l + 4)}
            className="px-6 py-2.5 rounded-full border border-[var(--line)] bg-[var(--surf)] text-sm text-[var(--ink)] hover:border-[var(--pri)] cursor-pointer transition-colors"
          >
            Show more articles
          </button>
        </div>
      )}
    </div>
  );
};
