import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import { HEALTH_HUBS, getHealthHubBySlug } from '@/data/healthHubs';
import { BLOGS, RECIPES } from '@/data/recipes';
import { HealthHubArticlesClient } from '@/components/HealthHubArticlesClient';

export function generateStaticParams() {
  return HEALTH_HUBS.map((h) => ({ slug: h.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const hub = getHealthHubBySlug(params.slug);
  if (!hub) return { title: 'Health Hub Not Found' };

  return {
    title: hub.seoTitle,
    description: hub.seoDescription,
    alternates: { canonical: `/health-hubs/${hub.slug}` },
  };
}

export default function HealthHubDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const hub = getHealthHubBySlug(params.slug);
  if (!hub) {
    notFound();
  }

  const startHereArticles = hub.startHereSlugs
    .map((slug) => BLOGS.find((b) => b.slug === slug))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const hubRecipes = hub.recipeSlugs
    .map((slug) => RECIPES.find((r) => r.slug === slug))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  const hubArticles = [
    ...BLOGS.filter((b) => b.hubSlug === hub.slug),
    ...BLOGS.filter((b) => b.hubSlug !== hub.slug),
  ];

  return (
    <div className="bg-[#FAF8F3]">
      {/* Hub Header */}
      <section className="py-12 sm:py-16 border-b border-[#1C3358]/10 bg-[#E8EEF2]/50">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#4B5E7B]"
          >
            <Link href="/health-hubs" className="hover:text-[#197A6B]">
              Health hubs
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#1C3358] font-medium">{hub.title}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <p className="eyebrow-tracked">{hub.eyebrow}</p>
            <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1C3358] leading-[1.08]">
              {hub.headline}
            </h1>
            <p className="text-base sm:text-lg text-[#4B5E7B] font-light leading-relaxed">
              {hub.heroDescription}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {hub.topics.map((topic) => (
              <span
                key={topic}
                className="px-4 py-1.5 rounded-full bg-white border border-[#1C3358]/15 text-xs font-medium text-[#1C3358]"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16 space-y-16">
        {/* Start Here (3 cards) */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <p className="eyebrow-tracked">Essential Guides</p>
            <h2 className="font-serif text-3xl font-light text-[#1C3358]">
              Start here
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {startHereArticles.map((post) => (
              <Link
                key={post.id}
                href={`/learn/${post.slug}`}
                className="group rounded-[22px] bg-white border border-[#1C3358]/10 overflow-hidden shadow-card hover:shadow-soft transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-[#DCEBE4]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D5A28]">
                      {post.readTime}
                    </span>
                    <h3 className="font-serif text-2xl font-normal text-[#1C3358] group-hover:text-[#197A6B]">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#4B5E7B] font-light line-clamp-2">
                      {post.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-2 flex items-center gap-1.5 text-sm font-medium text-[#197A6B]">
                  <span>Read guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Answers FAQ */}
        <section className="space-y-5 max-w-4xl">
          <div className="space-y-1.5">
            <p className="eyebrow-tracked">Clinical Q&amp;A</p>
            <h2 className="font-serif text-3xl font-light text-[#1C3358]">
              Quick answers
            </h2>
          </div>

          <div className="space-y-3">
            {hub.faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl bg-white border border-[#1C3358]/10 p-5 open:border-[#197A6B]/40"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-3 font-serif text-xl text-[#1C3358]">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-[#197A6B] shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="pt-3 text-sm sm:text-base text-[#4B5E7B] font-light leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Filterable Article List */}
        <HealthHubArticlesClient
          hubTitle={hub.title}
          articles={hubArticles}
          topics={hub.topics}
        />

        {/* Recipes Supporting This Hub */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="eyebrow-tracked">Kitchen Support</p>
              <h2 className="font-serif text-3xl font-light text-[#1C3358]">
                Recipes that support {hub.title.toLowerCase()}
              </h2>
            </div>
            <Link
              href="/recipes"
              className="text-sm font-medium text-[#197A6B] hover:text-[#0F3D35]"
            >
              All recipes →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {hubRecipes.map((recipe) => (
              <Link
                key={recipe.id}
                href={`/recipes/${recipe.slug}`}
                className="group rounded-[22px] bg-white border border-[#1C3358]/10 overflow-hidden shadow-card hover:shadow-soft transition-all"
              >
                <div className="relative h-40 bg-[#EFE6C8]">
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#6D5A28]">
                    {recipe.category} · {recipe.time}
                  </p>
                  <h3 className="font-serif text-lg text-[#1C3358] group-hover:text-[#197A6B]">
                    {recipe.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Dark Band Program Handoff */}
        <section className="dark-band rounded-[22px] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lift">
          <div className="space-y-2 max-w-2xl">
            <p className="eyebrow-tracked text-[#C6A24A]">Personalized Care</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
              {hub.programBannerTitle}
            </h2>
            <p className="text-base text-[#FAF8F3]/80 font-light">
              {hub.programBannerSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={`/programs/${hub.relatedProgramSlug}`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors"
            >
              <span>See program details</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
