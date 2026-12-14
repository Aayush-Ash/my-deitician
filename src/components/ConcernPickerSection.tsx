'use client';

import React, { useState } from 'react';
import { ConcernIconSvg, type ConcernIconType } from '@/components/ConcernIconSvg';

interface ConcernTile {
  label: string;
  desc: string;
  icon: ConcernIconType;
}

const CONCERN_TILES: ConcernTile[] = [
  {
    label: 'Weight management',
    desc: 'No crash diets, just habits you can keep.',
    icon: 'weight',
  },
  {
    label: 'Diabetes care',
    desc: 'Steady sugar with everyday food, including in pregnancy.',
    icon: 'diabetes',
  },
  {
    label: 'Heart & cholesterol',
    desc: 'Simple kitchen swaps for a healthier heart.',
    icon: 'heart',
  },
  {
    label: 'Kidney nutrition',
    desc: 'Renal diets planned with your nephrologist.',
    icon: 'organ',
  },
  {
    label: 'Hormone health',
    desc: 'PCOS, thyroid and menopause support.',
    icon: 'women',
  },
  {
    label: 'Gut health',
    desc: 'Ease bloating, acidity and sluggish digestion.',
    icon: 'gut',
  },
  {
    label: 'Fatty liver',
    desc: 'Food habits that give your liver a helping hand.',
    icon: 'energy',
  },
  {
    label: 'Pregnancy & new mums',
    desc: 'Nourishing you before, during and after baby.',
    icon: 'mother',
  },
  {
    label: 'Child & family',
    desc: 'Happier mealtimes, from first foods to lunchboxes.',
    icon: 'kid',
  },
  {
    label: 'Sports & fitness',
    desc: 'The right fuel for training and recovery.',
    icon: 'sports',
  },
  {
    label: 'Healthy ageing',
    desc: 'Strength and nourishment for you and your parents.',
    icon: 'ageing',
  },
  {
    label: 'Everyday wellness',
    desc: 'More energy from the food you already love.',
    icon: 'unsure',
  },
];

function joinHumanList(items: string[]) {
  if (items.length < 2) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

export const ConcernPickerSection: React.FC = () => {
  const [picked, setPicked] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [autoPrefix, setAutoPrefix] = useState('');
  const [errorMsg, setErrorMsg] = useState(false);
  const [vidToast, setVidToast] = useState(false);

  const toggleConcern = (label: string) => {
    const nextPicked = picked.includes(label)
      ? picked.filter((c) => c !== label)
      : [...picked, label];
    setPicked(nextPicked);

    const nextPrefix = nextPicked.length
      ? `Hi Lovneet, I'd love your help with ${joinHumanList(
          nextPicked.map((s) => s.toLowerCase())
        )}.`
      : '';

    setNote((prev) => {
      if (autoPrefix && prev.startsWith(autoPrefix)) {
        return nextPrefix + prev.slice(autoPrefix.length);
      }
      if (!prev.trim()) return nextPrefix;
      if (nextPrefix && !autoPrefix) return `${nextPrefix}\n${prev}`;
      return prev;
    });
    setAutoPrefix(nextPrefix);
    setErrorMsg(false);
  };

  const handleConnect = () => {
    const trimmed = note.trim();
    if (!trimmed) {
      setErrorMsg(true);
      document.getElementById('cnote')?.focus();
      return;
    }

    window.dispatchEvent(
      new CustomEvent('nbl:set-enquiry-note', {
        detail: {
          note: trimmed,
          topics: picked.length ? picked : ['Not sure'],
        },
      })
    );
    document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="start"
      aria-labelledby="hq"
      className="relative mt-[clamp(40px,5vw,72px)] pt-[clamp(40px,5vw,72px)] pb-[clamp(40px,4.5vw,64px)] rounded-t-[clamp(28px,4vw,48px)]"
      style={{
        backgroundColor: 'var(--helpBg)',
        boxShadow: '0 -1px 0 color-mix(in srgb, #E0A526 50%, transparent)',
      }}
    >
      <div className="max-w-[1200px] mx-auto px-[max(5vw,20px)] flex flex-col gap-[clamp(32px,4.5vw,56px)]">
        {/* Video Story Promo Card */}
        <article className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-[clamp(20px,3vw,40px)] items-center p-[clamp(14px,1.6vw,24px)] rounded-[28px] bg-[var(--surf)] border border-[var(--line)] shadow-[0_18px_40px_-24px_rgba(22,60,45,0.35)]">
          <div className="order-1 md:order-2">
            <p className="text-[13px] font-medium tracking-[0.16em] uppercase text-[var(--goldK)] mb-1.5">
              Hear from my clients
            </p>
            <h3 className="text-[clamp(20px,2vw,26px)] font-medium tracking-[-0.01em] text-[var(--ink)] mb-2">
              Real people, real change, in their own words.
            </h3>
            <p className="text-[var(--mut)] m-0">
              {vidToast
                ? 'Client video reel is being added — explore real stories in Client stories below.'
                : 'A one-minute look at how my clients feel now, and what changed for them.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setVidToast((p) => !p)}
            aria-label="Play a one-minute video of clients sharing their stories"
            className="order-2 md:order-1 relative aspect-video w-full border-0 rounded-[20px] bg-[color-mix(in_srgb,var(--careT)_80%,var(--bg))] cursor-pointer flex items-center justify-center group"
          >
            <span
              aria-hidden="true"
              className="w-[72px] h-[72px] rounded-full bg-[var(--pri)] text-[var(--on)] flex items-center justify-center shadow-[0_14px_30px_-12px_rgba(22,60,45,0.6)] transition-transform group-hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="w-[22px] h-[22px] fill-current ml-0.5">
                <path d="M8 5.5v13l11-6.5z" />
              </svg>
            </span>
            <span className="absolute left-4 bottom-3.5 text-[13px] text-[var(--pri)] font-medium">
              Client stories
            </span>
            <span className="absolute right-3.5 bottom-3 text-[12px] font-semibold px-2.5 py-0.5 rounded-full bg-[#1E4D3A] text-[#F3EDE6]">
              1:00
            </span>
          </button>
        </article>

        {/* Header Row */}
        <header className="grid grid-cols-1 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] gap-4 md:gap-14 items-end">
          <div>
            <p className="kick mb-2.5">How I can help</p>
            <h2
              id="hq"
              className="text-[clamp(34px,4.2vw,58px)] font-normal leading-[1.08] tracking-[-0.025em] text-[var(--ink)] m-0"
            >
              What brings you here?
            </h2>
          </div>
          <p className="say text-[clamp(21px,1.9vw,25px)] leading-[1.4] text-[var(--ink)] max-w-[26em] m-0">
            Tap anything that feels familiar below. If you don&rsquo;t see
            yours, or aren&rsquo;t sure,{' '}
            <a
              href="#cbox"
              className="underline decoration-[#E0A526] decoration-2 underline-offset-4"
            >
              just tell me in your own words
            </a>{' '}
            and we&rsquo;ll talk it through.
          </p>
        </header>

        {/* Interactive Tiles */}
        <div>
          <p
            aria-hidden="true"
            className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[var(--goldK)] mb-3"
          >
            Tap all that apply
          </p>
          <ul
            aria-label="Health concerns I help with. Tap to select the ones that apply to you."
            className="list-none m-0 p-0 grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {CONCERN_TILES.map((t) => {
              const active = picked.includes(t.label);
              return (
                <li key={t.label} className="flex">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleConcern(t.label)}
                    className={`w-full grid grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-[auto_auto] gap-x-4 gap-y-0.5 items-center text-left p-4 sm:p-[16px_18px] min-h-[84px] rounded-[20px] border-[1.5px] transition-all cursor-pointer ${
                      active
                        ? 'bg-[var(--pri)] border-[var(--pri)] shadow-[0_16px_30px_-18px_rgba(22,60,45,0.7)]'
                        : 'bg-[var(--surf)] border-[var(--line)] shadow-[0_12px_26px_-20px_rgba(22,60,45,0.4)] hover:border-[var(--pri)]/60'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`row-span-2 w-12 h-12 rounded-2xl grid place-items-center transition-colors ${
                        active
                          ? 'bg-[var(--on)]/15 text-[var(--on)]'
                          : 'bg-[var(--careT)] text-[var(--pri)]'
                      }`}
                    >
                      <ConcernIconSvg type={t.icon} className="w-[26px] h-[26px]" />
                    </span>

                    <b
                      className={`col-start-2 self-end text-[17px] sm:text-[18px] font-semibold leading-[1.2] tracking-[-0.01em] ${
                        active ? 'text-[var(--on)]' : 'text-[var(--ink)]'
                      }`}
                    >
                      {t.label}
                    </b>
                    <small
                      className={`col-start-2 self-start text-[14.5px] sm:text-[15px] leading-[1.35] ${
                        active ? 'text-[var(--on)]/80' : 'text-[var(--mut)]'
                      }`}
                    >
                      {t.desc}
                    </small>

                    <span
                      aria-hidden="true"
                      className={`col-start-3 row-span-2 w-[26px] h-[26px] rounded-full border-[1.5px] grid place-items-center transition-colors ${
                        active
                          ? 'bg-[#E0A526] border-[#E0A526] text-[#163C2D]'
                          : 'border-[var(--line)] text-transparent'
                      }`}
                    >
                      <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 10.5l3.2 3.2L15 7" />
                      </svg>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Live Note Composer */}
        <div
          id="cbox"
          className="flex flex-col gap-3 p-[clamp(18px,2.4vw,28px)] rounded-[24px] bg-[var(--surf)] border-[1.5px] border-[#E0A526]/55 shadow-[0_18px_40px_-26px_rgba(22,60,45,0.5)] scroll-mt-24"
        >
          <label
            htmlFor="cnote"
            className="text-[13px] font-semibold tracking-[0.14em] uppercase text-[var(--goldK)]"
          >
            Your note to Lovneet
          </label>
          <textarea
            id="cnote"
            rows={3}
            value={note}
            onChange={(e) => {
              setNote(e.target.value);
              setErrorMsg(false);
            }}
            placeholder="Tap what feels familiar above, or tell me what's going on in your own words."
            className="w-full min-h-[120px] resize-y p-4 rounded-2xl border-[1.5px] border-[var(--line)] bg-[var(--bg)] text-[17px] leading-[1.5] text-[var(--ink)] focus:outline-none focus:border-[var(--pri)] focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--pri)_18%,transparent)]"
          />
          {errorMsg && (
            <p className="text-[14px] text-[var(--todo)] m-0">
              Tap an area above or write a few words, so I know where to start.
            </p>
          )}
          <button
            type="button"
            onClick={handleConnect}
            className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-2.5 min-h-[56px] px-[30px] rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-[17px] font-medium transition-all cursor-pointer"
          >
            <span>Connect with Lovneet</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};
