'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Clock, Search, ArrowRight, Utensils } from 'lucide-react';
import { RECIPES } from '@/data/recipes';

const CATEGORIES = ['All', 'Breakfast', 'Lunch', 'Snacks', 'Dinner', 'Elixirs & Smoothies'] as const;
const DIET_FILTERS = ['All Tags', 'PCOS-Friendly', 'Gut-Friendly', 'Vegan', 'Vegetarian', 'Anti-Inflammatory'] as const;

export default function RecipesLibraryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTag, setSelectedTag] = useState<string>('All Tags');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredRecipes = useMemo(() => {
    return RECIPES.filter((recipe) => {
      const matchCat = selectedCategory === 'All' || recipe.category === selectedCategory;
      const matchTag =
        selectedTag === 'All Tags' || recipe.dietTags.includes(selectedTag);
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        recipe.title.toLowerCase().includes(q) ||
        recipe.description.toLowerCase().includes(q) ||
        recipe.dietTags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchTag && matchQuery;
    });
  }, [selectedCategory, selectedTag, searchQuery]);

  return (
    <div className="bg-[#FBF9F4]">
      <section className="py-12 lg:py-16 border-b border-[#E7E2D5]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            Recipes &bull; Filterable Kitchen Library
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
            Nourishing recipes for <span className="italic text-[#616B47]">everyday life.</span>
          </h1>
          <p className="text-sm text-[#5E6459] max-w-lg mx-auto">
            Filter by meal time, clinical tag, or ingredient—each recipe includes full macro breakdowns and nutritionist notes.
          </p>
        </div>
      </section>

      <section className="py-10 lg:py-14">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Filter Controls Bar */}
          <div className="bg-white rounded-3xl border border-[#EAE4D7] p-5 space-y-4 shadow-card">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors ${
                      selectedCategory === cat
                        ? 'bg-[#233F16] text-white'
                        : 'bg-[#F2EFE6] text-[#2C3026] hover:bg-[#E7E2D5]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative min-w-[240px]">
                <Search
                  className="w-4 h-4 text-[#7A8073] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label="Search recipes"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ingredients or goals..."
                  className="w-full pl-10 pr-4 py-2 rounded-full border border-[#DFD9C9] bg-[#FBF9F4] text-xs text-[#2C3026] focus:outline-none focus:ring-2 focus:ring-[#233F16]"
                />
              </div>
            </div>

            {/* Diet Tag Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EFECE2]">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#7A8073] font-semibold mr-1">
                Filter Tag:
              </span>
              {DIET_FILTERS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                    selectedTag === tag
                      ? 'border-[#233F16] bg-[#E4EBDD] text-[#233F16] font-semibold'
                      : 'border-[#E5E0D3] text-[#5E6459] hover:border-[#616B47]'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Recipe Grid */}
          {filteredRecipes.length === 0 ? (
            <div className="bg-[#F2EFE6] rounded-3xl p-12 text-center space-y-3">
              <Utensils className="w-7 h-7 mx-auto text-[#616B47]" aria-hidden="true" />
              <p className="font-serif text-2xl text-[#2C3026]">No recipes matched those filters.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedTag('All Tags');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-full bg-[#233F16] text-white text-xs font-semibold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map((recipe) => (
                <article
                  key={recipe.slug}
                  className="bg-white rounded-3xl border border-[#EAE4D7] overflow-hidden flex flex-col justify-between shadow-card hover:shadow-lift transition-all group"
                >
                  <Link href={`/recipes/${recipe.slug}`} className="block relative aspect-[16/10] bg-[#E5E0D3] overflow-hidden">
                    <img
                      src={recipe.image}
                      alt={recipe.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#233F16]/85 text-white px-2.5 py-1 rounded-full text-[10px] inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" aria-hidden="true" /> {recipe.time}
                    </span>
                    <span className="absolute top-3 right-3 bg-white/95 text-[#2C3026] px-2.5 py-1 rounded-full text-[10px] font-bold">
                      {recipe.calories} kcal
                    </span>
                  </Link>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap gap-1.5">
                        {recipe.dietTags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#F2EFE6] text-[#233F16] font-medium"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <h2 className="font-serif text-xl text-[#2C3026] leading-snug">
                        <Link href={`/recipes/${recipe.slug}`} className="hover:text-[#616B47]">
                          {recipe.title}
                        </Link>
                      </h2>
                      <p className="text-xs text-[#5E6459] leading-relaxed">
                        {recipe.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#EFECE2] flex items-center justify-between">
                      <div className="flex gap-3 text-[11px] font-semibold text-[#233F16]">
                        <span>P: {recipe.protein}</span>
                        <span>C: {recipe.carbs}</span>
                        <span>F: {recipe.fats}</span>
                      </div>
                      <Link
                        href={`/recipes/${recipe.slug}`}
                        className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#616B47] hover:text-[#233F16] inline-flex items-center gap-1"
                      >
                        <span>Recipe</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Enquiry Callout */}
          <div className="bg-[#233F16] text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <h3 className="font-serif text-2xl sm:text-3xl">
                Want a custom weekly menu built for your kitchen?
              </h3>
              <p className="text-xs text-[#D5DEC9]">
                Our clinical plans personalize every breakfast, lunch, snack, and dinner around your schedule.
              </p>
            </div>
            <Link
              href="/enquire"
              className="shrink-0 px-6 py-3 rounded-full bg-[#F2EFE6] text-[#233F16] text-xs font-semibold hover:bg-white transition-colors inline-flex items-center gap-1.5"
            >
              <span>Enquire Now</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
