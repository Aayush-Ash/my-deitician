import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { HEALTH_HUBS } from '@/data/healthHubs';

export const metadata: Metadata = {
  title: 'Health Hubs — Clinical Guides & FAQs',
  description:
    'Explore clinical nutrition hubs for PCOS & hormones, Thyroid care, Gut health, Weight & metabolic balance, Motherhood, and Skin & hair.',
  alternates: { canonical: '/health-hubs' },
};

export default function HealthHubsIndexPage() {
  return (
    <div className="bg-[#FAF8F3] py-14 sm:py-18">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-3">
            <span className="eyebrow-hairline" />
            <p className="eyebrow-tracked">Health Hubs</p>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-light text-[#1C3358] leading-tight">
            Conditions, explained clearly.
          </h1>
          <p className="text-base sm:text-lg text-[#4B5E7B] font-light leading-relaxed">
            Six clinical reading libraries written to replace confusion with calm,
            usable science—each paired with Indian kitchen recipes and FAQs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HEALTH_HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/health-hubs/${hub.slug}`}
              className="group rounded-[22px] bg-white border border-[#1C3358]/10 p-7 shadow-card hover:shadow-soft hover:border-[#197A6B]/40 transition-all flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <p className="eyebrow-tracked text-[10px]">{hub.eyebrow}</p>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C3358] group-hover:text-[#197A6B] transition-colors">
                  {hub.title}
                </h2>
                <p className="text-sm text-[#4B5E7B] font-light leading-relaxed">
                  {hub.heroDescription}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {hub.topics.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-[#E8EEF2] text-[#1C3358] text-[11px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#197A6B] pt-3 border-t border-[#1C3358]/10">
                <span>Explore hub</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
