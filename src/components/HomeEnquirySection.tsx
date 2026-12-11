'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { PROGRAMS } from '@/data/programs';
import { trackEvent } from '@/lib/analytics';

const HELP_TOPICS = [
  'Weight Loss',
  'Muscle Gain',
  'Better Gut Health',
  'Cardiovascular Health',
  'Hormonal Health',
  'Individual',
  'Mother & Child',
  'Family',
  'Corporate',
  'Get Fit for Wedding',
  ...PROGRAMS.map((p) => p.topic).filter(
    (t) =>
      ![
        'Weight loss',
        'Gut health',
        'Mother & child',
        'Heart health',
      ].includes(t)
  ),
  'Not sure',
];

function EnquiryTopicSync({
  onTopic,
}: {
  onTopic: (topic: string) => void;
}) {
  const searchParams = useSearchParams();
  const topic = searchParams.get('topic') || '';
  useEffect(() => {
    if (topic && HELP_TOPICS.includes(topic)) {
      onTopic(topic);
    }
  }, [topic, onTopic]);
  return null;
}

export const HomeEnquirySection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [chosenTopics, setChosenTopics] = useState<string[]>([]);
  const [badName, setBadName] = useState(false);
  const [badPhone, setBadPhone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [doneFirst, setDoneFirst] = useState<string | null>(null);

  const handleParamTopic = useCallback((t: string) => {
    setChosenTopics([t]);
  }, []);

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string[]>).detail;
      if (Array.isArray(detail) && detail.length > 0) {
        setChosenTopics(detail);
      }
    };
    window.addEventListener('nbl:set-topics', handler);
    return () => window.removeEventListener('nbl:set-topics', handler);
  }, []);

  const toggleTopic = (topic: string) => {
    setChosenTopics((prev) =>
      prev.includes(topic) ? prev.filter((x) => x !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const okN = name.trim().length > 1;
    const okP =
      phone.trim().startsWith('+') && phone.replace(/\D/g, '').length >= 10;

    setBadName(!okN);
    setBadPhone(!okP);
    if (!okN || !okP) return;

    setSubmitting(true);
    const first = name.trim().split(/\s+/)[0];
    try {
      await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: name.trim(),
          email: 'intake@nutritionbylovneet.com',
          replyVia: 'whatsapp',
          whatsappNumber: phone.trim(),
          program: chosenTopics.join(', ') || 'General consultation',
          notes: chosenTopics.length
            ? `Topics selected: ${chosenTopics.join(', ')}`
            : 'Requested consultation via home page',
        }),
      });
      trackEvent('book_consultation', {
        topics: chosenTopics.join(', ') || 'none',
        reply_via: 'whatsapp',
      });
    } catch {
      // Fall through cleanly with UI confirmation
    } finally {
      setSubmitting(false);
      setDoneFirst(first);
    }
  };

  return (
    <section
      id="enquire"
      aria-labelledby="eq"
      className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 pb-16 lg:pb-20"
    >
      <Suspense fallback={null}>
        <EnquiryTopicSync onTopic={handleParamTopic} />
      </Suspense>

      <div className="bg-[#1E5358] text-[#F3EDE6] rounded-[32px] p-7 sm:p-10 lg:p-14 grid grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-8 lg:gap-14">
        {/* Left Explanatory Column */}
        <div>
          <h2
            id="eq"
            className="text-[clamp(32px,3.8vw,50px)] font-light tracking-[-0.025em] leading-[1.08] text-[#F3EDE6]"
          >
            Tell Lovneet <strong className="font-semibold">what&apos;s going on.</strong>
          </h2>
          <p className="text-[clamp(18px,1.5vw,20px)] font-light text-[#F3EDE6]/80 mt-4 max-w-[30em]">
            Online across India and worldwide. We&apos;ll get back to you to set
            up your first consultation.
          </p>

          <ol className="mt-8 flex flex-col gap-[18px] list-none p-0 [counter-reset:n]">
            <li className="grid grid-cols-[36px_1fr] gap-x-3.5 gap-y-0.5 [counter-increment:n] before:content-[counter(n)] before:row-span-2 before:w-9 before:h-9 before:rounded-full before:border-[1.5px] before:border-[#F3EDE6]/40 before:flex before:items-center before:justify-center before:text-[15px] before:font-medium">
              <b className="font-medium text-[#F3EDE6]">
                We reply within 1 working day
              </b>
              <span className="text-[15px] text-[#F3EDE6]/70">
                On WhatsApp or by phone, to understand what&apos;s going on.
              </span>
            </li>
            <li className="grid grid-cols-[36px_1fr] gap-x-3.5 gap-y-0.5 [counter-increment:n] before:content-[counter(n)] before:row-span-2 before:w-9 before:h-9 before:rounded-full before:border-[1.5px] before:border-[#F3EDE6]/40 before:flex before:items-center before:justify-center before:text-[15px] before:font-medium">
              <b className="font-medium text-[#F3EDE6]">You hear what fits</b>
              <span className="text-[15px] text-[#F3EDE6]/70">
                The program, how it works and the fee, before anything is
                booked.
              </span>
            </li>
            <li className="grid grid-cols-[36px_1fr] gap-x-3.5 gap-y-0.5 [counter-increment:n] before:content-[counter(n)] before:row-span-2 before:w-9 before:h-9 before:rounded-full before:border-[1.5px] before:border-[#F3EDE6]/40 before:flex before:items-center before:justify-center before:text-[15px] before:font-medium">
              <b className="font-medium text-[#F3EDE6]">
                Your first consultation
              </b>
              <span className="text-[15px] text-[#F3EDE6]/70">
                With Lovneet, online, at a time that suits you.
              </span>
            </li>
          </ol>

          <p className="mt-6 text-[15px] text-[#F3EDE6]/70">
            Prefer email? Write to{' '}
            <a
              href="mailto:lb@nutritionbylovneet.com"
              className="underline text-[#F3EDE6]"
            >
              lb@nutritionbylovneet.com
            </a>
          </p>
        </div>

        {/* Right Form / Done Panel */}
        {doneFirst ? (
          <div
            role="status"
            tabIndex={-1}
            className="flex flex-col gap-3 justify-center py-4 animate-rise"
          >
            <span
              aria-hidden="true"
              className="w-14 h-14 rounded-full bg-[#2BB5A5] text-[#05201F] flex items-center justify-center"
            >
              <svg viewBox="0 0 20 20" className="w-[26px] h-[26px]">
                <path
                  d="M4 10.5l4 4 8-9"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3 className="text-[28px] font-normal text-[#F3EDE6]">
              Thank you, {doneFirst}.
            </h3>
            <p className="text-[#F3EDE6]/85 m-0">
              The care team will reply on WhatsApp or by phone within 1 working
              day
              {chosenTopics.length
                ? ` about ${chosenTopics.join(', ').toLowerCase()}`
                : ''}
              , to set up your first consultation.
            </p>
            <button
              type="button"
              onClick={() => setDoneFirst(null)}
              className="self-start mt-2 text-[14px] text-[#8FD8CC] underline underline-offset-4 bg-transparent border-0 cursor-pointer"
            >
              Send another enquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-[18px]"
          >
            <div className="flex flex-col gap-2">
              <label htmlFor="fn" className="text-[15px] font-medium text-[#F3EDE6]">
                Your name
              </label>
              <input
                id="fn"
                name="name"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (badName) setBadName(false);
                }}
                aria-invalid={badName ? 'true' : 'false'}
                className={`min-h-[56px] px-[18px] rounded-[16px] border-2 bg-[#F3EDE6] text-[#163F43] text-[17px] focus:outline-none focus:border-[#2BB5A5] ${
                  badName ? 'border-[#F2AE9F]' : 'border-transparent'
                }`}
              />
              {badName && (
                <span className="text-[14px] text-[#F6C2B5]">
                  Please add your name.
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="fp" className="text-[15px] font-medium text-[#F3EDE6]">
                Phone or WhatsApp
              </label>
              <input
                id="fp"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98xxx xxxxx"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (badPhone) setBadPhone(false);
                }}
                aria-invalid={badPhone ? 'true' : 'false'}
                className={`min-h-[56px] px-[18px] rounded-[16px] border-2 bg-[#F3EDE6] text-[#163F43] text-[17px] placeholder:text-[#53686A]/70 focus:outline-none focus:border-[#2BB5A5] ${
                  badPhone ? 'border-[#F2AE9F]' : 'border-transparent'
                }`}
              />
              {badPhone && (
                <span className="text-[14px] text-[#F6C2B5]">
                  Please add a number with country code, like +91.
                </span>
              )}
              <span className="text-[14px] text-[#F3EDE6]/70">
                Include the country code. We&apos;ll message you on WhatsApp if
                you have it.
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-[15px] font-medium text-[#F3EDE6]" id="hl">
                What would you like help with?
              </span>
              <div
                role="group"
                aria-labelledby="hl"
                className="flex flex-wrap gap-2.5"
              >
                {HELP_TOPICS.map((topic) => {
                  const pressed = chosenTopics.includes(topic);
                  return (
                    <button
                      key={topic}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => toggleTopic(topic)}
                      className={`min-h-[48px] px-5 rounded-full border text-[16px] transition-colors cursor-pointer ${
                        pressed
                          ? 'bg-[#F3EDE6] border-[#F3EDE6] text-[#163F43] font-medium'
                          : 'border-[#F3EDE6]/40 bg-transparent text-[#F3EDE6] hover:border-[#F3EDE6]'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="group inline-flex items-center justify-center gap-2.5 min-h-[56px] px-[30px] rounded-full bg-[#F3EDE6] hover:bg-white text-[#163F43] text-[17px] font-medium mt-1.5 w-full transition-all disabled:opacity-60 cursor-pointer"
            >
              <span>
                {submitting ? 'Sending request…' : 'Request a consultation'}
              </span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </button>

            <p className="text-[14px] text-[#F3EDE6]/70 text-center m-0">
              Used only to reply to you. Never shared.
            </p>
          </form>
        )}
      </div>
    </section>
  );
};
