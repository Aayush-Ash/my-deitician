import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { BLOGS, RECIPES, getBlogBySlug } from '@/data/recipes';
import { getProgramBySlug } from '@/data/programs';
import { ArticleInteractionClient } from '@/components/ArticleInteractionClient';

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogBySlug(params.slug);
  if (!post) return { title: 'Article Not Found' };

  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/learn/${post.slug}` },
  };
}

export default function ArticleDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogBySlug(params.slug);
  if (!post) {
    notFound();
  }

  const relatedProgram = getProgramBySlug(post.relatedProgramSlug);
  const tryRecipe = RECIPES.find((r) => r.slug === post.tryRecipeSlug);
  const keepReading = BLOGS.filter((b) => b.slug !== post.slug).slice(0, 3);

  const tocItems = [
    { id: 'in-short', label: 'In short' },
    ...post.sections.map((s) => ({ id: s.id, label: s.heading })),
    { id: 'sources', label: 'Sources' },
  ];

  return (
    <div className="relative isolate hero-glow py-10 sm:py-14">
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        {/* Header + Hero Image */}
        <header className="max-w-4xl space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[var(--mut)]"
          >
            <Link href="/learn" className="hover:text-[var(--pri)]">
              Learn
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link
              href={`/health-hubs/${post.hubSlug}`}
              className="hover:text-[var(--pri)]"
            >
              {post.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[var(--ink)] font-medium line-clamp-1">
              {post.title}
            </span>
          </nav>

          <p className="kick">
            {post.category} · {post.readTime}
          </p>

          <h1 className="text-[clamp(34px,4.5vw,56px)] font-light tracking-[-0.025em] text-[var(--ink)] leading-[1.08]">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--mut)]">
            <span>
              By <strong className="font-medium text-[var(--ink)]">{post.author}</strong>
            </span>
            <span>·</span>
            <span>Updated {post.date}</span>
          </div>

          <div className="relative aspect-[16/8.5] rounded-[24px] overflow-hidden border border-[var(--line)] bg-[var(--surf)] mt-4">
            <Image
              src={post.image}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
            />
          </div>
        </header>

        {/* Main 2-Column Body + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Article Column */}
          <article className="lg:col-span-8 space-y-8">
            {/* Mobile Collapsible On This Page */}
            <details className="lg:hidden rounded-2xl bg-[var(--surf)] border border-[var(--line)] p-4">
              <summary className="cursor-pointer list-none flex items-center justify-between text-xs uppercase tracking-[0.2em] font-medium text-[var(--ink)]">
                <span>On this page</span>
                <ChevronDown className="w-4 h-4 text-[var(--pri)]" />
              </summary>
              <ul className="pt-3 space-y-2 border-t border-[var(--line)] mt-3">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-sm text-[var(--mut)] hover:text-[var(--pri)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </details>

            {/* In Short Box */}
            <section
              id="in-short"
              className="rounded-[24px] bg-[var(--careT)] border border-[var(--line)] p-6 sm:p-8 space-y-3"
            >
              <p className="kick m-0">In short</p>
              <ul className="space-y-2.5">
                {post.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--ink)] font-light"
                  >
                    <span className="w-2 h-2 rounded-full bg-[var(--pri)] mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Structured H2 Sections */}
            {post.sections.map((section, idx) => (
              <React.Fragment key={section.id}>
                <section id={section.id} className="space-y-4 scroll-mt-24">
                  <h2 className="text-2xl sm:text-3xl font-normal text-[var(--ink)]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="text-base sm:text-[17px] text-[var(--mut)] font-light leading-[1.75]"
                    >
                      {p}
                    </p>
                  ))}
                </section>

                {/* Inline Care Program Callout + Try This Recipe after Section 1 */}
                {idx === 0 && (
                  <div className="space-y-5 my-4">
                    {relatedProgram && (
                      <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <p className="kick text-[10px] m-0">
                            Care Program
                          </p>
                          <h3 className="text-xl font-medium text-[var(--ink)]">
                            Want personal guidance on {relatedProgram.title}?
                          </h3>
                        </div>
                        <Link
                          href={`/programs/${relatedProgram.slug}`}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[var(--pri)] text-[var(--on)] text-xs font-medium shrink-0 hover:bg-[var(--priH)] transition-colors"
                        >
                          <span>See program</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    )}

                    {tryRecipe && (
                      <Link
                        href={`/recipes/${tryRecipe.slug}`}
                        className="group rounded-[24px] bg-[var(--surf)] border border-[var(--gold)]/40 p-5 sm:p-6 flex items-center justify-between gap-4 hover:border-[var(--pri)] transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-[var(--sunk)] shrink-0">
                            <Image
                              src={tryRecipe.image}
                              alt={tryRecipe.title}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 text-[var(--goldK)]">
                              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                              <span className="text-[10px] uppercase tracking-[0.2em] font-medium">
                                Try this from the kitchen
                              </span>
                            </div>
                            <p className="text-xl font-medium text-[var(--ink)] group-hover:text-[var(--pri)] mt-0.5">
                              {tryRecipe.title}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          className="w-5 h-5 text-[var(--pri)] shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                )}
              </React.Fragment>
            ))}

            {/* About the Author */}
            <section className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[var(--goldM)]/45">
                <Image
                  src="/img/hero-lovneet.jpg"
                  alt="Lovneet Batra"
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div className="space-y-1 flex-1">
                <p className="kick text-[10px] m-0">About the author</p>
                <h3 className="text-xl font-medium text-[var(--ink)]">
                  Lovneet Batra, Clinical Nutritionist
                </h3>
                <p className="text-sm text-[var(--mut)] font-light">
                  15+ years guiding women and families across PCOS, thyroid,
                  gut health, and metabolic care using everyday Indian food.
                </p>
              </div>
              <Link
                href="/about"
                className="text-xs font-medium text-[var(--pri)] underline shrink-0"
              >
                Full bio
              </Link>
            </section>

            {/* Sources */}
            <section
              id="sources"
              className="rounded-2xl bg-[var(--sunk)] border border-[var(--line)] p-6 space-y-2 scroll-mt-24"
            >
              <p className="kick text-[10px] m-0">Clinical Sources</p>
              <ul className="space-y-1.5 text-xs text-[var(--mut)] font-light">
                {post.sources.map((src) => (
                  <li key={src}>&bull; {src}</li>
                ))}
              </ul>
            </section>

            {/* Helpfulness + Share */}
            <ArticleInteractionClient title={post.title} />
          </article>

          {/* Sticky Right Sidebar */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-6">
            <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 space-y-3">
              <p className="kick text-[10px] m-0">On this page</p>
              <ul className="space-y-2 pt-1">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-sm text-[var(--mut)] hover:text-[var(--pri)] transition-colors block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {relatedProgram && (
              <div className="rounded-[24px] bg-[var(--form)] border border-[var(--line)] p-6 space-y-4">
                <p className="kick text-[10px] text-[var(--goldK)] m-0">
                  Care Program
                </p>
                <h3 className="text-2xl font-light text-[var(--ink)]">
                  {relatedProgram.title}
                </h3>
                <p className="text-sm text-[var(--mut)] font-light">
                  {relatedProgram.shortDesc}
                </p>
                <Link
                  href={`/enquire?program=${encodeURIComponent(relatedProgram.slug)}`}
                  className="w-full py-3 px-5 rounded-full bg-[var(--pri)] text-[var(--on)] text-xs font-medium hover:bg-[var(--priH)] transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <span>Request a consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </aside>
        </div>

        {/* Bottom Dark CTA Band */}
        <section className="rounded-[28px] bg-[var(--form)] border border-[var(--line)] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="kick text-[var(--goldK)] m-0">1:1 Support</p>
            <h2 className="text-3xl font-light text-[var(--ink)]">
              Ready for nutrition shaped to <strong className="font-semibold">your own lab reports?</strong>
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

        {/* Keep Reading (3 cards) */}
        <section className="space-y-6">
          <h2 className="text-3xl font-light text-[var(--ink)]">
            Keep <strong className="font-semibold">reading</strong>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {keepReading.map((item) => (
              <Link
                key={item.id}
                href={`/learn/${item.slug}`}
                className="group rounded-[24px] bg-[var(--surf)] border border-[var(--line)] hover:border-[var(--pri)] p-6 transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--goldM)]">
                    {item.category} · {item.readTime}
                  </span>
                  <h3 className="text-xl font-medium text-[var(--ink)] group-hover:text-[var(--pri)] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--pri)]">
                  <span>Read guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
