'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  Baby,
  Briefcase,
  Dumbbell,
  Flame,
  HeartHandshake,
  HeartPulse,
  Home,
  Scale,
  Sparkles,
  User,
} from 'lucide-react';
import { ConcernIconSvg } from '@/components/ConcernIconSvg';

interface IssueOption {
  id: string;
  group: 'problem' | 'audience';
  title: string;
  shortDesc: string;
  progId: string;
  topic: string;
  helps: string[];
  tip: string;
}

const PROBLEMS: IssueOption[] = [
  {
    id: 'weight-loss',
    group: 'problem',
    title: 'Weight Loss',
    shortDesc: 'Steady fat loss around real home meals—never crash dieting.',
    progId: 'weight-loss',
    topic: 'Weight Loss',
    helps: [
      'Indian meals structured for lasting fullness without banning carbs',
      'Breaking metabolic plateaus by calming post-meal insulin peaks',
      'Inches, energy, sleep and lab markers tracked together',
    ],
    tip: 'Begin lunch with a bowl of salad or cooked sabzi before your roti or rice.',
  },
  {
    id: 'muscle-gain',
    group: 'problem',
    title: 'Muscle Gain',
    shortDesc: 'Clean protein, recovery & lean strength from home food.',
    progId: 'sports',
    topic: 'Muscle Gain',
    helps: [
      'Vegetarian, egg, or mixed high-protein Indian plates without bloating',
      'Pre- and post-training nutrient timing built around your workouts',
      'Sports-nutrition strategy backed by Commonwealth & Asian Games work',
    ],
    tip: 'Anchor breakfast around 20g+ protein—paneer, eggs, besan chilla, or soaked moong.',
  },
  {
    id: 'gut-health',
    group: 'problem',
    title: 'Better Gut Health',
    shortDesc: 'Relief from bloating, acidity, IBS & sluggish digestion.',
    progId: 'gut-health',
    topic: 'Better Gut Health',
    helps: [
      'Pinpoint digestive triggers calmly without lifelong exclusion lists',
      'Traditional ferments, soothing herbs, and gut motility routines',
      'Daily symptom tracking so you feel lighter after every meal',
    ],
    tip: 'Finish dinner 2–3 hours before sleep and pair lunch with fresh homemade chaas.',
  },
  {
    id: 'cardiovascular',
    group: 'problem',
    title: 'Cardiovascular Health',
    shortDesc: 'Support cholesterol, blood pressure & cardiac recovery.',
    progId: 'heart-health',
    topic: 'Cardiovascular Health',
    helps: [
      'Home cooking tuned for anti-inflammatory oils, fibre & sodium balance',
      'Aligned cleanly alongside your cardiologist’s treatment and medicines',
      'Lipids, triglycerides and BP reviewed at every follow-up',
    ],
    tip: 'Include soluble fibre daily—soaked oats, flaxseed, green moong, or fresh amla.',
  },
  {
    id: 'hormonal',
    group: 'problem',
    title: 'Hormonal Health',
    shortDesc: 'PCOS, thyroid, cycle regularity, skin & perimenopause.',
    progId: 'womens-health',
    topic: 'Hormonal Health',
    helps: [
      'Calming blood sugar swings that drive PCOS and androgen flares',
      'Thyroid medication spacing plus ferritin, selenium and zinc care',
      'Aligned to cycle shifts so mood, hair and energy stabilize gently',
    ],
    tip: 'Add a spoon of soaked & roasted flax, pumpkin or sesame seeds to breakfast.',
  },
];

const AUDIENCES: IssueOption[] = [
  {
    id: 'individual',
    group: 'audience',
    title: 'Individual',
    shortDesc: '1:1 clinician-led care tailored to your bloodwork & schedule.',
    progId: 'weight-loss',
    topic: 'Individual',
    helps: [
      'Personal review of lab reports, work hours, travel & cravings',
      'Practical home-cooked swaps tailored to your sole routine',
      'Direct check-ins that evolve smoothly week after week',
    ],
    tip: 'Drink 300 ml lukewarm water upon waking before tea or coffee.',
  },
  {
    id: 'mother-child',
    group: 'audience',
    title: 'Mother & Child',
    shortDesc: 'Fertility, pregnancy trimesters, postpartum & little eaters.',
    progId: 'mother-child',
    topic: 'Mother & Child',
    helps: [
      'Trimester-specific meals balancing iron, folate & gestational sugar',
      'Traditional warming postpartum recovery and breastfeeding nutrition',
      'Low-pressure nutrition for babies, toddlers & fussy eaters',
    ],
    tip: 'Pair iron-rich meals with fresh lemon or amla to improve absorption gently.',
  },
  {
    id: 'family',
    group: 'audience',
    title: 'Family',
    shortDesc: 'One shared dining table built for parents, kids & elders.',
    progId: 'weight-loss',
    topic: 'Family',
    helps: [
      'One core home kitchen menu adapted cleanly for everyone at the table',
      'Balances kids’ growth alongside parents’ glucose & cholesterol goals',
      'Practical grocery lists & weekly rhythms the cook can follow easily',
    ],
    tip: 'Set one family salad bowl at the centre of lunch before serving grains.',
  },
  {
    id: 'corporate',
    group: 'audience',
    title: 'Corporate',
    shortDesc: 'Executive health, burnout recovery & workplace programs.',
    progId: 'weight-loss',
    topic: 'Corporate',
    helps: [
      'Practical travel, airport & back-to-back meeting eating strategies',
      'Interactive corporate nutrition workshops & leadership wellness clinics',
      'Energy, sleep quality & preventive labs tracked cleanly',
    ],
    tip: 'Keep roasted makhana or chana at your desk to prevent late-evening sugar dives.',
  },
  {
    id: 'wedding',
    group: 'audience',
    title: 'Get Fit for Wedding',
    shortDesc: 'Glow, light digestion & healthy tone for brides, grooms & families.',
    progId: 'womens-health',
    topic: 'Get Fit for Wedding',
    helps: [
      'De-bloating, skin hydration & radiant ferritin/vitamin support before functions',
      'Sustainable fat loss & tone without last-minute starvation or exhaustion',
      'Realistic buffer plans around sangeet, mehendi & festive dinners',
    ],
    tip: 'Sip morning coriander-amla water and prioritize early light dinners 6 weeks out.',
  },
];

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  'weight-loss': Scale,
  'muscle-gain': Dumbbell,
  'gut-health': Flame,
  cardiovascular: HeartPulse,
  hormonal: Activity,
  individual: User,
  'mother-child': Baby,
  family: Home,
  corporate: Briefcase,
  wedding: HeartHandshake,
};

export const ConcernPickerSection: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const allOptions = [...PROBLEMS, ...AUDIENCES];
  const toggleOption = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedItems = selectedIds
    .map((id) => allOptions.find((o) => o.id === id))
    .filter((x): x is IssueOption => Boolean(x));

  const handleEnquireSelected = (topicsOverride?: string[]) => {
    const topics =
      topicsOverride ||
      Array.from(new Set(selectedItems.map((i) => i.topic)));
    window.dispatchEvent(
      new CustomEvent('nbl:set-topics', {
        detail: topics.length ? topics : ['Not sure'],
      })
    );
  };

  const renderCard = (item: IssueOption) => {
    const Icon = ICON_MAP[item.id] || Sparkles;
    const active = selectedIds.includes(item.id);
    return (
      <button
        key={item.id}
        type="button"
        aria-pressed={active}
        aria-controls="gcard"
        onClick={() => toggleOption(item.id)}
        className={`group rounded-[22px] p-5 border text-left transition-all flex flex-col justify-between gap-3 cursor-pointer ${
          active
            ? 'bg-[#1E5358] border-[#1E5358] text-white shadow-soft -translate-y-0.5'
            : 'bg-[#FBF8F4] border-[#E3D9CE] text-[#163F43] hover:border-[#1E5358] hover:-translate-y-0.5'
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                active
                  ? 'bg-white/15 text-white'
                  : 'bg-[#E2F1EE] text-[#1E5358]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
            </span>
            {active && (
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#2BB5A5] text-[#05201F]">
                Selected
              </span>
            )}
          </div>

          <h3
            className={`text-[18px] font-semibold leading-snug ${
              active ? 'text-white' : 'text-[#163F43]'
            }`}
          >
            {item.title}
          </h3>

          <p
            className={`text-[14px] leading-relaxed m-0 ${
              active ? 'text-[#F3EDE6]/85' : 'text-[#53686A]'
            }`}
          >
            {item.shortDesc}
          </p>
        </div>

        <span
          className={`text-[13px] font-medium pt-2 border-t ${
            active
              ? 'border-white/15 text-[#8FD8CC]'
              : 'border-[#E3D9CE] text-[#1E5358]'
          }`}
        >
          {active ? 'Added to starting plan ✓' : 'See how I help →'}
        </span>
      </button>
    );
  };

  return (
    <>
      {/* BRIDGE SECTION BREAK */}
      <div className="flex flex-col items-center gap-2.5 text-center px-5 sm:px-8 lg:px-10 pt-3 pb-8">
        <div
          aria-hidden="true"
          className="w-px h-8 bg-gradient-to-b from-transparent to-[#E3D9CE]"
        />
        <p className="text-[15px] text-[#53686A] m-0">Not sure where to start?</p>
        <a
          href="#start"
          className="group inline-flex items-center gap-3 py-[6px] pl-5 pr-[6px] rounded-full border border-[#E3D9CE] bg-[#FBF8F4] text-[#163F43] font-medium text-[15px] shadow-[0_10px_24px_rgba(22,63,67,0.08)] no-underline hover:border-[#1E5358] transition-all"
        >
          <span>Tell us why you&apos;re here</span>
          <span
            aria-hidden="true"
            className="w-8 h-8 rounded-full bg-[#1E5358] text-white inline-flex items-center justify-center transition-transform group-hover:translate-y-0.5"
          >
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="w-4 h-4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 3v10m0 0l-4-4m4 4l4-4" />
            </svg>
          </span>
        </a>
      </div>

      {/* SECTION: WHY ARE YOU HERE? · THE POWER OF FOOD (5 Problems + 5 Care Formats + Other) */}
      <section
        id="start"
        aria-labelledby="cq"
        className="pt-4 pb-16 lg:pb-20 bg-[#F3EDE6]"
      >
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          {/* Part 1: 5 Core Problems */}
          <div className="space-y-7">
            <header className="text-center max-w-[700px] mx-auto space-y-2.5">
              <p className="kick m-0">Why are you here?</p>
              <h2
                id="cq"
                className="text-[clamp(30px,3.6vw,46px)] font-light tracking-[-0.025em] leading-[1.08] text-[#163F43]"
              >
                The power of food — <span className="font-semibold">I help people with it.</span>
              </h2>
              <p className="text-[17px] font-light text-[#53686A] m-0">
                Select any health problem below to see how Lovneet helps, or explore the{' '}
                <Link href="/issues" className="text-[#1E5358] font-medium underline underline-offset-4">
                  full Issues guide
                </Link>
                .
              </p>
            </header>

            <div
              role="group"
              aria-label="5 core health problems Lovneet helps with"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch"
            >
              {PROBLEMS.map(renderCard)}
            </div>
          </div>

          {/* Part 2: 5 Care Formats (Individual, Mother & Child, Family, Corporate, Get Fit for Wedding) */}
          <div className="space-y-6 pt-2 border-t border-[#E3D9CE]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pt-4">
              <div>
                <p className="kick m-0 mb-1.5">Who we care for</p>
                <h3 className="text-[clamp(24px,2.8vw,34px)] font-light tracking-[-0.02em] text-[#163F43]">
                  Tailored for how you live.
                </h3>
              </div>
              <p className="text-[15px] text-[#53686A] m-0">
                Choose the format that fits your stage or occasion.
              </p>
            </div>

            <div
              role="group"
              aria-label="5 client formats: Individual, Mother & Child, Family, Corporate, Get Fit for Wedding"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch"
            >
              {AUDIENCES.map(renderCard)}
            </div>
          </div>

          {/* Symmetrical "Other:" Row */}
          <div className="rounded-[24px] bg-[#FBF8F4] border border-dashed border-[#E3D9CE] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className="w-9 h-9 rounded-full bg-[#E2F1EE] text-[#1E5358] flex items-center justify-center shrink-0"
              >
                <ConcernIconSvg type="unsure" className="w-[18px] h-[18px]" />
              </span>
              <p className="m-0 text-[16px] text-[#53686A]">
                <b className="font-semibold text-[#163F43] mr-2">Other:</b>
                Have multiple concerns or don&apos;t see yours listed?
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/issues"
                className="text-[14px] font-medium text-[#1E5358] underline underline-offset-4 px-2"
              >
                Open full Issues page
              </Link>
              <a
                href="#enquire"
                onClick={() => handleEnquireSelected(['Not sure'])}
                className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-full bg-[#1E5358] hover:bg-[#163F43] text-white text-[15px] font-medium whitespace-nowrap transition-colors"
              >
                Describe what&apos;s going on →
              </a>
            </div>
          </div>

          {/* Interactive Result Panel whenever >= 1 card is selected */}
          {selectedItems.length > 0 && (
            <article
              id="gcard"
              aria-live="polite"
              className="rounded-[28px] bg-[#FBF8F4] overflow-hidden shadow-[0_1px_0_#E3D9CE,0_40px_80px_-50px_rgba(22,63,67,0.55)] animate-rise"
            >
              <div
                className="relative flex flex-wrap items-center justify-between gap-4 p-6 sm:p-9 text-[#F3EDE6]"
                style={{
                  background:
                    'radial-gradient(120% 140% at 0% 0%, #2A6B6F, #1B4447 60%, #163A3D)',
                }}
              >
                <div>
                  <p className="text-[13px] font-medium tracking-[0.16em] uppercase text-[#8FD8CC] mb-1.5">
                    How Lovneet Helps
                  </p>
                  <h3 className="text-[clamp(24px,2.4vw,32px)] font-medium tracking-[-0.02em] text-[#F3EDE6]">
                    {selectedItems.map((i) => i.title).join(' + ')}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIds([])}
                  className="min-h-[40px] px-3 text-[#F3EDE6]/80 hover:text-white text-[14px] font-medium underline underline-offset-4 bg-transparent border-0 cursor-pointer"
                >
                  Clear selection
                </button>
              </div>

              <div className="p-6 sm:p-9 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {selectedItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[#F3EDE6]/70 border border-[#E3D9CE] p-5 space-y-3"
                    >
                      <h4 className="text-[18px] font-semibold text-[#163F43]">
                        {item.title}
                      </h4>
                      <ul className="space-y-2 list-none p-0 m-0">
                        {item.helps.map((h) => (
                          <li
                            key={h}
                            className="flex gap-2.5 items-start text-[15px] text-[#163F43]"
                          >
                            <span className="w-2 h-2 rounded-full bg-[#2BB5A5] mt-2 shrink-0" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E3D9CE]">
                  <p className="text-[15px] text-[#163F43] m-0 flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-[#F7E2DB] text-[#A24E3C] text-[11px] font-semibold uppercase tracking-wider">
                      Try today
                    </span>
                    <span>{selectedItems[0].tip}</span>
                  </p>

                  <a
                    href="#enquire"
                    onClick={() => handleEnquireSelected()}
                    className="inline-flex items-center justify-center gap-2 min-h-[52px] px-7 rounded-full bg-[#1E5358] hover:bg-[#163F43] text-white text-[16px] font-medium transition-colors"
                  >
                    <span>Talk to Lovneet about this →</span>
                  </a>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>
    </>
  );
};
