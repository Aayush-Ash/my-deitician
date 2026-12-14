'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  ArrowRight,
  Clock,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { RECIPES } from '@/data/recipes';

const GOAL_FILTERS = [
  'PCOS & Hormones',
  'Gut health',
  'Weight & Metabolic',
  'Thyroid',
  'Skin & Hair',
  'Motherhood & Fertility',
];
const MEAL_FILTERS = ['Breakfast', 'Lunch', 'Snacks', 'Dinner', 'Drinks'];
const TIME_FILTERS = ['Under 15 mins', '15-30 mins', '30+ mins'];
const DIET_FILTERS = ['Vegetarian', 'Vegan', 'High protein', 'Gluten free', 'Egg-based'];

function RecipeSearchSync({
  onQuery,
}: {
  onQuery: (q: string) => void;
}) {
  const searchParams = useSearchParams();
  const q = searchParams.get('q') || '';
  useEffect(() => {
    onQuery(q);
  }, [q, onQuery]);
  return null;
}

export default function RecipesPage() {
  const [query, setQuery] = useState('');
  const [goals, setGoals] = useState<string[]>([]);
  const [meals, setMeals] = useState<string[]>([]);
  const [times, setTimes] = useState<string[]>([]);
  const [diets, setDiets] = useState<string[]>([]);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleQuerySync = React.useCallback((q: string) => {
    setQuery(q);
  }, []);

  const toggleItem = (
    item: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setIsUpdating(true);
    setter((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
    setTimeout(() => setIsUpdating(false), 180);
  };

  const clearAll = () => {
    setQuery('');
    setGoals([]);
    setMeals([]);
    setTimes([]);
    setDiets([]);
  };

  const activeChips = [
    ...goals.map((v) => ({ group: 'Goal', value: v })),
    ...meals.map((v) => ({ group: 'Meal', value: v })),
    ...times.map((v) => ({ group: 'Time', value: v })),
    ...diets.map((v) => ({ group: 'Diet', value: v })),
  ];

  const removeChip = (group: string, value: string) => {
    if (group === 'Goal') toggleItem(value, setGoals);
    if (group === 'Meal') toggleItem(value, setMeals);
    if (group === 'Time') toggleItem(value, setTimes);
    if (group === 'Diet') toggleItem(value, setDiets);
  };

  const filtered = useMemo(() => {
    return RECIPES.filter((r) => {
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.ingredients.some((ing) => ing.toLowerCase().includes(q));

      const gMatch =
        goals.length === 0 || goals.some((g) => r.goals.includes(g));
      const mMatch = meals.length === 0 || meals.includes(r.category);
      const tMatch = times.length === 0 || times.includes(r.timeBucket);
      const dMatch =
        diets.length === 0 || diets.some((d) => r.dietTypes.includes(d));

      return qMatch && gMatch && mMatch && tMatch && dMatch;
    });
  }, [query, goals, meals, times, diets]);

  const renderCheckboxGroup = (
    title: string,
    options: string[],
    selected: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => (
    <div className="space-y-2.5">
      <h3 className="kick text-[11px] tracking-[0.18em]">
        {title}
      </h3>
      <div className="space-y-1.5">
        {options.map((opt) => {
          const checked = selected.includes(opt);
          return (
            <label
              key={opt}
              className="flex items-center gap-2.5 cursor-pointer py-1 text-sm text-[var(--ink)]"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => toggleItem(opt, setter)}
                className="w-4 h-4 rounded accent-[#3FB97A]"
              />
              <span className={checked ? 'font-medium text-[var(--pri)]' : 'text-[var(--mut)]'}>
                {opt}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="relative isolate hero-glow py-14 sm:py-18">
      <Suspense fallback={null}>
        <RecipeSearchSync onQuery={handleQuerySync} />
      </Suspense>
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
        {/* Page Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--line)] pb-8">
          <div className="max-w-2xl space-y-3">
            <p className="kick">Clinical Kitchen</p>
            <h1 className="text-[clamp(36px,4.5vw,58px)] font-light tracking-[-0.025em] text-[var(--ink)] leading-[1.06]">
              Recipes that work{' '}
              <strong className="font-semibold">for your body.</strong>
            </h1>
            <p className="text-[17px] text-[var(--mut)] font-light">
              Tested in real Indian kitchens for hormone steadiness, lighter
              digestion, and calm everyday nutrition.
            </p>
          </div>

          <div className="flex items-center gap-2.5 w-full lg:w-auto">
            <div className="relative flex-1 lg:w-80">
              <Search
                className="w-4 h-4 text-[var(--mut)] absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <label htmlFor="recipe-search" className="sr-only">
                Search recipes by dish or ingredient
              </label>
              <input
                id="recipe-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search rajma, amla, khichdi..."
                className="w-full rounded-full border border-[var(--line)] bg-[var(--surf)] pl-10 pr-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--mut)]/75 focus:outline-none focus:border-[var(--pri)]"
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileSheetOpen(true)}
              className="lg:hidden px-4 py-3 rounded-full border border-[var(--line)] bg-[var(--surf)] text-sm text-[var(--ink)] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-[var(--pri)]" aria-hidden="true" />
              <span>Filter recipes</span>
            </button>
          </div>
        </div>

        {/* Active Chips */}
        {(activeChips.length > 0 || query.trim()) && (
          <div className="flex flex-wrap items-center gap-2">
            {activeChips.map((chip) => (
              <button
                key={`${chip.group}-${chip.value}`}
                type="button"
                onClick={() => removeChip(chip.group, chip.value)}
                className="px-3.5 py-1.5 rounded-full bg-[var(--careT)] border border-[var(--line)] text-[var(--kick)] text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{chip.value}</span>
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAll}
              className="text-xs font-medium text-[var(--pri)] underline ml-2 cursor-pointer"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Sidebar + 3-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Filter Rail */}
          <aside className="hidden lg:block lg:col-span-3 rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 space-y-6">
            {renderCheckboxGroup('Goal', GOAL_FILTERS, goals, setGoals)}
            <div className="border-t border-[var(--line)] pt-5">
              {renderCheckboxGroup('Meal', MEAL_FILTERS, meals, setMeals)}
            </div>
            <div className="border-t border-[var(--line)] pt-5">
              {renderCheckboxGroup('Time', TIME_FILTERS, times, setTimes)}
            </div>
            <div className="border-t border-[var(--line)] pt-5">
              {renderCheckboxGroup('Diet', DIET_FILTERS, diets, setDiets)}
            </div>
          </aside>

          {/* Recipes Grid */}
          <div className="lg:col-span-9 space-y-6">
            {isUpdating ? (
              <div
                aria-label="Loading recipes"
                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
              >
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="h-80 rounded-[24px] bg-[var(--surf)] animate-pulse border border-[var(--line)]"
                  />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-10 text-center space-y-4">
                <h2 className="text-2xl font-medium text-[var(--ink)]">
                  Nothing matches yet.
                </h2>
                <p className="text-sm text-[var(--mut)] font-light max-w-md mx-auto">
                  Try removing one dietary filter or clearing your search to
                  browse our everyday kitchen recipes.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="px-6 py-2.5 rounded-full bg-[var(--pri)] text-[var(--on)] text-sm font-medium cursor-pointer"
                >
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filtered.slice(0, visibleCount).map((recipe) => (
                    <Link
                      key={recipe.id}
                      href={`/recipes/${recipe.slug}`}
                      className="group rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--pri)] overflow-hidden transition-all hover:-translate-y-1 flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-48 bg-[var(--sunk)]">
                          <Image
                            src={recipe.image}
                            alt={recipe.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 350px"
                            className="object-cover"
                          />
                          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[var(--bg)]/85 backdrop-blur-md border border-[var(--line)] text-[var(--ink)] text-[11px] font-medium inline-flex items-center gap-1">
                            <Clock className="w-3 h-3 text-[var(--pri)]" aria-hidden="true" />
                            {recipe.time}
                          </span>
                        </div>
                        <div className="p-5 space-y-2">
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--goldM)]">
                            {recipe.category} · Serves {recipe.servings}
                          </span>
                          <h2 className="text-xl font-medium text-[var(--ink)] group-hover:text-[var(--pri)] transition-colors">
                            {recipe.title}
                          </h2>
                          <p className="text-sm text-[var(--mut)] font-light line-clamp-2">
                            {recipe.description}
                          </p>
                        </div>
                      </div>
                      <div className="px-5 pb-5 pt-2 flex items-center gap-1.5 text-sm font-medium text-[var(--pri)]">
                        <span>See recipe</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </div>
                    </Link>
                  ))}
                </div>

                {filtered.length > visibleCount && (
                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => setVisibleCount((v) => v + 6)}
                      className="px-6 py-2.5 rounded-full border border-[var(--line)] bg-[var(--surf)] hover:border-[var(--pri)] text-sm text-[var(--ink)] cursor-pointer transition-colors"
                    >
                      Show more recipes
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet Filters */}
      {mobileSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter recipes"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-end lg:hidden"
        >
          <div className="w-full max-h-[82vh] overflow-y-auto rounded-t-[26px] bg-[var(--surf)] border-t border-[var(--line)] p-6 space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
              <h2 className="text-2xl font-medium text-[var(--ink)]">
                Filter recipes
              </h2>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="Close filters"
                className="p-2 rounded-full bg-[var(--sunk)] text-[var(--ink)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {renderCheckboxGroup('Goal', GOAL_FILTERS, goals, setGoals)}
            {renderCheckboxGroup('Meal', MEAL_FILTERS, meals, setMeals)}
            {renderCheckboxGroup('Time', TIME_FILTERS, times, setTimes)}
            {renderCheckboxGroup('Diet', DIET_FILTERS, diets, setDiets)}

            <div className="flex gap-3 pt-2 sticky bottom-0 bg-[var(--surf)] py-3 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 py-3 rounded-full border border-[var(--line)] text-sm text-[var(--ink)] cursor-pointer"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="flex-1 py-3 rounded-full bg-[var(--pri)] text-[var(--on)] text-sm font-medium cursor-pointer"
              >
                Apply ({filtered.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
