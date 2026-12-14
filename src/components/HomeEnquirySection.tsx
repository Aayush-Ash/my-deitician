'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { LIFE_STAGE_PROGRAMS } from '@/data/programs';
import { trackEvent } from '@/lib/analytics';

const HELP_TOPICS = [
  ...LIFE_STAGE_PROGRAMS.map((p) => p.topic),
  'Not sure',
];

export const HomeEnquirySection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [consent, setConsent] = useState(false);
  const [chosenTopics, setChosenTopics] = useState<string[]>([]);
  const [nameErr, setNameErr] = useState(false);
  const [phoneErr, setPhoneErr] = useState(false);
  const [consentErr, setConsentErr] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedFirstName, setSubmittedFirstName] = useState<string | null>(
    null
  );
  const [submittedSummary, setSubmittedSummary] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get('topic');
    if (t && HELP_TOPICS.includes(t)) {
      setChosenTopics([t]);
    }

    const onSetTopics = (e: Event) => {
      const detail = (e as CustomEvent<string[]>).detail;
      if (Array.isArray(detail) && detail.length > 0) {
        setChosenTopics(detail);
      }
    };

    const onSetEnquiryNote = (e: Event) => {
      const detail = (
        e as CustomEvent<{ note?: string; topics?: string[] }>
      ).detail;
      if (detail?.note) setNote(detail.note);
      if (Array.isArray(detail?.topics) && detail.topics.length > 0) {
        setChosenTopics(detail.topics);
      }
    };

    window.addEventListener('nbl:set-topics', onSetTopics);
    window.addEventListener('nbl:set-enquiry-note', onSetEnquiryNote);
    return () => {
      window.removeEventListener('nbl:set-topics', onSetTopics);
      window.removeEventListener('nbl:set-enquiry-note', onSetEnquiryNote);
    };
  }, []);

  const toggleTopic = (topic: string) => {
    setChosenTopics((prev) =>
      prev.includes(topic) ? prev.filter((x) => x !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const okName = name.trim().length > 1;
    const digits = phone.replace(/\D/g, '');
    const okPhone = phone.trim().startsWith('+') && digits.length >= 10;

    setNameErr(!okName);
    setPhoneErr(!okPhone);
    setConsentErr(!consent);

    if (!okName || !okPhone || !consent) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          whatsapp: phone.trim(),
          topics: chosenTopics,
          note: note.trim(),
          source: 'home-inline-enquiry',
        }),
      });
      if (res.ok) {
        trackEvent('book_consultation', {
          source: 'home-inline-enquiry',
          topics: chosenTopics.join(',') || 'general',
        });
      }
    } catch {
      // gracefully show confirmation
    } finally {
      setSubmitting(false);
    }

    const first = name.trim().split(/\s+/)[0];
    setSubmittedFirstName(first);
    setSubmittedSummary(
      chosenTopics.length
        ? ` about ${chosenTopics.join(', ').toLowerCase()}`
        : ''
    );
  };

  return (
    <section
      id="enquire"
      aria-labelledby="eq"
      className="max-w-[1200px] mx-auto px-[max(5vw,20px)] pb-[clamp(56px,7vw,96px)] scroll-mt-24"
    >
      <div className="bg-[var(--form)] text-[#F3EDE6] rounded-[clamp(28px,3vw,40px)] p-[clamp(28px,5vw,64px)] grid grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[clamp(28px,5vw,80px)]">
        {/* Left Steps */}
        <div>
          <h2
            id="eq"
            className="text-[clamp(32px,3.8vw,50px)] font-light tracking-[-0.025em] leading-[1.08] text-[#F3EDE6]"
          >
            Tell Lovneet{' '}
            <strong className="font-semibold">what&rsquo;s going on.</strong>
          </h2>
          <p className="text-[clamp(18px,1.5vw,20px)] font-light text-[#F3EDE6]/80 mt-4 max-w-[30em]">
            Online across India and worldwide. We&rsquo;ll get back to you to
            set up your first consultation.
          </p>

          <ol className="list-none p-0 mt-8 flex flex-col gap-[18px]">
            {[
              {
                n: '1',
                b: 'We reply within 1 working day',
                span: "On WhatsApp or by phone, to understand what's going on.",
              },
              {
                n: '2',
                b: 'You hear what fits',
                span: 'The program, how it works and the fee, before anything is booked.',
              },
              {
                n: '3',
                b: 'Your first consultation',
                span: 'With Lovneet, online, at a time that suits you.',
              },
            ].map((item) => (
              <li
                key={item.n}
                className="grid grid-cols-[36px_1fr] gap-x-3.5 gap-y-0.5"
              >
                <span
                  aria-hidden="true"
                  className="row-span-2 w-9 h-9 rounded-full border-[1.5px] border-[#F3EDE6]/40 flex items-center justify-center text-[15px] font-medium"
                >
                  {item.n}
                </span>
                <b className="font-medium text-[#F3EDE6]">{item.b}</b>
                <span className="text-[15px] text-[#F3EDE6]/70">
                  {item.span}
                </span>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-[15px] text-[#F3EDE6]/70">
            Prefer email? Write to{' '}
            <a
              href="mailto:lb@nutritionbylovneet.com"
              className="underline text-[#F3EDE6] hover:text-white py-2 inline-block"
            >
              lb@nutritionbylovneet.com
            </a>
          </p>
        </div>

        {/* Right Form / Confirmation */}
        {submittedFirstName ? (
          <div className="flex flex-col gap-3 justify-center py-6">
            <span
              aria-hidden="true"
              className="w-14 h-14 rounded-full bg-[#3BAA72] text-[#041D12] flex items-center justify-center"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 20 20"
                className="stroke-current"
              >
                <path
                  d="M4 10.5l4 4 8-9"
                  fill="none"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="text-[28px] font-normal text-[#F3EDE6]">
              Thank you, {submittedFirstName}.
            </h3>
            <p className="text-[#F3EDE6]/85 m-0">
              The care team will reply on WhatsApp or by phone within 1 working
              day{submittedSummary}, to set up your first consultation.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedFirstName(null)}
              className="self-start mt-3 text-[14px] underline text-[#F3EDE6]/75 hover:text-white cursor-pointer"
            >
              Submit another enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[18px]">
            {note && (
              <div className="p-3.5 rounded-[14px] bg-[#E0A526]/20 flex flex-col gap-1">
                <small className="text-[12px] font-semibold tracking-[0.12em] uppercase text-[#F2DA94]">
                  Your note from above
                </small>
                <span className="say text-[18px] leading-[1.4] text-[#F3EDE6]">
                  {note}
                </span>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <span id="hl" className="text-[15px] font-medium">
                What would you like help with?
              </span>
              <div
                id="hchips"
                role="group"
                aria-labelledby="hl"
                className="flex flex-wrap gap-2.5"
              >
                {HELP_TOPICS.map((t) => {
                  const pressed = chosenTopics.includes(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => toggleTopic(t)}
                      className={`min-h-[48px] px-5 rounded-full border text-[16px] leading-none transition-colors cursor-pointer ${
                        pressed
                          ? 'bg-[#F3EDE6] border-[#F3EDE6] text-[#163C2D] font-medium'
                          : 'bg-transparent border-[#F3EDE6]/40 text-[#F3EDE6] hover:border-[#F3EDE6]'
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="fn" className="text-[15px] font-medium">
                Your name
              </label>
              <input
                id="fn"
                name="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setNameErr(false);
                }}
                autoComplete="name"
                required
                aria-invalid={nameErr}
                aria-describedby="fne"
                className={`min-h-[56px] px-[18px] rounded-[16px] border-2 bg-[#F3EDE6] text-[#163C2D] text-[17px] focus:outline-none focus:border-[#3BAA72] ${
                  nameErr ? 'border-[#F2AE9F]' : 'border-transparent'
                }`}
              />
              {nameErr && (
                <span id="fne" className="text-[14px] text-[#F6C2B5]">
                  Please add your name.
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="fp" className="text-[15px] font-medium">
                Phone or WhatsApp
              </label>
              <input
                id="fp"
                name="phone"
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setPhoneErr(false);
                }}
                autoComplete="tel"
                placeholder="+91 98xxx xxxxx"
                required
                aria-invalid={phoneErr}
                aria-describedby="fph fpe"
                className={`min-h-[56px] px-[18px] rounded-[16px] border-2 bg-[#F3EDE6] text-[#163C2D] text-[17px] focus:outline-none focus:border-[#3BAA72] ${
                  phoneErr ? 'border-[#F2AE9F]' : 'border-transparent'
                }`}
              />
              {phoneErr && (
                <span id="fpe" className="text-[14px] text-[#F6C2B5]">
                  Please add a number with country code, like +91.
                </span>
              )}
              <span id="fph" className="text-[14px] text-[#F3EDE6]/70">
                Include the country code. We&rsquo;ll message you on WhatsApp if
                you have it.
              </span>
            </div>

            <div className="pt-1">
              <label className="flex gap-3 items-start text-[14px] leading-[1.5] text-[#F3EDE6]/85 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    setConsentErr(false);
                  }}
                  required
                  aria-invalid={consentErr}
                  className={`flex-none w-[22px] h-[22px] mt-0.5 accent-[#9FD9B5] cursor-pointer ${
                    consentErr ? 'outline outline-2 outline-[#F6B8AA]' : ''
                  }`}
                />
                <span>
                  I agree that Nutrition by Lovneet may use these details,
                  including health information I share, to reply to my enquiry,
                  as set out in the{' '}
                  <Link
                    href="/privacy-policy"
                    className="text-[#9FD9B5] underline underline-offset-2"
                  >
                    Privacy Policy
                  </Link>
                  . If this enquiry is for someone under 18, I am their parent
                  or guardian.
                </span>
              </label>
              {consentErr && (
                <span className="block mt-2 ml-[34px] text-[13px] text-[#F6B8AA]">
                  Please tick the box so we can reply to you.
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="group w-full min-h-[56px] mt-1.5 rounded-full bg-[#F3EDE6] hover:bg-white text-[#163C2D] font-medium text-[17px] inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer disabled:opacity-70"
            >
              <span>
                {submitting ? 'Sending request...' : 'Request a consultation'}
              </span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </button>

            <p className="text-[14px] text-[#F3EDE6]/70 text-center m-0">
              Used only to reply to you. Never shared or sold. To see, correct
              or delete your details, write to{' '}
              <a
                href="mailto:lb@nutritionbylovneet.com"
                className="underline text-[#F3EDE6]"
              >
                lb@nutritionbylovneet.com
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
