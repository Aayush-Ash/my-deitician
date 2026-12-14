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
    <div className="relative isolate hero-glow py-14 sm:py-18">
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="kick">Health Hubs</p>
          <h1 className="text-[clamp(36px,4.5vw,58px)] font-light tracking-[-0.025em] text-[var(--ink)] leading-[1.06]">
            Conditions, <strong className="font-semibold">explained clearly.</strong>
          </h1>
          <p className="text-[17px] text-[var(--mut)] font-light leading-relaxed">
            Six clinical reading libraries written to replace confusion with calm,
            usable science—each paired with Indian kitchen recipes and FAQs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {HEALTH_HUBS.map((hub) => (
            <Link
              key={hub.slug}
              href={`/health-hubs/${hub.slug}`}
              className="group rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-7 hover:border-[var(--pri)] transition-all hover:-translate-y-1 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <p className="kick text-[11px] m-0">{hub.eyebrow}</p>
                <h2 className="text-2xl sm:text-3xl font-normal text-[var(--ink)] group-hover:text-[var(--pri)] transition-colors">
                  {hub.title}
                </h2>
                <p className="text-sm text-[var(--mut)] font-light leading-relaxed">
                  {hub.heroDescription}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {hub.topics.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-full bg-[var(--sunk)] border border-[var(--line)] text-[var(--ink)] text-[11px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--pri)] pt-3 border-t border-[var(--line)]">
                <span>Explore hub</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
