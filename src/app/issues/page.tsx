import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Activity,
  ArrowRight,
  Baby,
  Briefcase,
  CheckCircle2,
  Dumbbell,
  Flame,
  HeartHandshake,
  HeartPulse,
  Home,
  Scale,
  User,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Why Are You Here? — Health Issues & Care Formats',
  description:
    'Explore how clinical nutritionist Lovneet Batra helps with Weight Loss, Muscle Gain, Better Gut Health, Cardiovascular Health, and Hormonal Health across Individual, Mother & Child, Family, Corporate, and Wedding programs.',
  alternates: { canonical: '/issues' },
};

const CORE_PROBLEMS = [
  {
    id: 'weight-loss',
    icon: Scale,
    title: 'Weight Loss',
    tagline: 'Drop stubborn weight sustainably without crash diets or fear of rice and roti.',
    points: [
      'Stabilizes insulin signaling and breaks stubborn weight plateaus gently',
      'Keeps familiar Indian kitchen staples while eliminating 4 PM cravings',
      'Tracks inches, energy, sleep quality and blood markers beyond the scale',
    ],
    dailyHabit: 'Start lunch with sabzi or salad fibre before eating rice or chapati.',
    programHref: '/programs#weight-loss',
  },
  {
    id: 'muscle-gain',
    icon: Dumbbell,
    title: 'Muscle Gain',
    tagline: 'Healthy lean strength & sports recovery fueled by vegetarian or mixed Indian food.',
    points: [
      'Hits daily amino-acid targets cleanly without bloating or artificial shakes',
      'Smart peri-workout carb and protein timing shaped for strength or athletics',
      'Backed by experience fueling Commonwealth & Asian Games medalists',
    ],
    dailyHabit: 'Build every breakfast around 20g+ protein—paneer, eggs, besan or sprouted moong.',
    programHref: '/programs#sports',
  },
  {
    id: 'gut-health',
    icon: Flame,
    title: 'Better Gut Health',
    tagline: 'Calm persistent bloating, acidity, IBS and sluggish bowels for good.',
    points: [
      'Identifies food and lifestyle triggers calmly without endless exclusion lists',
      'Rebuilds microbiome resilience using traditional ferments, chaas & soothing spices',
      'Improves nutrient absorption so skin, energy and mood lift together',
    ],
    dailyHabit: 'Finish dinner 2–3 hours prior to sleep and sip warm cumin-fennel water after meals.',
    programHref: '/programs#gut-health',
  },
  {
    id: 'cardiovascular',
    icon: HeartPulse,
    title: 'Cardiovascular Health',
    tagline: 'Lower high cholesterol, triglycerides & blood pressure alongside cardiologist care.',
    points: [
      'Adjusts cooking oils, soluble fibre and sodium while keeping home flavour intact',
      'Supports recovery after cardiac events, stents or hypertension diagnoses',
      'Coordinated carefully around prescribed statins and blood pressure medicines',
    ],
    dailyHabit: 'Include soaked oats, amla, flaxseed or whole legumes daily for lipid clearance.',
    programHref: '/programs#heart-health',
  },
  {
    id: 'hormonal',
    icon: Activity,
    title: 'Hormonal Health',
    tagline: 'Balanced cycles, PCOS relief, thyroid energy, skin clarity and perimenopause care.',
    points: [
      'Calms post-meal insulin peaks that worsen PCOS symptoms and jawline breakouts',
      'Supports T4-to-T3 thyroid conversion via ferritin, zinc, selenium and meal timing',
      'Gentle food rhythms aligned cleanly across each phase of your menstrual cycle',
    ],
    dailyHabit: 'Avoid empty-stomach caffeine; open mornings with soaked nuts or methi seed water.',
    programHref: '/programs#womens-health',
  },
];

const CARE_TRACKS = [
  {
    icon: User,
    num: '01',
    title: 'Individual',
    desc: 'One-to-one clinical plans built purely around your blood reports, appetite rhythm, work travel and solo kitchen.',
    topic: 'Individual',
  },
  {
    icon: Baby,
    num: '02',
    title: 'Mother & Child',
    desc: 'Supporting preconception fertility, all three trimesters, gestational glucose care, postpartum healing, lactation and kids nutrition.',
    topic: 'Mother & Child',
  },
  {
    icon: Home,
    num: '03',
    title: 'Family',
    desc: 'One unified Indian dining table designed smartly to nourish growing kids, busy parents and elders simultaneously.',
    topic: 'Family',
  },
  {
    icon: Briefcase,
    num: '04',
    title: 'Corporate',
    desc: 'Executive metabolic clinics, burnout prevention, desk eating frameworks and workplace talks for healthier high-performing teams.',
    topic: 'Corporate',
  },
  {
    icon: HeartHandshake,
    num: '05',
    title: 'Get Fit for Wedding',
    desc: 'Calm pre-wedding glow, de-bloating, stamina and sustainable body composition for brides, grooms and families—zero crash dieting.',
    topic: 'Get Fit for Wedding',
  },
];

export default function IssuesPage() {
  return (
    <div className="relative isolate hero-glow py-12 sm:py-16">
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
        {/* Header */}
        <header className="max-w-3xl space-y-4">
          <p className="kick">Why are you here?</p>
          <h1 className="text-[clamp(38px,5vw,64px)] font-light tracking-[-0.025em] leading-[1.04] text-[var(--ink)]">
            The power of food —{' '}
            <strong className="font-semibold">I help people with it.</strong>
          </h1>
          <p className="text-[19px] font-light text-[var(--mut)] leading-relaxed">
            Every body tells a clearer story once we look at food, stress, and
            reports together. Explore the five core health areas and five care
            formats Lovneet leads personally.
          </p>
        </header>

        {/* 5 Core Health Problems */}
        <section aria-labelledby="problems-h" className="space-y-6">
          <h2
            id="problems-h"
            className="text-[clamp(26px,3vw,36px)] font-normal tracking-[-0.02em] text-[var(--ink)]"
          >
            Five core health problems we solve with real food
          </h2>

          <div className="grid grid-cols-1 gap-5">
            {CORE_PROBLEMS.map((prob) => {
              const Icon = prob.icon;
              return (
                <article
                  key={prob.id}
                  id={prob.id}
                  className="rounded-[26px] bg-[var(--surf)] border border-[var(--line)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-6 lg:gap-10 items-center"
                >
                  <div className="space-y-3">
                    <span className="w-12 h-12 rounded-2xl bg-[var(--careT)] border border-[var(--line)] text-[var(--pri)] flex items-center justify-center">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <h3 className="text-[26px] font-medium text-[var(--ink)]">
                      {prob.title}
                    </h3>
                    <p className="text-[16px] text-[var(--mut)] leading-relaxed m-0">
                      {prob.tagline}
                    </p>
                    <p className="rounded-2xl bg-[var(--sunk)] border border-[var(--gold)]/35 text-[var(--ink)] px-4 py-3 text-[14px] m-0">
                      <strong className="block text-[11px] uppercase tracking-wider text-[var(--goldK)] mb-0.5">
                        Simple daily habit
                      </strong>
                      {prob.dailyHabit}
                    </p>
                  </div>

                  <div className="space-y-5">
                    <ul className="space-y-3 list-none p-0 m-0">
                      {prob.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-3 text-[16px] text-[var(--ink)]"
                        >
                          <CheckCircle2
                            className="w-5 h-5 text-[var(--pri)] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-3 pt-1">
                      <Link
                        href={`/?topic=${encodeURIComponent(prob.title)}#enquire`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-[15px] font-medium transition-colors"
                      >
                        <span>Talk to Lovneet about {prob.title}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                      <Link
                        href={prob.programHref}
                        className="inline-flex items-center px-4 py-3 text-[15px] font-medium text-[var(--pri)] underline underline-offset-4"
                      >
                        View program details
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 5 Care Formats: Individual, Mother & Child, Family, Corporate, Get Fit for Wedding */}
        <section aria-labelledby="tracks-h" className="space-y-7 pt-4">
          <div className="space-y-2">
            <p className="kick">Care formats</p>
            <h2
              id="tracks-h"
              className="text-[clamp(26px,3vw,38px)] font-normal tracking-[-0.02em] text-[var(--ink)]"
            >
              Who we work with
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CARE_TRACKS.map((track) => {
              const Icon = track.icon;
              return (
                <Link
                  key={track.title}
                  href={`/?topic=${encodeURIComponent(track.topic)}#enquire`}
                  className="group rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 flex flex-col justify-between gap-4 no-underline hover:border-[var(--pri)] hover:-translate-y-0.5 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="w-10 h-10 rounded-xl bg-[var(--careT)] border border-[var(--line)] text-[var(--pri)] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                      <span className="text-[13px] font-medium text-[var(--goldM)]">
                        {track.num}
                      </span>
                    </div>
                    <h3 className="text-[19px] font-semibold text-[var(--ink)] group-hover:text-[var(--pri)] transition-colors">
                      {track.title}
                    </h3>
                    <p className="text-[14px] text-[var(--mut)] leading-relaxed m-0">
                      {track.desc}
                    </p>
                  </div>
                  <span className="text-[14px] font-medium text-[var(--pri)] pt-2 border-t border-[var(--line)]">
                    Enquire →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Bottom Dark CTA */}
        <section className="rounded-[32px] bg-[var(--form)] border border-[var(--line)] text-[var(--ink)] p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-light text-[var(--ink)]">
              Ready to feel like <strong className="font-semibold">yourself again?</strong>
            </h2>
            <p className="text-[16px] text-[var(--mut)] font-light m-0">
              Share what you are navigating—no payment wall or rigid slot picker
              required upfront.
            </p>
          </div>
          <Link
            href="/#enquire"
            className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-[16px] font-medium shrink-0 transition-colors"
          >
            <span>Request a consultation</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
