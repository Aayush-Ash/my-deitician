'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

interface GoalOption {
  id: string;
  label: string;
  subtitle: string;
  programSlug: string;
  programTitle: string;
  hubSlug: string;
  isUnsure?: boolean;
  bullets: string[];
  todayTip: string;
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'weight',
    label: 'Steady weight & effortless metabolism',
    subtitle: 'Drop stubborn weight without starvation or rebounding',
    programSlug: 'weight-metabolic',
    programTitle: 'Weight & Metabolic Health',
    hubSlug: 'weight',
    bullets: [
      'Stabilize afternoon blood glucose and curb 5 PM sugar crashes',
      'Protect muscle mass while building around Indian dal, sabzi, rice, or roti',
      'Clear weekly adjustments for travel, dining out, and busy workdays',
    ],
    todayTip:
      'Eat your sabzi and protein portion before your grain at lunch today—small order shifts flatten post-meal insulin spikes cleanly.',
  },
  {
    id: 'pcos',
    label: 'Balanced hormones & regular cycles',
    subtitle: 'PCOS, cycle irregularity, mood, or ovulation support',
    programSlug: 'hormonal',
    programTitle: 'Hormonal Health',
    hubSlug: 'pcos-hormones',
    bullets: [
      'Identify whether insulin, cortisol, or inflammation is driving your PCOS pattern',
      'Cycle-aligned seed and Indian spice pairings rather than strict food bans',
      'Structured review of ovarian, thyroid, ferritin, and vitamin D markers',
    ],
    todayTip:
      'Swap empty-stomach black coffee for soaked methi water plus 5 soaked almonds before caffeine today to steady morning cortisol.',
  },
  {
    id: 'thyroid',
    label: 'Clear thyroid & steady daytime energy',
    subtitle: 'Hypothyroidism, Hashimoto’s fatigue, or sluggish mornings',
    programSlug: 'hormonal',
    programTitle: 'Hormonal Health',
    hubSlug: 'thyroid',
    bullets: [
      'Align morning thyroid tablet timing so nutrient absorption stays uninterrupted',
      'Support active T4-to-T3 conversion with selenium, zinc, and gentle gut meals',
      'Address hidden nutrient fatigue (ferritin, B12, vitamin D) behind brain fog',
    ],
    todayTip:
      'Leave a calm 45-to-60 minute window after your morning thyroid tablet with only plain water before tea or breakfast.',
  },
  {
    id: 'gut',
    label: 'Calm digestion without bloating',
    subtitle: 'Reflux, sluggish bowels, IBS flares, or post-meal heaviness',
    programSlug: 'gut-holistic',
    programTitle: 'Gut & Holistic Health',
    hubSlug: 'gut-health',
    bullets: [
      'Map triggers calmly without living on a tiny permanent elimination list',
      'Rebuild microbiome tolerance via fermented buttermilk, kanji, and soothing herbs',
      'Ease evening bloating through meal warmth, spacing, and digestion timing',
    ],
    todayTip:
      'Sip lukewarm roasted jeera + saunf infusion 20 minutes after lunch today instead of cold beverages with meals.',
  },
  {
    id: 'mothers',
    label: 'Fertility, pregnancy, or postpartum care',
    subtitle: 'Preconception nourishment, trimester support, or lactation',
    programSlug: 'mothers',
    programTitle: 'Mothers & Mothers-to-be',
    hubSlug: 'motherhood',
    bullets: [
      'Trimester-specific nourishment tailored around nausea, aversions, and lab panels',
      'Steady gestational blood sugar pairings that nourish baby growth gently',
      'Warming traditional Indian postpartum recovery and lactation food support',
    ],
    todayTip:
      'Keep lightly roasted makhana and 2 dates near your desk or bedside so blood sugar never dips hard between meals.',
  },
  {
    id: 'skin',
    label: 'Clearer skin & stronger hair growth',
    subtitle: 'Hormonal jawline acne, pigmentation, or diffuse shedding',
    programSlug: 'skin-hair',
    programTitle: 'Skin & Hair',
    hubSlug: 'skin-hair',
    bullets: [
      'Audit ferritin iron stores, zinc, collagen amino acids, and insulin triggers',
      'Calming anti-inflammatory Indian spices and polyphenols from whole foods',
      'Support dermatological care internally with patient 8–12 week nourishment',
    ],
    todayTip:
      'Pair iron-rich greens or dals with fresh amla or lemon juice today—vitamin C boosts plant iron absorption meaningfully.',
  },
  {
    id: 'kids',
    label: 'Confident nutrition for growing kids',
    subtitle: 'Picky eating, frequent colds, or nutrient-dense school tiffins',
    programSlug: 'children',
    programTitle: "Children's Nutrition",
    hubSlug: 'gut-health',
    bullets: [
      'Low-pressure texture bridges that turn mealtimes calm for parents and children',
      '15-minute school tiffins children genuinely finish without ultra-processed snacks',
      'Growth curve and immunity support built on one shared family kitchen',
    ],
    todayTip:
      'Serve one deeply familiar favorite beside just a spoonful of one new texture—zero coaxing or bite-counting needed.',
  },
  {
    id: 'unsure',
    label: 'Something else — I’m not quite sure yet',
    subtitle: 'Multiple overlapping symptoms or preventative general health',
    programSlug: 'weight-metabolic',
    programTitle: "Let's work it out together",
    hubSlug: 'pcos-hormones',
    isUnsure: true,
    bullets: [
      'Begin with a clinical listening session rather than squeezing yourself into a rigid box',
      'Our clinicians look across energy, digestion, bloodwork, and hormones as one system',
      'Leave your first conversation knowing clearly which scope of care fits best',
    ],
    todayTip:
      'Finish dinner at least two hours before sleep tonight—single-habit circadian alignment settles digestion and morning hunger signals together.',
  },
];

const STARTING_POINTS = [
  {
    id: 'labs',
    label: 'I have a diagnosis or recent bloodwork',
    note: 'PCOS, thyroid, HbA1c, ferritin, lipid panel, etc.',
  },
  {
    id: 'symptoms',
    label: 'I feel off and want clear root-cause answers',
    note: 'Energy dips, bloating, hair fall, or stubborn weight.',
  },
  {
    id: 'structure',
    label: 'I want calm everyday structure around Indian food',
    note: 'Preventative health without complicated meal prep.',
  },
];

const LIFESTYLE_CHIPS = [
  'Vegetarian home meals',
  'Fast 15-min workday lunches',
  'Frequent travel & dining out',
  'No calorie counting',
  'Family eats together',
];

export default function CareFinderPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedGoal, setSelectedGoal] = useState<GoalOption | null>(null);
  const [startingPoint, setStartingPoint] = useState<string>('');
  const [lifestyleChips, setLifestyleChips] = useState<string[]>([]);

  const toggleChip = (chip: string) => {
    setLifestyleChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  };

  const finishFinder = () => {
    trackEvent('quiz_completed', {
      goal: selectedGoal?.id || 'unknown',
      starting_point: startingPoint || 'unspecified',
    });
    setStep(4);
  };

  const resetFinder = () => {
    setStep(1);
    setSelectedGoal(null);
    setStartingPoint('');
    setLifestyleChips([]);
  };

  const enquireHref = selectedGoal
    ? `/enquire?program=${encodeURIComponent(
        selectedGoal.programSlug
      )}&goal=${encodeURIComponent(selectedGoal.label)}&lifestyle=${encodeURIComponent(
        [startingPoint, ...lifestyleChips].filter(Boolean).join(' · ')
      )}`
    : '/enquire';

  return (
    <div className="min-h-[82vh] bg-[#FAF8F3] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        {/* Top Progress Header */}
        {step < 4 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="eyebrow-hairline" />
                <p className="eyebrow-tracked">Care Finder</p>
              </div>
              <span className="text-xs font-medium text-[#1C3358]/70 bg-[#E8EEF2] px-3 py-1 rounded-full">
                Step {step} of 3
              </span>
            </div>

            <div className="w-full h-1.5 rounded-full bg-[#E8EEF2] overflow-hidden">
              <div
                className="h-full bg-[#197A6B] transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* STEP 1: Goal (8 options incl. Something else) */}
        {step === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <h1 className="font-serif text-3xl sm:text-5xl font-light text-[#1C3358] leading-tight">
                What would feeling better look like for you?
              </h1>
              <p className="text-base text-[#4B5E7B] font-light">
                Pick the focus closest to what you&apos;re navigating right now.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {GOAL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSelectedGoal(opt);
                    setStep(2);
                  }}
                  className="text-left rounded-[22px] bg-white border border-[#1C3358]/10 p-5 sm:p-6 hover:border-[#197A6B] hover:shadow-soft transition-all group"
                >
                  <p className="font-serif text-xl text-[#1C3358] group-hover:text-[#197A6B] transition-colors">
                    {opt.label}
                  </p>
                  <p className="text-sm text-[#4B5E7B] font-light mt-1">
                    {opt.subtitle}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 2: Where you're starting from */}
        {step === 2 && (
          <div className="space-y-6 animate-fadeIn">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-sm text-[#4B5E7B] hover:text-[#1C3358]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back</span>
            </button>

            <div className="space-y-2">
              <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#1C3358]">
                Where are you starting from?
              </h1>
              <p className="text-base text-[#4B5E7B] font-light">
                This helps Lovneet&apos;s clinicians shape your first conversation.
              </p>
            </div>

            <div className="space-y-3.5">
              {STARTING_POINTS.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => {
                    setStartingPoint(sp.label);
                    setStep(3);
                  }}
                  className="w-full text-left rounded-[22px] bg-white border border-[#1C3358]/10 p-5 sm:p-6 hover:border-[#197A6B] hover:shadow-soft transition-all"
                >
                  <p className="font-serif text-xl text-[#1C3358]">{sp.label}</p>
                  <p className="text-sm text-[#4B5E7B] font-light mt-1">
                    {sp.note}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* STEP 3: Multi-select lifestyle chips */}
        {step === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 text-sm text-[#4B5E7B] hover:text-[#1C3358]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back</span>
            </button>

            <div className="space-y-2">
              <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#1C3358]">
                What would make this easy for you?
              </h1>
              <p className="text-base text-[#4B5E7B] font-light">
                Choose any that matter to your daily routine (optional).
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {LIFESTYLE_CHIPS.map((chip) => {
                const active = lifestyleChips.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleChip(chip)}
                    className={`px-5 py-3 rounded-full text-sm transition-all inline-flex items-center gap-2 border ${
                      active
                        ? 'bg-[#0F3D35] text-white border-[#0F3D35]'
                        : 'bg-white text-[#1C3358] border-[#1C3358]/15 hover:border-[#197A6B]'
                    }`}
                  >
                    {active && <Check className="w-4 h-4" aria-hidden="true" />}
                    <span>{chip}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-4">
              <button
                type="button"
                onClick={finishFinder}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors shadow-sm"
              >
                <span>See your starting point</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Result View */}
        {step === 4 && selectedGoal && (
          <div className="space-y-6 animate-fadeIn">
            <div className="rounded-[22px] bg-white border border-[#1C3358]/10 p-7 sm:p-10 space-y-6 shadow-soft">
              <div className="space-y-2">
                <p className="eyebrow-tracked text-[#6D5A28]">
                  Your Starting Point
                </p>
                <h1 className="font-serif text-3xl sm:text-5xl font-light text-[#1C3358]">
                  {selectedGoal.programTitle}
                </h1>
                <p className="text-sm text-[#197A6B] font-medium">
                  Focused on: {selectedGoal.label}
                </p>
              </div>

              <ul className="space-y-3 border-t border-[#1C3358]/10 pt-5">
                {selectedGoal.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-start gap-3 text-base text-[#4B5E7B] font-light"
                  >
                    <Check
                      className="w-5 h-5 text-[#197A6B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Warm Cream One Thing to Try Today Box */}
              <div className="rounded-[22px] bg-[#EFE6C8] border border-[#C6A24A]/40 p-6 space-y-2">
                <div className="flex items-center gap-2 text-[#6D5A28]">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <p className="eyebrow-tracked text-[#6D5A28]">
                    One thing to try today
                  </p>
                </div>
                <p className="text-base text-[#1C3358] font-normal leading-relaxed">
                  {selectedGoal.todayTip}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  href={enquireHref}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors"
                >
                  <span>Start my conversation</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href={`/health-hubs/${selectedGoal.hubSlug}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-[#1C3358]/20 text-[#1C3358] text-sm hover:border-[#197A6B]"
                >
                  <span>Get more ideas like this</span>
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-[#4B5E7B] px-1">
              <Link
                href={`/programs/${selectedGoal.programSlug}`}
                className="underline hover:text-[#197A6B]"
              >
                Or read full details of {selectedGoal.programTitle}
              </Link>
              <button
                type="button"
                onClick={resetFinder}
                className="inline-flex items-center gap-1.5 hover:text-[#1C3358]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Start over</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
