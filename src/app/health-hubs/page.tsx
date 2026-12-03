import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen, Sprout } from 'lucide-react';
import { HEALTH_HUBS } from '@/data/healthHubs';

export const metadata: Metadata = {
  title: 'Health Hubs — PCOS, Thyroid, Gut Health, Weight & Motherhood Guides',
  description:
    'Explore clinical nutrition SEO pillar hubs for PCOS & hormones, thyroid health, gut healing, sustainable weight loss, motherhood, and articles.',
  alternates: {
    canonical: '/health-hubs',
  },
  openGraph: {
    title: 'Health Hubs | Nutrition by Lovneet',
    description:
      'Science-backed clinical nutrition guides organized by health concern.',
    url: '/health-hubs',
  },
};

export default function HealthHubsPage() {
  return (
    <div className="bg-[#FBF9F4]">
      <section className="py-14 lg:py-20 border-b border-[#E7E2D5]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            Health Hubs &bull; Clinical Knowledge Pillars
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
            Understand your body with <br />
            <span className="italic text-[#616B47]">science-backed clarity.</span>
          </h1>
          <p className="text-sm text-[#5E6459] max-w-xl mx-auto leading-relaxed">
            Deep-dive clinical hubs designed to explain root causes, everyday Indian whole foods, and practical steps for lasting relief.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HEALTH_HUBS.map((hub) => (
            <article
              key={hub.slug}
              className="bg-[#F2EFE6] rounded-3xl border border-[#E5E0D3] p-7 flex flex-col justify-between space-y-6 hover:shadow-lift hover:-translate-y-1 transition-all"
            >
              <div className="space-y-3">
                <div className="w-9 h-9 rounded-full bg-white border border-[#DFD9C9] flex items-center justify-center text-[#616B47]">
                  <Sprout className="w-4 h-4" aria-hidden="true" />
                </div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#7A8073] font-semibold">
                  {hub.eyebrow}
                </p>
                <h2 className="font-serif text-2xl text-[#2C3026]">
                  <Link href={`/health-hubs/${hub.slug}`} className="hover:text-[#233F16]">
                    {hub.title}
                  </Link>
                </h2>
                <p className="text-xs text-[#5E6459] leading-relaxed">
                  {hub.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E2DCCB] flex items-center justify-between">
                <Link
                  href={`/health-hubs/${hub.slug}`}
                  className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#233F16] inline-flex items-center gap-1.5 hover:underline"
                >
                  <span>Read Hub</span>
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
                <Link
                  href={`/enquire?hub=${hub.slug}`}
                  className="text-[11px] font-semibold text-[#616B47] hover:text-[#233F16]"
                >
                  Enquire &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="bg-[#233F16] text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#A4BD8F] font-semibold">
                Personalized Guidance
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl">
                Ready to apply this to your daily routine?
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/care-finder"
                className="px-6 py-3 rounded-full border border-[#5C734B] text-[#DCE5D2] text-xs font-semibold hover:bg-[#314B22] transition-colors"
              >
                Take Care Finder
              </Link>
              <Link
                href="/enquire"
                className="px-6 py-3 rounded-full bg-[#F2EFE6] text-[#233F16] text-xs font-semibold hover:bg-white transition-colors inline-flex items-center gap-1.5"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
