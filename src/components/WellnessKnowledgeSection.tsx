import React from 'react';
import Link from 'next/link';
import { Tv, Mic, Utensils, Activity, Leaf, ArrowRight } from 'lucide-react';
import { KNOWLEDGE_CATEGORIES } from '@/data/recipes';

const CAT_ICONS = {
  reels: Tv,
  podcast: Mic,
  recipes: Utensils,
  hormones: Activity,
  gut: Leaf,
};

const CAT_LINKS: Record<string, string> = {
  reels: '/learn',
  podcast: '/learn#ebooks',
  recipes: '/recipes',
  hormones: '/health-hubs/pcos-hormones',
  gut: '/health-hubs/gut-health',
};

export const WellnessKnowledgeSection: React.FC = () => {
  return (
    <section id="wellness-knowledge" className="w-full bg-[#F7F4EC] py-16 border-t border-[#E8E2D4]">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto space-y-2.5 mb-10">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            Learn &bull; Nourish &bull; Grow
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C3026] font-normal">
            Wellness knowledge you can use every day.
          </h2>
          <p className="text-xs text-[#666B5F]">
            Explore Health Hubs, our filterable Recipe Library, Journal Articles, and 5 free wellness eBooks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {KNOWLEDGE_CATEGORIES.map((cat) => {
            const Icon = CAT_ICONS[cat.icon];
            const href = CAT_LINKS[cat.id] || '/learn';
            return (
              <Link
                key={cat.id}
                href={href}
                className="text-center bg-[#FBF9F4] hover:bg-white rounded-2xl border border-[#E5E0D3] p-5 flex flex-col items-center justify-between space-y-3 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-full bg-[#EFECE2] flex items-center justify-center text-[#616B47]">
                  <Icon className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-base font-medium text-[#2C3026] leading-snug">
                  {cat.title}
                </h3>
                <p className="text-[11px] text-[#6A7064] leading-snug">
                  {cat.subtitle}
                </p>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/learn"
            className="px-7 py-3 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-colors inline-flex items-center gap-2 shadow-sm"
          >
            <span>Explore Learn &amp; 5 Free eBooks</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
          <Link
            href="/health-hubs"
            className="px-6 py-3 rounded-full border border-[#D2CCBC] text-[#2C3026] text-xs font-semibold hover:bg-white transition-colors"
          >
            Browse Health Hubs
          </Link>
        </div>
      </div>
    </section>
  );
};
