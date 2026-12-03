import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Utensils, Calendar, Sparkles } from 'lucide-react';
import { PROGRAMS, getProgramBySlug } from '@/data/programs';

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const program = getProgramBySlug(params.slug);
  if (!program) {
    return { title: 'Program Not Found' };
  }

  return {
    title: `${program.title} (${program.shortLabel})`,
    description: program.longDesc,
    alternates: {
      canonical: `/programs/${program.slug}`,
    },
    openGraph: {
      title: `${program.title} | Nutrition by Lovneet`,
      description: program.shortDesc,
      url: `/programs/${program.slug}`,
      images: [{ url: program.image }],
    },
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

  return (
    <div className="bg-[#FBF9F4]">
      {/* Breadcrumb & Hero */}
      <section className="py-12 lg:py-16 border-b border-[#E7E2D5]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Link
            href="/programs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#616B47] hover:text-[#233F16]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Care Programs</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#4B5535] text-white text-[10px] font-semibold uppercase tracking-[0.14em]">
                  {program.categoryPill}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#EFECE2] text-[#2C3026] text-[11px] font-medium">
                  {program.duration} &bull; {program.consultations}
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
                {program.title}
              </h1>

              <p className="text-sm sm:text-base text-[#5E6459] leading-relaxed">
                {program.longDesc}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href={`/enquire?program=${program.slug}`}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1F441E] text-white text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#163115] shadow-sm transition-all"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#A4BD8F]" aria-hidden="true" />
                  <span>Enquire About This Program</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>

                <Link
                  href="/care-finder"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#D2CCBC] text-[#2C3026] text-xs font-semibold hover:bg-[#F2EFE6] transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#616B47]" aria-hidden="true" />
                  <span>Try Care Finder</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#E7E2D5] shadow-soft bg-[#EFECE2] aspect-[4/3]">
                <img
                  src={program.image}
                  alt={program.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum, Sample Menu & Ideal For */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-8">
            {/* Highlights */}
            <div className="bg-white rounded-3xl border border-[#EAE4D7] p-7 space-y-4">
              <h2 className="font-serif text-2xl text-[#2C3026]">
                What&apos;s Included in Your Protocol
              </h2>
              <ul className="space-y-3 text-sm text-[#5E6459]">
                {program.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#E4EBDD] text-[#233F16] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sample Day Menu */}
            <div className="bg-[#F2EFE6] rounded-3xl border border-[#E5E0D3] p-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl text-[#2C3026] flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-[#616B47]" aria-hidden="true" />
                  <span>Sample Daily Nourishment</span>
                </h2>
                <span className="text-[11px] text-[#666B5F]">Tailored to your kitchen</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {program.sampleMenu.map((item, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 border border-[#EAE4D7]">
                    <span className="text-[10px] uppercase tracking-[0.16em] font-bold text-[#616B47] block">
                      {item.meal}
                    </span>
                    <p className="text-xs text-[#2C3026] mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Program FAQs */}
            <div className="space-y-3">
              <h2 className="font-serif text-2xl text-[#2C3026]">Program Questions</h2>
              {program.faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl border border-[#EAE4D7] p-5 space-y-1.5">
                  <h3 className="font-serif text-lg text-[#2C3026]">{faq.q}</h3>
                  <p className="text-xs text-[#5E6459] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Conversion Card */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#233F16] text-[#F2EFE6] rounded-3xl p-7 space-y-6 sticky top-28 shadow-lift">
              <div className="space-y-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A4BD8F] font-semibold">
                  Program Investment
                </p>
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-4xl text-white">
                    &#8377;{program.pricing.inr.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs text-[#C5D2B7]">
                    / ${program.pricing.usd} USD ({program.duration})
                  </span>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#375528] pt-5">
                <p className="text-xs font-semibold text-[#FAF7F0]">Ideal For:</p>
                <ul className="space-y-2 text-xs text-[#D5DEC9]">
                  {program.idealFor.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#A4BD8F]">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={`/enquire?program=${program.slug}`}
                className="w-full py-3.5 px-6 rounded-full bg-[#F2EFE6] text-[#233F16] text-xs font-semibold hover:bg-white transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Enquire for {program.shortLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
