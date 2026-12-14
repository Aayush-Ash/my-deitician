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
        className="px-5 py-2.5 rounded-full bg-[var(--pri)] text-[var(--on)] text-xs font-medium hover:bg-[var(--priH)] transition-colors"
      >
        Jump to recipe
      </a>

      <button
        type="button"
        onClick={toggleSave}
        aria-pressed={saved}
        className={`px-4 py-2.5 rounded-full border text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
          saved
            ? 'bg-[var(--careT)] text-[var(--kick)] border-[var(--pri)]'
            : 'bg-[var(--surf)] border-[var(--line)] text-[var(--ink)] hover:border-[var(--pri)]'
        }`}
      >
        {saved ? (
          <>
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Saved</span>
          </>
        ) : (
          <>
            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Save</span>
          </>
        )}
      </button>

      <button
        type="button"
        onClick={() => window.print()}
        className="px-4 py-2.5 rounded-full border border-[var(--line)] bg-[var(--surf)] text-xs text-[var(--ink)] hover:border-[var(--pri)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
      >
        <Printer className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Print</span>
      </button>

      <a
        href={`https://wa.me/?text=${encodeURIComponent(
          `${recipe.title} — Nutrition by Lovneet`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-4 py-2.5 rounded-full border border-[var(--pri)] text-[var(--pri)] text-xs font-medium hover:bg-[var(--pri)] hover:text-[var(--on)] inline-flex items-center gap-1.5 transition-colors"
      >
        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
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
      className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 sm:p-8 space-y-6 scroll-mt-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <h2 className="text-2xl sm:text-3xl font-normal text-[var(--ink)]">
          Ingredients
        </h2>

        <div className="flex flex-wrap items-center gap-3">
          {/* Serves Stepper */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1 bg-[var(--sunk)]">
            <span className="text-xs text-[var(--mut)] pr-1">Serves</span>
            <button
              type="button"
              aria-label="Decrease servings"
              onClick={() => setServings((s) => Math.max(1, s - 1))}
              className="w-6 h-6 rounded-full bg-[var(--surf)] border border-[var(--line)] inline-flex items-center justify-center text-[var(--ink)] cursor-pointer"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-5 text-center text-sm font-medium text-[var(--ink)]">
              {servings}
            </span>
            <button
              type="button"
              aria-label="Increase servings"
              onClick={() => setServings((s) => Math.min(12, s + 1))}
              className="w-6 h-6 rounded-full bg-[var(--surf)] border border-[var(--line)] inline-flex items-center justify-center text-[var(--ink)] cursor-pointer"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Cups | Grams Toggle */}
          <div className="inline-flex rounded-full border border-[var(--line)] p-0.5 bg-[var(--sunk)]">
            <button
              type="button"
              onClick={() => setUnit('cups')}
              className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                unit === 'cups'
                  ? 'bg-[var(--pri)] text-[var(--on)] font-medium'
                  : 'text-[var(--ink)]'
              }`}
            >
              Cups
            </button>
            <button
              type="button"
              onClick={() => setUnit('grams')}
              className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                unit === 'grams'
                  ? 'bg-[var(--pri)] text-[var(--on)] font-medium'
                  : 'text-[var(--ink)]'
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
            className="flex items-start justify-between gap-4 py-1.5 border-b border-[var(--line)]/60 last:border-none text-sm sm:text-base text-[var(--ink)]"
          >
            <span className="font-light">{ing.item}</span>
            <span className="font-medium text-[var(--pri)] shrink-0">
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
