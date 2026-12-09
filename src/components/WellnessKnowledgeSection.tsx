import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { BLOGS, RECIPES } from '@/data/recipes';

export const WellnessKnowledgeSection: React.FC = () => {
  const featuredArticles = [BLOGS[0], BLOGS[2]].filter(Boolean);
  const featuredRecipe = RECIPES[0];

  return (
    <section className="py-16 sm:py-20 bg-[#E8EEF2]/55 border-y border-[#1C3358]/10">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="eyebrow-hairline" />
              <p className="eyebrow-tracked">Learn &amp; Cook</p>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1C3358]">
              Fresh from the journal.
            </h2>
          </div>

          <Link
            href="/learn"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#197A6B] hover:text-[#0F3D35]"
          >
            <span>Explore Learn &amp; eBooks</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredArticles.map((post) => (
            <Link
              key={post.id}
              href={`/learn/${post.slug}`}
              className="group rounded-[22px] bg-white border border-[#1C3358]/10 overflow-hidden shadow-card hover:shadow-soft transition-all flex flex-col"
            >
              <div className="relative h-48 bg-[#DCEBE4] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#6D5A28] font-medium">
                    {post.category} · {post.readTime}
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-[#1C3358] group-hover:text-[#197A6B] transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[#4B5E7B] font-light leading-relaxed line-clamp-2">
                    {post.summary}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#197A6B]">
                  <span>Read article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}

          {featuredRecipe && (
            <Link
              href={`/recipes/${featuredRecipe.slug}`}
              className="group rounded-[22px] bg-white border border-[#1C3358]/10 overflow-hidden shadow-card hover:shadow-soft transition-all flex flex-col"
            >
              <div className="relative h-48 bg-[#EFE6C8] overflow-hidden">
                <Image
                  src={featuredRecipe.image}
                  alt={featuredRecipe.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0F3D35] text-white text-[10px] uppercase tracking-[0.2em] font-medium">
                  Recipe · {featuredRecipe.time}
                </span>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#6D5A28] font-medium">
                    Clinical Kitchen · Serves {featuredRecipe.servings}
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-[#1C3358] group-hover:text-[#197A6B] transition-colors">
                    {featuredRecipe.title}
                  </h3>
                  <p className="text-sm text-[#4B5E7B] font-light leading-relaxed line-clamp-2">
                    {featuredRecipe.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#197A6B]">
                  <span>Cook this recipe</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
};
