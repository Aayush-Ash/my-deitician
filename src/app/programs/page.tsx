import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Leaf, Sparkles, Check } from 'lucide-react';
import { PROGRAMS } from '@/data/programs';

export const metadata: Metadata = {
  title: 'Care Programs — Weight, Hormonal, Maternal, Gut, Skin & Child Nutrition',
  description:
    'Explore all 6 personalized clinical nutrition programs by Lovneet Batra: Weight & Metabolic, Hormonal, Mothers, Gut & Holistic, Skin & Hair, and Children.',
  alternates: {
    canonical: '/programs',
  },
  openGraph: {
    title: 'Care Programs | Nutrition by Lovneet',
    description:
      'Six science-backed, personalized care programs designed around your real life.',
    url: '/programs',
  },
};

export default function ProgramsListingPage() {
  return (
    <div className="bg-[#FBF9F4]">
      {/* Page Hero */}
      <section className="py-14 lg:py-20 border-b border-[#E7E2D5]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            Care Programs &bull; 6 Specialized Tracks
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-[#2C3026] leading-[1.06] font-normal">
            Care designed around <br />
            your <span className="italic text-[#616B47]">real life.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#5E6459] max-w-xl mx-auto leading-relaxed">
            Every program pairs clinical nutrition science with your cultural kitchen, daily schedule, and long-term habits.
          </p>

          {/* 6 Quick Program Chips matching diagram */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {PROGRAMS.map((p) => (
              <Link
                key={p.slug}
                href={`/programs/${p.slug}`}
                className="px-4 py-2 rounded-full bg-[#F2EFE6] border border-[#DFD9C9] text-xs font-medium text-[#2C3026] hover:bg-[#233F16] hover:text-white transition-colors"
              >
                {p.shortLabel}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Program Cards Grid */}
      <section className="py-14 lg:py-20">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PROGRAMS.map((program) => (
              <article
                key={program.slug}
                className="group bg-[#F2EFE6] rounded-[24px] overflow-hidden flex flex-col justify-between border border-[#EAE4D6] hover:shadow-lift hover:-translate-y-1 transition-all duration-300"
              >
                <div className="p-7 pb-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#4B5535] text-white text-[9px] font-semibold uppercase tracking-[0.14em]">
                      {program.categoryPill}
                    </span>
                    <span className="text-[11px] font-medium text-[#666B5F]">
                      {program.duration}
                    </span>
                  </div>

                  <div className="pt-1">
                    <span className="block font-serif text-sm text-[#848879] font-medium">
                      {program.number}
                    </span>
                    <h2 className="font-serif text-2xl text-[#2C3026] leading-snug mt-0.5">
                      <Link href={`/programs/${program.slug}`} className="hover:text-[#233F16]">
                        {program.title}
                      </Link>
                    </h2>
                  </div>

                  <p className="text-xs text-[#666B5F] leading-relaxed min-h-[44px]">
                    {program.shortDesc}
                  </p>

                  <ul className="space-y-1.5 pt-1 text-[11px] text-[#4E5449]">
                    {program.highlights.slice(0, 2).map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#616B47] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 flex items-center justify-between">
                    <Link
                      href={`/programs/${program.slug}`}
                      className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#2C3026] hover:text-[#616B47]"
                    >
                      <span>View Program</span>
                      <ArrowRight className="w-3 h-3" aria-hidden="true" />
                    </Link>

                    <Link
                      href={`/enquire?program=${program.slug}`}
                      className="text-[10px] font-semibold uppercase tracking-[0.12em] px-3.5 py-1.5 rounded-full bg-[#1F441E] text-white hover:bg-[#163115] transition-colors"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>

                <Link href={`/programs/${program.slug}`} className="block aspect-[16/10] overflow-hidden bg-[#E5E0D3]">
                  <img
                    src={program.image}
                    alt={`${program.title} — ${program.shortLabel} care program`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
              </article>
            ))}
          </div>

          {/* Care Finder Callout */}
          <div className="mt-12 bg-white rounded-2xl border border-[#EAE4D7] shadow-soft px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-[#F2EFE6] border border-[#E2DCCB] flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5 text-[#616B47]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-[#2C3026]">
                  Not sure which program fits best?
                </h3>
                <p className="text-xs text-[#666B5F]">
                  Complete our 3-tap Care Finder for a personalized recommendation and prefilled enquiry.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/care-finder"
                className="px-6 py-3 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-colors inline-flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#A4BD8F]" aria-hidden="true" />
                <span>Start Care Finder</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/enquire"
                className="px-6 py-3 rounded-full border border-[#D2CCBC] text-[#2C3026] text-xs font-semibold hover:bg-[#F2EFE6] transition-colors"
              >
                Enquire Directly
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
