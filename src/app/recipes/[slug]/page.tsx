import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight, ChevronRight, Sparkles } from 'lucide-react';
import { RECIPES, getRecipeBySlug } from '@/data/recipes';
import {
  RecipeActionsClient,
  RecipeIngredientsClient,
} from '@/components/RecipeInteractiveClient';

export function generateStaticParams() {
  return RECIPES.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const recipe = getRecipeBySlug(params.slug);
  if (!recipe) return { title: 'Recipe Not Found' };

  return {
    title: recipe.title,
    description: recipe.description,
    alternates: { canonical: `/recipes/${recipe.slug}` },
  };
}

export default function RecipeDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const recipe = getRecipeBySlug(params.slug);
  if (!recipe) {
    notFound();
  }

  const cookNext = RECIPES.filter((r) => r.slug !== recipe.slug).slice(0, 3);

  return (
    <div className="relative isolate hero-glow py-10 sm:py-14">
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        {/* Breadcrumb + Top Split Hero */}
        <header className="space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[var(--mut)]"
          >
            <Link href="/recipes" className="hover:text-[var(--pri)]">
              Recipes
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[var(--ink)] font-medium">{recipe.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="kick">{recipe.category}</p>
              <h1 className="text-[clamp(34px,4.5vw,56px)] font-light tracking-[-0.025em] text-[var(--ink)] leading-[1.06]">
                {recipe.title}
              </h1>
              <p className="text-[17px] text-[var(--mut)] font-light leading-relaxed">
                {recipe.description}
              </p>

              {/* 4 Meta Pills: Prep / Cook / Serves / Diet */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3.5 py-1.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-xs text-[var(--ink)]">
                  Prep: <strong>{recipe.prepTime}</strong>
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-xs text-[var(--ink)]">
                  Cook: <strong>{recipe.cookTime}</strong>
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-xs text-[var(--ink)]">
                  Serves: <strong>{recipe.servings}</strong>
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-[var(--careT)] border border-[var(--line)] text-[var(--kick)] text-xs font-medium">
                  {recipe.dietTypes[0]}
                </span>
              </div>

              <RecipeActionsClient recipe={recipe} />
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden border border-[var(--line)] bg-[var(--surf)]">
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Why Lovneet Likes It */}
        <section className="rounded-[24px] bg-[var(--surf)] border border-[var(--gold)]/45 p-6 sm:p-8 space-y-2">
          <div className="flex items-center gap-2 text-[var(--goldK)]">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <p className="kick text-[var(--goldK)] m-0">
              Why Lovneet likes it
            </p>
          </div>
          <p className="text-base sm:text-lg text-[var(--ink)] font-light leading-relaxed max-w-4xl">
            {recipe.whyLovneetLikesIt}
          </p>
        </section>

        {/* 2-Column Recipe Body + Sticky Nutrition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <RecipeIngredientsClient recipe={recipe} />

            {/* Method */}
            <section className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 sm:p-8 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-normal text-[var(--ink)]">
                Method
              </h2>
              <ol className="space-y-4">
                {recipe.steps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full bg-[var(--careT)] border border-[var(--line)] text-[var(--pri)] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-sm sm:text-base text-[var(--mut)] font-light leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Make It Yours */}
            <section className="rounded-[24px] bg-[var(--sunk)] border border-[var(--line)] p-6 sm:p-8 space-y-3">
              <h2 className="text-2xl font-normal text-[var(--ink)]">
                Make it yours
              </h2>
              <ul className="space-y-2">
                {recipe.makeItYours.map((swap) => (
                  <li
                    key={swap}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--mut)] font-light"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--goldM)] mt-2 shrink-0" />
                    <span>{swap}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky Nutrition Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 space-y-4">
              <h2 className="text-xl font-medium text-[var(--ink)]">
                Nutrition per serving (approx.)
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-[var(--sunk)] border border-[var(--line)] p-3">
                  <p className="text-xs text-[var(--mut)]">Calories</p>
                  <p className="text-lg font-medium text-[var(--ink)]">
                    {recipe.calories} kcal
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--sunk)] border border-[var(--line)] p-3">
                  <p className="text-xs text-[var(--mut)]">Protein</p>
                  <p className="text-lg font-medium text-[var(--ink)]">
                    {recipe.protein}
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--sunk)] border border-[var(--line)] p-3">
                  <p className="text-xs text-[var(--mut)]">Carbs</p>
                  <p className="text-lg font-medium text-[var(--ink)]">
                    {recipe.carbs}
                  </p>
                </div>
                <div className="rounded-2xl bg-[var(--sunk)] border border-[var(--line)] p-3">
                  <p className="text-xs text-[var(--mut)]">Fats · Fiber</p>
                  <p className="text-lg font-medium text-[var(--ink)]">
                    {recipe.fats} · {recipe.fiber}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 space-y-3">
              <p className="kick text-[11px] m-0">Good for</p>
              <div className="flex flex-wrap gap-2">
                {recipe.goodFor.map((tag) => (
                  <Link
                    key={tag.hubSlug}
                    href={`/health-hubs/${tag.hubSlug}`}
                    className="px-3.5 py-1.5 rounded-full bg-[var(--careT)] border border-[var(--line)] text-[var(--kick)] text-xs font-medium hover:bg-[var(--pri)] hover:text-[var(--on)] transition-colors"
                  >
                    {tag.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Consultation Dark CTA */}
        <section className="rounded-[28px] bg-[var(--form)] border border-[var(--line)] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="kick text-[var(--goldK)] m-0">Personalized Meals</p>
            <h2 className="text-3xl font-light text-[var(--ink)]">
              Want a weekly rhythm of recipes built for <strong className="font-semibold">your labs?</strong>
            </h2>
          </div>
          <Link
            href="/enquire"
            className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-sm font-medium shrink-0 transition-colors"
          >
            <span>Request a consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>

        {/* Cook Next */}
        <section className="space-y-6">
          <h2 className="text-3xl font-light text-[var(--ink)]">
            Cook <strong className="font-semibold">next</strong>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cookNext.map((item) => (
              <Link
                key={item.id}
                href={`/recipes/${item.slug}`}
                className="group rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--pri)] overflow-hidden transition-all"
              >
                <div className="relative h-40 bg-[var(--sunk)]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="350px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--goldM)] font-semibold">
                    {item.category} · {item.time}
                  </p>
                  <h3 className="text-xl font-medium text-[var(--ink)] group-hover:text-[var(--pri)] transition-colors">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
