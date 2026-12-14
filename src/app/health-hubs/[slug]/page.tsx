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
    <div className="relative isolate hero-glow">
      {/* Hub Header */}
      <section className="relative z-10 py-12 sm:py-16 border-b border-[var(--line)] bg-[var(--band)]/70">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[var(--mut)]"
          >
            <Link href="/health-hubs" className="hover:text-[var(--pri)]">
              Health hubs
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[var(--ink)] font-medium">{hub.title}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <p className="kick">{hub.eyebrow}</p>
            <h1 className="text-[clamp(34px,4.5vw,56px)] font-light tracking-[-0.025em] text-[var(--ink)] leading-[1.08]">
              {hub.headline}
            </h1>
            <p className="text-[17px] text-[var(--mut)] font-light leading-relaxed">
              {hub.heroDescription}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {hub.topics.map((topic) => (
              <span
                key={topic}
                className="px-4 py-1.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-xs font-medium text-[var(--ink)]"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16 space-y-16">
        {/* Start Here (3 cards) */}
        <section className="space-y-6">
          <div className="space-y-1.5">
            <p className="kick">Essential Guides</p>
            <h2 className="text-3xl font-light text-[var(--ink)]">
              Start <strong className="font-semibold">here</strong>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {startHereArticles.map((post) => (
              <Link
                key={post.id}
                href={`/learn/${post.slug}`}
                className="group rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--pri)] overflow-hidden transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-[var(--sunk)]">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2.5">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--goldM)]">
                      {post.readTime}
                    </span>
                    <h3 className="text-xl font-medium text-[var(--ink)] group-hover:text-[var(--pri)] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[var(--mut)] font-light line-clamp-2">
                      {post.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-2 flex items-center gap-1.5 text-sm font-medium text-[var(--pri)]">
                  <span>Read guide</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Quick Answers FAQ */}
        <section className="space-y-5 max-w-4xl">
          <div className="space-y-1.5">
            <p className="kick">Clinical Q&amp;A</p>
            <h2 className="text-3xl font-light text-[var(--ink)]">
              Quick <strong className="font-semibold">answers</strong>
            </h2>
          </div>

          <div className="space-y-3">
            {hub.faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-[20px] bg-[var(--surf)] border border-[var(--line)] p-5 open:border-[var(--pri)]/60"
              >
                <summary className="cursor-pointer list-none flex items-center justify-between gap-3 text-lg font-medium text-[var(--ink)]">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 text-[var(--pri)] shrink-0 transition-transform group-open:rotate-180" />
                </summary>
                <p className="pt-3 text-sm sm:text-base text-[var(--mut)] font-light leading-relaxed">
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
              <p className="kick">Kitchen Support</p>
              <h2 className="text-3xl font-light text-[var(--ink)]">
                Recipes that support {hub.title.toLowerCase()}
              </h2>
            </div>
            <Link
              href="/recipes"
              className="text-sm font-medium text-[var(--pri)] hover:text-[var(--priH)]"
            >
              All recipes →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {hubRecipes.map((recipe) => (
              <Link
                key={recipe.id}
                href={`/recipes/${recipe.slug}`}
                className="group rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--pri)] overflow-hidden transition-all"
              >
                <div className="relative h-40 bg-[var(--sunk)]">
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--goldM)] font-semibold">
                    {recipe.category} · {recipe.time}
                  </p>
                  <h3 className="text-lg font-medium text-[var(--ink)] group-hover:text-[var(--pri)] transition-colors">
                    {recipe.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Dark Band Program Handoff */}
        <section className="rounded-[28px] bg-[var(--form)] border border-[var(--line)] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="kick text-[var(--goldK)] m-0">Personalized Care</p>
            <h2 className="text-3xl sm:text-4xl font-light text-[var(--ink)]">
              {hub.programBannerTitle}
            </h2>
            <p className="text-base text-[var(--mut)] font-light">
              {hub.programBannerSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={`/programs/${hub.relatedProgramSlug}`}
              className="inline-flex items-center gap-2 min-h-[54px] px-7 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-sm font-medium transition-colors"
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
