import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, Users, Sparkles } from 'lucide-react';
import { RECIPES, getRecipeBySlug } from '@/data/recipes';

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
    title: `${recipe.title} — Healthy Recipe`,
    description: recipe.description,
    alternates: {
      canonical: `/recipes/${recipe.slug}`,
    },
    openGraph: {
      title: `${recipe.title} | Nutrition by Lovneet`,
      description: recipe.description,
      url: `/recipes/${recipe.slug}`,
      images: [{ url: recipe.image }],
    },
  };
}

export default function RecipeDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const recipe = getRecipeBySlug(params.slug);
  if (!recipe) notFound();

  return (
    <div className="bg-[#FBF9F4] py-12 lg:py-16">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/recipes"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#616B47] hover:text-[#233F16]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Recipe Library</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 rounded-full bg-[#4B5535] text-white text-[10px] font-semibold uppercase tracking-[0.14em]">
                {recipe.category}
              </span>
              {recipe.dietTags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full bg-[#EFECE2] text-[#2C3026] text-[10px] font-medium"
                >
                  {t}
                </span>
              ))}
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
              {recipe.title}
            </h1>

            <p className="text-sm text-[#5E6459] leading-relaxed">
              {recipe.description}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-[#2C3026] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#616B47]" aria-hidden="true" />
                {recipe.time}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#616B47]" aria-hidden="true" />
                {recipe.servings} Serving{recipe.servings > 1 ? 's' : ''}
              </span>
              <span>{recipe.calories} kcal</span>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#E7E2D5] shadow-soft aspect-[4/3] bg-[#EFECE2]">
              <img src={recipe.image} alt={recipe.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        {/* Macros Bar */}
        <div className="grid grid-cols-4 gap-3 bg-white rounded-2xl border border-[#EAE4D7] p-5 text-center">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#7A8073] block">Calories</span>
            <span className="font-serif text-2xl text-[#2C3026]">{recipe.calories}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#7A8073] block">Protein</span>
            <span className="font-serif text-2xl text-[#2C3026]">{recipe.protein}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#7A8073] block">Carbs</span>
            <span className="font-serif text-2xl text-[#2C3026]">{recipe.carbs}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-[#7A8073] block">Good Fats</span>
            <span className="font-serif text-2xl text-[#2C3026]">{recipe.fats}</span>
          </div>
        </div>

        {/* Ingredients & Steps */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 bg-[#F2EFE6] rounded-3xl border border-[#E5E0D3] p-7 space-y-4">
            <h2 className="font-serif text-2xl text-[#2C3026]">Ingredients</h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#5E6459]">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-[#616B47] font-bold">&bull;</span>
                  <span>{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-7 bg-white rounded-3xl border border-[#EAE4D7] p-7 space-y-4">
            <h2 className="font-serif text-2xl text-[#2C3026]">Method</h2>
            <ol className="space-y-3.5 text-xs sm:text-sm text-[#5E6459]">
              {recipe.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#233F16] text-white text-[11px] font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6 bg-[#F2EFE6] rounded-2xl p-4 border border-[#E5E0D3] space-y-1">
              <p className="text-[10px] uppercase tracking-[0.16em] font-bold text-[#616B47] inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" /> Clinical Nutritionist Note
              </p>
              <p className="text-xs text-[#2C3026] leading-relaxed">{recipe.nutritionistNote}</p>
            </div>
          </div>
        </div>

        {/* Enquire CTA */}
        <div className="bg-[#233F16] text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="font-serif text-2xl">Want meals tailored to your health goals?</h3>
            <p className="text-xs text-[#D5DEC9] mt-1">
              Every personalized plan includes custom recipes built around your lifestyle.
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
    </div>
  );
}
