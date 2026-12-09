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
import { PROGRAMS, getProgramBySlug } from '@/data/programs';
import { BLOGS } from '@/data/recipes';

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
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
    <div className="bg-[#FAF8F3] pb-24">
      {/* Breadcrumb + Hero */}
      <section className="py-10 sm:py-16 border-b border-[#1C3358]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#4B5E7B]"
          >
            <Link href="/programs" className="hover:text-[#197A6B]">
              Care programs
            </Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[#1C3358] font-medium">{program.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="eyebrow-hairline" />
                <p className="eyebrow-tracked">{program.categoryPill}</p>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1C3358] leading-[1.08]">
                {program.title}
              </h1>
              <p className="text-lg text-[#4B5E7B] font-light leading-relaxed max-w-2xl">
                {program.longDesc}
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href={`/enquire?program=${encodeURIComponent(program.slug)}`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors shadow-sm"
                >
                  <span>Enquire about this program</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#1C3358]/20 bg-white text-[#1C3358] text-sm font-normal hover:border-[#197A6B] hover:text-[#197A6B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#197A6B]" aria-hidden="true" />
                  <span>WhatsApp the care team</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-[22px] overflow-hidden border border-[#1C3358]/10 shadow-lift bg-[#E8EEF2]">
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
      <section className="py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-[22px] bg-white border border-[#1C3358]/10 p-7 sm:p-9 space-y-5 shadow-card">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C3358]">
              This program is for you if...
            </h2>
            <ul className="space-y-3.5">
              {program.forYouIf.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#4B5E7B] font-light leading-relaxed"
                >
                  <span className="w-2 h-2 rounded-full bg-[#C6A24A] mt-2 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] bg-[#DCEBE4]/55 border border-[#BFD6CC] p-7 sm:p-9 space-y-5 shadow-card">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C3358]">
              What your care includes
            </h2>
            <ul className="space-y-3.5">
              {program.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm sm:text-base text-[#1C3358] font-light leading-relaxed"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#197A6B] shrink-0 mt-0.5"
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
      <section className="pb-14 sm:pb-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-6">
          <div className="space-y-2">
            <p className="eyebrow-tracked">Clinical Scope</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1C3358]">
              Where we focus
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {program.focusAreas.map((focus) => (
              <div
                key={focus.title}
                className="rounded-[22px] bg-white border border-[#1C3358]/10 p-6 space-y-2.5 shadow-card"
              >
                <h3 className="font-serif text-xl font-normal text-[#1C3358]">
                  {focus.title}
                </h3>
                <p className="text-sm text-[#4B5E7B] font-light leading-relaxed">
                  {focus.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works (Dark Band) */}
      <section className="dark-band py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="space-y-2">
            <p className="eyebrow-tracked text-[#C6A24A]">Simple Intake</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-white">
              How it works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {program.howItWorks.map((step) => (
              <div key={step.step} className="glass-dark rounded-[22px] p-6 space-y-2.5">
                <span className="font-serif text-xl italic text-[#C6A24A]">
                  {step.step} · {step.title}
                </span>
                <p className="text-sm text-[#FAF8F3]/80 font-light leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About fees + Read before first session + FAQ + Medical disclaimer */}
      <section className="py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
          {/* About fees */}
          <div className="rounded-[22px] bg-[#EFE6C8]/75 border border-[#C6A24A]/40 p-7 sm:p-9 space-y-2.5">
            <p className="eyebrow-tracked text-[#6D5A28]">Transparency</p>
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C3358]">
              About fees
            </h2>
            <p className="text-base text-[#1C3358]/85 font-light max-w-3xl leading-relaxed">
              {program.aboutFeesNote}
            </p>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="space-y-6">
              <div className="space-y-1.5">
                <p className="eyebrow-tracked">Helpful Reading</p>
                <h2 className="font-serif text-3xl font-light text-[#1C3358]">
                  Read before your first session
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedArticles.map((art) => (
                  <Link
                    key={art.id}
                    href={`/learn/${art.slug}`}
                    className="group rounded-[22px] bg-white border border-[#1C3358]/10 p-6 shadow-card hover:border-[#197A6B]/40 transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#6D5A28]">
                        {art.category} · {art.readTime}
                      </span>
                      <h3 className="font-serif text-xl font-normal text-[#1C3358] group-hover:text-[#197A6B]">
                        {art.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#197A6B]">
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
            <h2 className="font-serif text-3xl font-light text-[#1C3358]">
              Questions about this program
            </h2>
            <div className="space-y-3">
              {program.faqs.map((faq) => (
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
          </div>

          <p className="text-xs text-[#6A7B93] font-light border-t border-[#1C3358]/10 pt-6">
            Medical disclaimer: Clinical nutrition consultations support metabolic,
            hormonal, digestive, and lifestyle resilience alongside—not as an
            emergency replacement for—your physician or hospital care.
          </p>
        </div>
      </section>

      {/* Bottom Sticky Program Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#1C3358]/15 px-4 py-3 shadow-lift">
        <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-3">
          <div className="hidden sm:block">
            <p className="text-xs uppercase tracking-[0.18em] text-[#6D5A28]">
              {program.categoryPill}
            </p>
            <p className="font-serif text-lg text-[#1C3358] leading-tight">
              {program.title}
            </p>
          </div>
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 rounded-full border border-[#197A6B] text-[#197A6B] text-xs sm:text-sm font-medium inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <Link
              href={`/enquire?program=${encodeURIComponent(program.slug)}`}
              className="flex-1 sm:flex-initial text-center py-2.5 px-6 rounded-full bg-[#197A6B] text-white text-xs sm:text-sm font-medium hover:bg-[#136054] transition-colors inline-flex items-center justify-center gap-1.5"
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
