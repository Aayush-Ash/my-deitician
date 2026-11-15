'use client';

import React, { useState } from 'react';
import { Clock, Flame, BookOpen, Utensils, Sparkles, ArrowRight, Tag } from 'lucide-react';
import { RECIPES, BLOGS } from '@/data/recipes';

export const RecipesBlogSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'recipes' | 'blog'>('recipes');

  return (
    <section id="recipes-preview" className="w-full bg-[#FAF5EE] border-t border-[#E8DECة] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#0D3B22] text-xs font-semibold mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Headless CMS Content Engine (Sanity.io &amp; Strapi)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#0D3B22]">
              Nutritious Kitchen &amp; Evidence-Based Journal
            </h2>
            <p className="text-xs sm:text-sm text-[#4E6254] mt-1">
              Curated by Dr. Jenkins RD and published via automated Jamstack headless pipeline.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-[#EFE8DC] p-1.5 rounded-full border border-[#D5C6B2]">
            <button
              onClick={() => setActiveTab('recipes')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'recipes'
                  ? 'bg-[#0D3B22] text-[#FFF8F0] shadow-sm'
                  : 'text-[#3E5546] hover:text-[#0D3B22]'
              }`}
            >
              Featured Recipes
            </button>
            <button
              onClick={() => setActiveTab('blog')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeTab === 'blog'
                  ? 'bg-[#0D3B22] text-[#FFF8F0] shadow-sm'
                  : 'text-[#3E5546] hover:text-[#0D3B22]'
              }`}
            >
              Clinical Articles
            </button>
          </div>
        </div>

        {/* Tab 1: Recipes */}
        {activeTab === 'recipes' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RECIPES.map((recipe) => (
              <div
                key={recipe.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#E3D7C6] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                  <img
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md rounded-full px-2.5 py-1 text-[11px] text-white font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-300" />
                    <span>{recipe.time}</span>
                  </div>
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md rounded-full px-2.5 py-1 text-[11px] text-[#0D3B22] font-bold">
                    {recipe.calories} kcal
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {recipe.dietTags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-[#FAF5EE] text-[#0D3B22] border border-[#E8DECة]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="font-serif font-bold text-base text-[#0D3B22] leading-snug group-hover:text-emerald-800 transition-colors">
                      {recipe.title}
                    </h3>
                    <p className="text-xs text-[#516557] mt-1.5 leading-relaxed line-clamp-2">
                      {recipe.description}
                    </p>
                  </div>

                  {/* Macros Bar */}
                  <div className="pt-3 border-t border-stone-100 grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-[#FAF5EE] p-1.5 rounded-lg">
                      <span className="block text-[10px] text-stone-500">Protein</span>
                      <span className="font-bold text-[#0D3B22]">{recipe.protein}</span>
                    </div>
                    <div className="bg-[#FAF5EE] p-1.5 rounded-lg">
                      <span className="block text-[10px] text-stone-500">Net Carbs</span>
                      <span className="font-bold text-[#0D3B22]">{recipe.carbs}</span>
                    </div>
                    <div className="bg-[#FAF5EE] p-1.5 rounded-lg">
                      <span className="block text-[10px] text-stone-500">Good Fats</span>
                      <span className="font-bold text-[#0D3B22]">{recipe.fats}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Tab 2: Clinical Blog Articles */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BLOGS.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#E3D7C6] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row group"
              >
                <div className="sm:w-2/5 relative aspect-[16/10] sm:aspect-auto overflow-hidden bg-stone-100">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#0D3B22] text-white rounded-full px-2.5 py-0.5 text-[10px] font-bold">
                    {blog.category}
                  </div>
                </div>

                <div className="sm:w-3/5 p-5 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] text-stone-500 mb-1">
                      <span>{blog.date}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                      <span>•</span>
                      <span className="font-semibold text-emerald-800">{blog.author}</span>
                    </div>
                    <h3 className="font-serif font-bold text-base text-[#0D3B22] leading-snug group-hover:text-emerald-800 transition-colors">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-[#516557] mt-2 leading-relaxed">
                      {blog.summary}
                    </p>
                  </div>

                  <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#0D3B22]">
                    <span className="inline-flex items-center gap-1 group-hover:underline">
                      Read Full Clinical Guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

