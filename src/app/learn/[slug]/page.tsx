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
    <div className="bg-[#FAF8F3] py-10 sm:py-14">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        {/* Header + Hero Image */}
        <header className="max-w-4xl space-y-5">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#4B5E7B]"
          >
            <Link href="/learn" className="hover:text-[#197A6B]">
              Learn
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <Link
              href={`/health-hubs/${post.hubSlug}`}
              className="hover:text-[#197A6B]"
            >
              {post.category}
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#1C3358] font-medium line-clamp-1">
              {post.title}
            </span>
          </nav>

          <p className="eyebrow-tracked">
            {post.category} · {post.readTime}
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1C3358] leading-[1.08]">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-sm text-[#4B5E7B]">
            <span>
              By <strong className="font-medium text-[#1C3358]">{post.author}</strong>
            </span>
            <span>·</span>
            <span>Updated {post.date}</span>
          </div>

          <div className="relative aspect-[16/8.5] rounded-[22px] overflow-hidden border border-[#1C3358]/10 bg-[#E8EEF2] mt-4">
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
            <details className="lg:hidden rounded-2xl bg-white border border-[#1C3358]/10 p-4">
              <summary className="cursor-pointer list-none flex items-center justify-between text-xs uppercase tracking-[0.2em] font-medium text-[#1C3358]">
                <span>On this page</span>
                <ChevronDown className="w-4 h-4 text-[#197A6B]" />
              </summary>
              <ul className="pt-3 space-y-2 border-t border-[#1C3358]/10 mt-3">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-sm text-[#4B5E7B] hover:text-[#197A6B]"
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
              className="rounded-[22px] bg-[#DCEBE4]/65 border border-[#BFD6CC] p-6 sm:p-8 space-y-3"
            >
              <p className="eyebrow-tracked text-[#0F3D35]">In short</p>
              <ul className="space-y-2.5">
                {post.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-[#1C3358] font-light"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#197A6B] mt-2 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Structured H2 Sections */}
            {post.sections.map((section, idx) => (
              <React.Fragment key={section.id}>
                <section id={section.id} className="space-y-4 scroll-mt-24">
                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C3358]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p, i) => (
                    <p
                      key={i}
                      className="text-base sm:text-[17px] text-[#4B5E7B] font-light leading-[1.75]"
                    >
                      {p}
                    </p>
                  ))}
                </section>

                {/* Inline Care Program Callout + Try This Recipe after Section 1 */}
                {idx === 0 && (
                  <div className="space-y-5 my-4">
                    {relatedProgram && (
                      <div className="rounded-[22px] bg-[#E8EEF2] border border-[#1C3358]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <p className="eyebrow-tracked text-[10px]">
                            Care Program
                          </p>
                          <h3 className="font-serif text-xl text-[#1C3358]">
                            Want personal guidance on {relatedProgram.title}?
                          </h3>
                        </div>
                        <Link
                          href={`/programs/${relatedProgram.slug}`}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#197A6B] text-white text-xs font-medium shrink-0"
                        >
                          <span>See program</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    )}

                    {tryRecipe && (
                      <Link
                        href={`/recipes/${tryRecipe.slug}`}
                        className="group rounded-[22px] bg-[#EFE6C8]/75 border border-[#C6A24A]/35 p-5 sm:p-6 flex items-center justify-between gap-4 hover:border-[#197A6B] transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-white shrink-0">
                            <Image
                              src={tryRecipe.image}
                              alt={tryRecipe.title}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 text-[#6D5A28]">
                              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                              <span className="text-[10px] uppercase tracking-[0.2em] font-medium">
                                Try this from the kitchen
                              </span>
                            </div>
                            <p className="font-serif text-xl text-[#1C3358] group-hover:text-[#197A6B] mt-0.5">
                              {tryRecipe.title}
                            </p>
                          </div>
                        </div>
                        <ArrowRight
                          className="w-5 h-5 text-[#197A6B] shrink-0"
                          aria-hidden="true"
                        />
                      </Link>
                    )}
                  </div>
                )}
              </React.Fragment>
            ))}

            {/* About the Author */}
            <section className="rounded-[22px] bg-white border border-[#1C3358]/10 p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-[#C6A24A]/40">
                <Image
                  src="/images/cropped/hero-lovneet.png"
                  alt="Lovneet Batra"
                  fill
                  sizes="80px"
                  className="object-cover object-top"
                />
              </div>
              <div className="space-y-1 flex-1">
                <p className="eyebrow-tracked text-[10px]">About the author</p>
                <h3 className="font-serif text-xl text-[#1C3358]">
                  Lovneet Batra, Clinical Nutritionist
                </h3>
                <p className="text-sm text-[#4B5E7B] font-light">
                  14+ years guiding women and families across PCOS, thyroid,
                  gut health, and metabolic care using everyday Indian food.
                </p>
              </div>
              <Link
                href="/about"
                className="text-xs font-medium text-[#197A6B] underline shrink-0"
              >
                Full bio
              </Link>
            </section>

            {/* Sources */}
            <section
              id="sources"
              className="rounded-2xl bg-[#E8EEF2]/50 border border-[#1C3358]/10 p-6 space-y-2 scroll-mt-24"
            >
              <p className="eyebrow-tracked text-[10px]">Clinical Sources</p>
              <ul className="space-y-1.5 text-xs text-[#4B5E7B] font-light">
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
            <div className="rounded-[22px] bg-white border border-[#1C3358]/10 p-6 space-y-3 shadow-card">
              <p className="eyebrow-tracked text-[10px]">On this page</p>
              <ul className="space-y-2 pt-1">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-sm text-[#4B5E7B] hover:text-[#197A6B] transition-colors block py-0.5"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {relatedProgram && (
              <div className="dark-band rounded-[22px] p-6 space-y-4 shadow-lift">
                <p className="eyebrow-tracked text-[10px] text-[#C6A24A]">
                  Care Program
                </p>
                <h3 className="font-serif text-2xl font-light text-white">
                  {relatedProgram.title}
                </h3>
                <p className="text-sm text-[#FAF8F3]/80 font-light">
                  {relatedProgram.shortDesc}
                </p>
                <Link
                  href={`/enquire?program=${encodeURIComponent(relatedProgram.slug)}`}
                  className="w-full py-3 px-5 rounded-full bg-[#197A6B] text-white text-xs font-medium hover:bg-[#136054] transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <span>Request a consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </aside>
        </div>

        {/* Bottom Dark CTA Band */}
        <section className="dark-band rounded-[22px] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <p className="eyebrow-tracked text-[#C6A24A]">1:1 Support</p>
            <h2 className="font-serif text-3xl font-light text-white">
              Ready for nutrition shaped to your own lab reports?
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

        {/* Keep Reading (3 cards) */}
        <section className="space-y-6">
          <h2 className="font-serif text-3xl font-light text-[#1C3358]">
            Keep reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {keepReading.map((item) => (
              <Link
                key={item.id}
                href={`/learn/${item.slug}`}
                className="group rounded-[22px] bg-white border border-[#1C3358]/10 p-6 shadow-card hover:shadow-soft transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D5A28]">
                    {item.category} · {item.readTime}
                  </span>
                  <h3 className="font-serif text-xl text-[#1C3358] group-hover:text-[#197A6B]">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#197A6B]">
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
