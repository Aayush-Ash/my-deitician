import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import { PROGRAMS, LIFE_STAGE_PROGRAMS, getProgramBySlug } from '@/data/programs';
import { BLOGS } from '@/data/recipes';

export function generateStaticParams() {
  const slugs = new Set([
    ...LIFE_STAGE_PROGRAMS.map((p) => p.slug),
    ...PROGRAMS.map((p) => p.slug),
  ]);
  return Array.from(slugs).map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const program = getProgramBySlug(params.slug);
  if (!program) return { title: 'Program Not Found' };

  return {
    title: program.title,
    description: program.heroSummary,
    alternates: { canonical: `/programs/${program.slug}` },
  };
}

export default function ProgramDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const program = getProgramBySlug(params.slug);
  if (!program) {
    notFound();
  }

  const relatedArticles = program.relatedArticleSlugs
    .map((slug) => BLOGS.find((b) => b.slug === slug))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const whatsappUrl = `https://wa.me/919811000000?text=${encodeURIComponent(
    `Hello Nutrition by Lovneet, I would like to enquire about ${program.title}.`
  )}`;

  return (
    <div className="relative isolate hero-glow pb-24">
      {/* Breadcrumb + Hero */}
      <section className="relative z-10 py-10 sm:py-16 border-b border-[var(--line)]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[var(--mut)]"
          >
            <Link href="/programs" className="hover:text-[var(--pri)]">
              Programs
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[var(--ink)] font-medium">{program.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="kick m-0">{program.categoryPill}</p>
              <h1 className="text-[clamp(34px,4.5vw,56px)] font-light tracking-[-0.025em] text-[var(--ink)] leading-[1.08]">
                {program.title}
              </h1>
              <p className="text-lg text-[var(--mut)] font-light leading-relaxed max-w-2xl">
                {program.longDesc}
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href={`/enquire?program=${encodeURIComponent(program.slug)}`}
                  className="inline-flex items-center gap-2 min-h-[52px] px-7 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-sm font-medium transition-colors"
                >
                  <span>Enquire about this program</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[52px] px-6 rounded-full border border-[var(--line)] bg-[var(--surf)] text-[var(--ink)] text-sm font-medium hover:border-[var(--pri)] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--pri)]" aria-hidden="true" />
                  <span>WhatsApp the care team</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-[28px] overflow-hidden border border-[var(--line)] bg-[var(--surf)]">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For You If + What Care Includes */}
      <section className="relative z-10 py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-7 sm:p-9 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-normal text-[var(--ink)]">
              This program is for you if...
            </h2>
            <ul className="space-y-3.5">
              {program.forYouIf.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-base text-[var(--mut)] font-light leading-relaxed"
                >
                  <span className="w-2 h-2 rounded-full bg-[var(--goldM)] mt-2 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[24px] bg-[var(--careT)] border border-[var(--pri)]/35 p-7 sm:p-9 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-normal text-[var(--ink)]">
              What your care includes
            </h2>
            <ul className="space-y-3.5">
              {program.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-[var(--ink)] font-light leading-relaxed"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[var(--pri)] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Where we focus (3 cards) */}
      <section className="relative z-10 pb-14 sm:pb-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-6">
          <div className="space-y-2">
            <p className="kick m-0">Clinical Scope</p>
            <h2 className="text-3xl sm:text-4xl font-light text-[var(--ink)]">
              Where <strong className="font-semibold">we focus</strong>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {program.focusAreas.map((focus) => (
              <div
                key={focus.title}
                className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 space-y-2.5"
              >
                <h3 className="text-xl font-medium text-[var(--ink)]">
                  {focus.title}
                </h3>
                <p className="text-sm text-[var(--mut)] font-light leading-relaxed">
                  {focus.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works (Dark Band) */}
      <section className="relative z-10 bg-[var(--band)] border-y border-[var(--line)] py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="space-y-2">
            <p className="kick text-[var(--goldK)] m-0">Simple Intake</p>
            <h2 className="text-3xl sm:text-4xl font-light text-[var(--ink)]">
              How <strong className="font-semibold">it works</strong>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {program.howItWorks.map((step) => (
              <div key={step.step} className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 space-y-2.5">
                <span className="say text-xl text-[var(--goldM)] block">
                  {step.step} · {step.title}
                </span>
                <p className="text-sm text-[var(--mut)] font-light leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About fees + Read before first session + FAQ + Medical disclaimer */}
      <section className="relative z-10 py-14 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
          {/* About fees */}
          <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--gold)]/45 p-7 sm:p-9 space-y-2.5">
            <p className="kick text-[var(--goldK)] m-0">Transparency</p>
            <h2 className="text-2xl sm:text-3xl font-normal text-[var(--ink)]">
              About fees
            </h2>
            <p className="text-base text-[var(--mut)] font-light max-w-3xl leading-relaxed">
              {program.aboutFeesNote}
            </p>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <p className="kick m-0">Helpful Reading</p>
                <h2 className="text-3xl font-light text-[var(--ink)]">
                  Read before your first session
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.id}
                    href={`/learn/${art.slug}`}
                    className="group rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 hover:border-[var(--pri)] transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--goldM)]">
                        {art.category} · {art.readTime}
                      </span>
                      <h3 className="text-xl font-medium text-[var(--ink)] group-hover:text-[var(--pri)] transition-colors">
                        {art.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--pri)]">
                      <span>Read article</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Program Questions */}
          <div className="max-w-3xl space-y-5">
            <h2 className="text-3xl font-light text-[var(--ink)]">
              Questions about this program
            </h2>
            <div className="space-y-3">
              {program.faqs.map((faq) => (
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
          </div>

          <p className="text-xs text-[var(--mut)] font-light border-t border-[var(--line)] pt-6">
            Medical disclaimer: Clinical nutrition consultations support metabolic,
            hormonal, digestive, and lifestyle resilience alongside—not as an
            emergency replacement for—your physician or hospital care.
          </p>
        </div>
      </section>

      {/* Bottom Sticky Program Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] backdrop-blur-md border-t border-[var(--line)] px-4 py-3">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-3">
          <div className="hidden sm:block">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--goldK)]">
              {program.categoryPill}
            </p>
            <p className="text-lg font-medium text-[var(--ink)] leading-tight">
              {program.title}
            </p>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 rounded-full border border-[var(--pri)] text-[var(--pri)] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 hover:bg-[var(--pri)] hover:text-[var(--on)] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <Link
              href={`/enquire?program=${encodeURIComponent(program.slug)}`}
              className="flex-1 sm:flex-initial text-center py-2.5 px-6 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-xs sm:text-sm font-medium transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <span>Enquire about this program</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
