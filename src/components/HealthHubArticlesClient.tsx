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
          <p className="eyebrow-tracked">Library</p>
          <h2 className="font-serif text-3xl font-light text-[#1C3358] mt-1">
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
                className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors ${
                  selectedTopic === topic
                    ? 'bg-[#0F3D35] text-white border-[#0F3D35]'
                    : 'bg-white text-[#1C3358] border-[#1C3358]/15 hover:border-[#197A6B]'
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
            className="rounded-full border border-[#1C3358]/20 bg-white px-3.5 py-1.5 text-xs text-[#1C3358]"
          >
            <option value="newest">Most recent</option>
            <option value="quickest">Quickest read</option>
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="rounded-[22px] bg-white border border-[#1C3358]/10 p-8 text-center space-y-3">
          <p className="font-serif text-2xl text-[#1C3358]">
            No articles match that topic tag yet.
          </p>
          <button
            type="button"
            onClick={() => setSelectedTopic('All')}
            className="px-5 py-2 rounded-full bg-[#197A6B] text-white text-xs font-medium"
          >
            Show all articles
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[#1C3358]/10 rounded-[22px] bg-white border border-[#1C3358]/10 overflow-hidden shadow-card">
          {visible.map((post) => (
            <Link
              key={post.id}
              href={`/learn/${post.slug}`}
              className="group p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#FAF8F3] transition-colors"
            >
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#6D5A28]">
                  {post.category} · {post.readTime} · {post.date}
                </p>
                <h3 className="font-serif text-2xl font-normal text-[#1C3358] group-hover:text-[#197A6B] transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[#4B5E7B] font-light">
                  {post.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#197A6B] shrink-0">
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
            className="px-6 py-2.5 rounded-full border border-[#1C3358]/20 bg-white text-sm text-[#1C3358] hover:border-[#197A6B]"
          >
            Show more articles
          </button>
        </div>
      )}
    </div>
  );
};
