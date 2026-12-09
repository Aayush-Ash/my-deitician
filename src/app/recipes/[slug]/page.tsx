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
    <div className="bg-[#FAF8F3] py-10 sm:py-14">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        {/* Breadcrumb + Top Split Hero */}
        <header className="space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#4B5E7B]"
          >
            <Link href="/recipes" className="hover:text-[#197A6B]">
              Recipes
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#1C3358] font-medium">{recipe.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="eyebrow-tracked">{recipe.category}</p>
              <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1C3358] leading-[1.08]">
                {recipe.title}
              </h1>
              <p className="text-base sm:text-lg text-[#4B5E7B] font-light leading-relaxed">
                {recipe.description}
              </p>

              {/* 4 Meta Pills: Prep / Cook / Serves / Diet */}
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#1C3358]/10 text-xs text-[#1C3358]">
                  Prep: <strong>{recipe.prepTime}</strong>
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#1C3358]/10 text-xs text-[#1C3358]">
                  Cook: <strong>{recipe.cookTime}</strong>
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-white border border-[#1C3358]/10 text-xs text-[#1C3358]">
                  Serves: <strong>{recipe.servings}</strong>
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-[#DCEBE4] text-[#0F3D35] text-xs font-medium">
                  {recipe.dietTypes[0]}
                </span>
              </div>

              <RecipeActionsClient recipe={recipe} />
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-[22px] overflow-hidden border border-[#1C3358]/10 shadow-lift bg-[#EFE6C8]">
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
        <section className="rounded-[22px] bg-[#EFE6C8]/75 border border-[#C6A24A]/40 p-6 sm:p-8 space-y-2">
          <div className="flex items-center gap-2 text-[#6D5A28]">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <p className="eyebrow-tracked text-[#6D5A28]">
              Why Lovneet likes it
            </p>
          </div>
          <p className="text-base sm:text-lg text-[#1C3358] font-light leading-relaxed max-w-4xl">
            {recipe.whyLovneetLikesIt}
          </p>
        </section>

        {/* 2-Column Recipe Body + Sticky Nutrition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <RecipeIngredientsClient recipe={recipe} />

            {/* Method */}
            <section className="rounded-[22px] bg-white border border-[#1C3358]/10 p-6 sm:p-8 space-y-5 shadow-card">
              <h2 className="font-serif text-3xl font-normal text-[#1C3358]">
                Method
              </h2>
              <ol className="space-y-4">
                {recipe.steps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="w-7 h-7 rounded-full bg-[#DCEBE4] text-[#0F3D35] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-sm sm:text-base text-[#4B5E7B] font-light leading-relaxed">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            {/* Make It Yours */}
            <section className="rounded-[22px] bg-[#E8EEF2]/60 border border-[#1C3358]/10 p-6 sm:p-8 space-y-3">
              <h2 className="font-serif text-2xl font-normal text-[#1C3358]">
                Make it yours
              </h2>
              <ul className="space-y-2">
                {recipe.makeItYours.map((swap) => (
                  <li
                    key={swap}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[#4B5E7B] font-light"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C6A24A] mt-2 shrink-0" />
                    <span>{swap}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky Nutrition Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-[22px] bg-white border border-[#1C3358]/10 p-6 space-y-4 shadow-card">
              <h2 className="font-serif text-2xl font-normal text-[#1C3358]">
                Nutrition per serving (approx.)
              </h2>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-2xl bg-[#FAF8F3] p-3">
                  <p className="text-xs text-[#6A7B93]">Calories</p>
                  <p className="font-serif text-xl text-[#1C3358]">
                    {recipe.calories} kcal
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FAF8F3] p-3">
                  <p className="text-xs text-[#6A7B93]">Protein</p>
                  <p className="font-serif text-xl text-[#1C3358]">
                    {recipe.protein}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FAF8F3] p-3">
                  <p className="text-xs text-[#6A7B93]">Carbs</p>
                  <p className="font-serif text-xl text-[#1C3358]">
                    {recipe.carbs}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FAF8F3] p-3">
                  <p className="text-xs text-[#6A7B93]">Fats · Fiber</p>
                  <p className="font-serif text-xl text-[#1C3358]">
                    {recipe.fats} · {recipe.fiber}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[22px] bg-white border border-[#1C3358]/10 p-6 space-y-3 shadow-card">
              <p className="eyebrow-tracked text-[10px]">Good for</p>
              <div className="flex flex-wrap gap-2">
                {recipe.goodFor.map((tag) => (
                  <Link
                    key={tag.hubSlug}
                    href={`/health-hubs/${tag.hubSlug}`}
                    className="px-3.5 py-1.5 rounded-full bg-[#DCEBE4]/70 text-[#0F3D35] text-xs font-medium hover:bg-[#197A6B] hover:text-white transition-colors"
                  >
                    {tag.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Consultation Dark CTA */}
        <section className="dark-band rounded-[22px] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="eyebrow-tracked text-[#C6A24A]">Personalized Meals</p>
            <h2 className="font-serif text-3xl font-light text-white">
              Want a weekly rhythm of recipes built for your labs?
            </h2>
          </div>
          <Link
            href="/enquire"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#197A6B] text-white text-sm font-medium shrink-0"
          >
            <span>Request a consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>

        {/* Cook Next */}
        <section className="space-y-6">
          <h2 className="font-serif text-3xl font-light text-[#1C3358]">
            Cook next
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cookNext.map((item) => (
              <Link
                key={item.id}
                href={`/recipes/${item.slug}`}
                className="group rounded-[22px] bg-white border border-[#1C3358]/10 overflow-hidden shadow-card hover:shadow-soft transition-all"
              >
                <div className="relative h-40 bg-[#EFE6C8]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="350px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5 space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#6D5A28]">
                    {item.category} · {item.time}
                  </p>
                  <h3 className="font-serif text-xl text-[#1C3358] group-hover:text-[#197A6B]">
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
