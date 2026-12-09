'use client';

import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  Minus,
  Plus,
  Printer,
  Share2,
} from 'lucide-react';
import type { Recipe } from '@/data/recipes';

export const RecipeActionsClient: React.FC<{ recipe: Recipe }> = ({
  recipe,
}) => {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const list: string[] = JSON.parse(
        window.localStorage.getItem('nbl_saved_recipes') || '[]'
      );
      setSaved(list.includes(recipe.slug));
    } catch {
      // Ignore storage error
    }
  }, [recipe.slug]);

  const toggleSave = () => {
    try {
      const list: string[] = JSON.parse(
        window.localStorage.getItem('nbl_saved_recipes') || '[]'
      );
      const next = saved
        ? list.filter((s) => s !== recipe.slug)
        : [...list, recipe.slug];
      window.localStorage.setItem('nbl_saved_recipes', JSON.stringify(next));
      setSaved(!saved);
    } catch {
      setSaved(!saved);
    }
  };

  return (
    <div className="flex flex-wrap gap-2.5 pt-2">
      <a
        href="#ingredients"
        className="px-4 py-2 rounded-full bg-[#197A6B] text-white text-xs font-medium hover:bg-[#136054] transition-colors"
      >
        Jump to recipe
      </a>

      <button
        type="button"
        onClick={toggleSave}
        aria-pressed={saved}
        className={`px-4 py-2 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 transition-colors ${
          saved
            ? 'bg-[#0F3D35] text-white border-[#0F3D35]'
            : 'bg-white border-[#1C3358]/20 text-[#1C3358] hover:border-[#197A6B]'
        }`}
      >
        {saved ? (
          <>
            <Check className="w-3.5 h-3.5" />
            <span>Saved</span>
          </>
        ) : (
          <>
            <Bookmark className="w-3.5 h-3.5" />
            <span>Save</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="px-4 py-2 rounded-full border border-[#1C3358]/20 bg-white text-xs text-[#1C3358] hover:border-[#197A6B] inline-flex items-center gap-1.5"
      >
        <Printer className="w-3.5 h-3.5" />
        <span>Print</span>
      </button>

      <a
        href={`https://wa.me/?text=${encodeURIComponent(
          `${recipe.title} — Nutrition by Lovneet`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2 rounded-full border border-[#197A6B] text-[#197A6B] text-xs font-medium hover:bg-[#DCEBE4]/40 inline-flex items-center gap-1.5"
      >
        <Share2 className="w-3.5 h-3.5" />
        <span>Share on WhatsApp</span>
      </a>
    </div>
  );
};

export const RecipeIngredientsClient: React.FC<{ recipe: Recipe }> = ({
  recipe,
}) => {
  const [servings, setServings] = useState(recipe.servings);
  const [unit, setUnit] = useState<'grams' | 'cups'>('cups');

  const ratio = servings / Math.max(1, recipe.servings);

  const formatMetric = (qty?: number, metricUnit?: string) => {
    if (!qty) return '';
    const scaled = Math.round(qty * ratio);
    return `${scaled}${metricUnit || 'g'}`;
  };

  return (
    <section
      id="ingredients"
      className="rounded-[22px] bg-white border border-[#1C3358]/10 p-6 sm:p-8 space-y-6 shadow-card scroll-mt-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1C3358]/10 pb-4">
        <h2 className="font-serif text-3xl font-normal text-[#1C3358]">
          Ingredients
        </h2>

        <div className="flex flex-wrap items-center gap-3">
          {/* Serves Stepper */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1C3358]/20 px-3 py-1 bg-[#FAF8F3]">
            <span className="text-xs text-[#4B5E7B] pr-1">Serves</span>
            <button
              type="button"
              aria-label="Decrease servings"
              onClick={() => setServings((s) => Math.max(1, s - 1))}
              className="w-6 h-6 rounded-full bg-white border border-[#1C3358]/15 inline-flex items-center justify-center text-[#1C3358]"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-5 text-center text-sm font-medium text-[#1C3358]">
              {servings}
            </span>
            <button
              type="button"
              aria-label="Increase servings"
              onClick={() => setServings((s) => Math.min(12, s + 1))}
              className="w-6 h-6 rounded-full bg-white border border-[#1C3358]/15 inline-flex items-center justify-center text-[#1C3358]"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Cups | Grams Toggle */}
          <div className="inline-flex rounded-full border border-[#1C3358]/20 p-0.5 bg-[#FAF8F3]">
            <button
              type="button"
              onClick={() => setUnit('cups')}
              className={`px-3 py-1 rounded-full text-xs transition-colors ${
                unit === 'cups'
                  ? 'bg-[#0F3D35] text-white font-medium'
                  : 'text-[#1C3358]'
              }`}
            >
              Cups
            </button>
            <button
              type="button"
              onClick={() => setUnit('grams')}
              className={`px-3 py-1 rounded-full text-xs transition-colors ${
                unit === 'grams'
                  ? 'bg-[#0F3D35] text-white font-medium'
                  : 'text-[#1C3358]'
              }`}
            >
              Grams
            </button>
          </div>
        </div>
      </div>

      <ul className="space-y-3">
        {recipe.structuredIngredients.map((ing) => (
          <li
            key={ing.item}
            className="flex items-start justify-between gap-4 py-1.5 border-b border-[#1C3358]/5 last:border-none text-sm sm:text-base text-[#1C3358]"
          >
            <span className="font-light">{ing.item}</span>
            <span className="font-medium text-[#0F3D35] shrink-0">
              {unit === 'grams'
                ? formatMetric(ing.metricQty, ing.metricUnit)
                : ratio === 1
                ? ing.cupQty
                : `${ing.cupQty} (x${ratio.toFixed(1).replace(/\.0$/, '')})`}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};
