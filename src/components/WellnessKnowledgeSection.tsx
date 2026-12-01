'use client';

import React, { useState } from 'react';
import { Tv, Mic, Utensils, Activity, Leaf, ArrowRight, Clock, X } from 'lucide-react';
import { KNOWLEDGE_CATEGORIES, RECIPES, BLOGS } from '@/data/recipes';

const CAT_ICONS = {
  reels: Tv,
  podcast: Mic,
  recipes: Utensils,
  hormones: Activity,
  gut: Leaf,
};

export const WellnessKnowledgeSection: React.FC = () => {
  const [showAllResources, setShowAllResources] = useState(false);
  const [resourceTab, setResourceTab] = useState<'recipes' | 'articles'>('recipes');

  const handleCategoryClick = (catId: string) => {
    setResourceTab(catId === 'recipes' ? 'recipes' : 'articles');
    setShowAllResources(true);
  };

  return (
    <section id="wellness-knowledge" className="w-full bg-[#F7F4EC] py-16 border-t border-[#E8E2D4]">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header matching Html -> Body-2.png */}
        <div className="text-center max-w-xl mx-auto space-y-2.5 mb-10">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            Learn &bull; Nourish &bull; Grow
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#2C3026] font-normal">
            Wellness knowledge you can use every day.
          </h2>
          <p className="text-xs text-[#666B5F]">
            Simple, practical guidance for food, hormones, gut health, family nutrition, and everyday habits.
          </p>
        </div>

        {/* 5 Horizontal Category Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {KNOWLEDGE_CATEGORIES.map((cat) => {
            const Icon = CAT_ICONS[cat.icon];
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                className="text-center bg-[#FBF9F4] hover:bg-white rounded-2xl border border-[#E5E0D3] p-5 flex flex-col items-center justify-between space-y-3 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-full bg-[#EFECE2] flex items-center justify-center text-[#616B47]">
                  <Icon className="w-4 h-4 stroke-[1.6]" />
                </div>
                <h3 className="font-serif text-base font-medium text-[#2C3026] leading-snug">
                  {cat.title}
                </h3>
                <p className="text-[11px] text-[#6A7064] leading-snug">
                  {cat.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Centered Explore All Resources CTA */}
        <div className="mt-8 text-center">
          <button
            onClick={() => setShowAllResources(!showAllResources)}
            className="px-7 py-3 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-colors inline-flex items-center gap-2 shadow-sm"
          >
            <span>{showAllResources ? 'Hide Resources' : 'Explore All Resources'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Expandable CMS Recipes & Clinical Articles Drawer */}
        {showAllResources && (
          <div className="mt-10 bg-white rounded-3xl border border-[#E5E0D3] p-6 sm:p-8 shadow-soft animate-fadeIn">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-[#EFECE2]">
              <div className="flex items-center gap-2 bg-[#F2EFE6] p-1 rounded-full">
                <button
                  onClick={() => setResourceTab('recipes')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    resourceTab === 'recipes'
                      ? 'bg-[#233F16] text-white'
                      : 'text-[#5E6459] hover:text-[#2C3026]'
                  }`}
                >
                  Recipes &amp; Super Drinks ({RECIPES.length})
                </button>
                <button
                  onClick={() => setResourceTab('articles')}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                    resourceTab === 'articles'
                      ? 'bg-[#233F16] text-white'
                      : 'text-[#5E6459] hover:text-[#2C3026]'
                  }`}
                >
                  Clinical Articles ({BLOGS.length})
                </button>
              </div>

              <button
                onClick={() => setShowAllResources(false)}
                className="text-xs text-[#7A8073] hover:text-[#2C3026] inline-flex items-center gap-1"
              >
                <X className="w-4 h-4" /> Close
              </button>
            </div>

            {resourceTab === 'recipes' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-6">
                {RECIPES.map((recipe) => (
                  <div
                    key={recipe.id}
                    className="rounded-2xl overflow-hidden bg-[#FBF9F4] border border-[#EAE4D7] flex flex-col"
                  >
                    <div className="relative aspect-[16/10] bg-[#E5E0D3]">
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 left-2.5 bg-[#233F16]/85 text-white px-2.5 py-0.5 rounded-full text-[10px] inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {recipe.time}
                      </span>
                      <span className="absolute top-2.5 right-2.5 bg-white/95 text-[#2C3026] px-2.5 py-0.5 rounded-full text-[10px] font-bold">
                        {recipe.calories} kcal
                      </span>
                    </div>
                    <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-serif text-lg font-medium text-[#2C3026] leading-snug">
                          {recipe.title}
                        </h4>
                        <p className="text-xs text-[#666B5F] mt-1">{recipe.description}</p>
                      </div>
                      <div className="pt-2 border-t border-[#EAE4D7] flex justify-between text-[11px] text-[#233F16] font-semibold">
                        <span>P: {recipe.protein}</span>
                        <span>C: {recipe.carbs}</span>
                        <span>F: {recipe.fats}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-6">
                {BLOGS.map((blog) => (
                  <div
                    key={blog.id}
                    className="rounded-2xl overflow-hidden bg-[#FBF9F4] border border-[#EAE4D7] flex flex-col sm:flex-row"
                  >
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="sm:w-2/5 aspect-[16/10] sm:aspect-auto object-cover"
                    />
                    <div className="p-5 flex-1 space-y-2">
                      <span className="text-[10px] uppercase tracking-[0.14em] font-semibold text-[#616B47]">
                        {blog.category} &bull; {blog.readTime}
                      </span>
                      <h4 className="font-serif text-xl text-[#2C3026] leading-snug">
                        {blog.title}
                      </h4>
                      <p className="text-xs text-[#666B5F] leading-relaxed">{blog.summary}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
