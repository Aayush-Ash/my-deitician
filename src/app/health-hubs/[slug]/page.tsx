import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { HEALTH_HUBS, getHealthHubBySlug } from '@/data/healthHubs';
import { getProgramBySlug } from '@/data/programs';
import { BLOGS } from '@/data/recipes';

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
    alternates: {
      canonical: `/health-hubs/${hub.slug}`,
    },
    openGraph: {
      title: `${hub.seoTitle} | Nutrition by Lovneet`,
      description: hub.seoDescription,
      url: `/health-hubs/${hub.slug}`,
    },
  };
}

export default function HealthHubDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const hub = getHealthHubBySlug(params.slug);
  if (!hub) notFound();

  const relatedProgram = getProgramBySlug(hub.relatedProgramSlug);

  return (
    <div className="bg-[#FBF9F4]">
      <section className="py-12 lg:py-16 border-b border-[#E7E2D5]">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Link
            href="/health-hubs"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#616B47] hover:text-[#233F16]"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Health Hubs</span>
          </Link>

          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            {hub.eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
            {hub.title}
          </h1>
          <p className="text-sm sm:text-base text-[#5E6459] leading-relaxed">
            {hub.heroDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/enquire?hub=${hub.slug}${relatedProgram ? `&program=${relatedProgram.slug}` : ''}`}
              className="px-7 py-3.5 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-all inline-flex items-center gap-2"
            >
              <span>Enquire for {hub.title}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/care-finder"
              className="px-6 py-3.5 rounded-full border border-[#D2CCBC] text-[#2C3026] text-xs font-semibold hover:bg-[#F2EFE6] transition-all inline-flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#616B47]" aria-hidden="true" />
              <span>Take 3-Tap Care Finder</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Common Signs */}
          <div className="bg-white rounded-3xl border border-[#EAE4D7] p-7 space-y-4">
            <h2 className="font-serif text-2xl text-[#2C3026]">
              Common Signals We Address
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#5E6459]">
              {hub.symptoms.map((sym, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#616B47] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{sym}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clinical Pillars */}
          <div className="space-y-4">
            <h2 className="font-serif text-3xl text-[#2C3026]">
              Nutritional Pillars for Healing
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {hub.nutritionPillars.map((pillar, i) => (
                <div key={i} className="bg-[#F2EFE6] rounded-2xl border border-[#E5E0D3] p-6 space-y-2">
                  <h3 className="font-serif text-xl text-[#2C3026]">{pillar.title}</h3>
                  <p className="text-xs text-[#5E6459] leading-relaxed">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Kitchen Staples */}
          <div className="bg-white rounded-3xl border border-[#EAE4D7] p-7 space-y-4">
            <h2 className="font-serif text-2xl text-[#2C3026]">
              Everyday Foods &amp; Pantry Allies
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {hub.recommendedFoods.map((food) => (
                <span
                  key={food}
                  className="px-4 py-2 rounded-full bg-[#F2EFE6] border border-[#DFD9C9] text-xs font-medium text-[#233F16]"
                >
                  {food}
                </span>
              ))}
            </div>
          </div>

          {/* Articles Preview */}
          {hub.slug === 'articles' && (
            <div className="space-y-4">
              <h2 className="font-serif text-3xl text-[#2C3026]">Featured Clinical Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {BLOGS.map((blog) => (
                  <Link
                    key={blog.slug}
                    href={`/learn/${blog.slug}`}
                    className="bg-white rounded-2xl border border-[#EAE4D7] p-5 hover:shadow-soft transition-shadow space-y-2"
                  >
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#616B47] font-semibold">
                      {blog.category} &bull; {blog.readTime}
                    </span>
                    <h3 className="font-serif text-xl text-[#2C3026]">{blog.title}</h3>
                    <p className="text-xs text-[#5E6459]">{blog.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Related Program Conversion Box */}
          {relatedProgram && (
            <div className="bg-[#233F16] text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A4BD8F] font-semibold">
                  Matched Care Program
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl">{relatedProgram.title}</h3>
                <p className="text-xs text-[#D5DEC9] max-w-md">{relatedProgram.shortDesc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href={`/programs/${relatedProgram.slug}`}
                  className="px-5 py-3 rounded-full border border-[#5C734B] text-[#DCE5D2] text-xs font-semibold hover:bg-[#314B22] transition-colors"
                >
                  View Program
                </Link>
                <Link
                  href={`/enquire?program=${relatedProgram.slug}&hub=${hub.slug}`}
                  className="px-6 py-3 rounded-full bg-[#F2EFE6] text-[#233F16] text-xs font-semibold hover:bg-white transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
