'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  MessageCircle,
  WifiOff,
} from 'lucide-react';
import { PROGRAMS } from '@/data/programs';
import { trackEvent } from '@/lib/analytics';

const DRAFT_KEY = 'nbl_enquire_draft_v1';

const INTAKE_STEPS = [
  {
    num: '1',
    title: 'Share what you need help with',
    detail: 'Tell us your main health focus and any context that matters.',
  },
  {
    num: '2',
    title: 'Our care team replies calmly',
    detail: 'Expect a real human response within 1 business day by Email or WhatsApp.',
  },
  {
    num: '3',
    title: 'Review scope & transparent fees',
    detail: 'Nothing is billed before you understand and agree on your plan.',
  },
  {
    num: '4',
    title: 'Begin at your pace',
    detail: 'Book your first deep clinical listening session online worldwide.',
  },
];

function EnquireParamSync({
  onParams,
}: {
  onParams: (p: { program: string; goal: string; lifestyle: string }) => void;
}) {
  const searchParams = useSearchParams();
  const queryProgram = searchParams.get('program') || '';
  const queryGoal = searchParams.get('goal') || '';
  const queryLifestyle = searchParams.get('lifestyle') || '';

  useEffect(() => {
    onParams({
      program: queryProgram,
      goal: queryGoal,
      lifestyle: queryLifestyle,
    });
  }, [queryProgram, queryGoal, queryLifestyle, onParams]);

  return null;
}

export default function EnquirePage() {
  const [queryProgram, setQueryProgram] = useState('');
  const [queryGoal, setQueryGoal] = useState('');
  const [queryLifestyle, setQueryLifestyle] = useState('');

  const handleParams = React.useCallback(
    (p: { program: string; goal: string; lifestyle: string }) => {
      setQueryProgram(p.program);
      setQueryGoal(p.goal);
      setQueryLifestyle(p.lifestyle);
    },
    []
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [replyVia, setReplyVia] = useState<'email' | 'whatsapp'>('email');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [program, setProgram] = useState(queryProgram || 'unsure');
  const [notes, setNotes] = useState('');
  const [hasRecentReports, setHasRecentReports] = useState(false);
  const [underDoctorCare, setUnderDoctorCare] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'failed'>(
    'idle'
  );
  const [reference, setReference] = useState('');
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    setIsOffline(typeof navigator !== 'undefined' && !navigator.onLine);
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    // Load saved draft first, then apply Care Finder params if supplied
    try {
      const savedRaw = window.localStorage.getItem(DRAFT_KEY);
      if (savedRaw) {
        const draft = JSON.parse(savedRaw);
        if (draft.name) setName(draft.name);
        if (draft.email) setEmail(draft.email);
        if (draft.replyVia) setReplyVia(draft.replyVia);
        if (draft.whatsappNumber) setWhatsappNumber(draft.whatsappNumber);
        if (!queryProgram && draft.program) setProgram(draft.program);
        if (!queryGoal && draft.notes) setNotes(draft.notes);
      }
    } catch {
      // Ignore storage failures
    }

    if (queryProgram) {
      setProgram(queryProgram);
    }
    if (queryGoal || queryLifestyle) {
      const prefill = [
        queryGoal ? `Care Finder goal: ${queryGoal}` : '',
        queryLifestyle ? `Preferences: ${queryLifestyle}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      setNotes(prefill);
    }

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, [queryProgram, queryGoal, queryLifestyle]);

  // Save draft locally on input changes
  useEffect(() => {
    try {
      window.localStorage.setItem(
        DRAFT_KEY,
        JSON.stringify({ name, email, replyVia, whatsappNumber, program, notes })
      );
    } catch {
      // Ignore
    }
  }, [name, email, replyVia, whatsappNumber, program, notes]);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (replyVia === 'whatsapp') {
      const cleaned = whatsappNumber.replace(/\s+/g, '');
      if (!cleaned.startsWith('+') || cleaned.replace(/\D/g, '').length < 9) {
        next.whatsappNumber =
          'Include country code, e.g. +91 98110 00000 or +44 7700 900077.';
      }
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: name.trim(),
          email: email.trim(),
          replyVia,
          whatsappNumber:
            replyVia === 'whatsapp' ? whatsappNumber.trim() : undefined,
          program,
          notes: notes.trim(),
          hasRecentReports,
          underDoctorCare,
        }),
      });

      const body = await res.json();
      if (!res.ok || !body.success) {
        setStatus('failed');
        return;
      }

      setReference(body.bookingReference || '');
      try {
        window.localStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore
      }
      trackEvent('book_consultation', {
        program: program || 'unsure',
        reply_via: replyVia,
      });
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="relative isolate hero-glow py-12 sm:py-16">
      <Suspense fallback={null}>
        <EnquireParamSync onParams={handleParams} />
      </Suspense>
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Offline Draft Alert */}
        {isOffline && (
          <div
            role="status"
            className="mb-8 rounded-2xl bg-[var(--sunk)] border border-[var(--gold)]/50 p-4 flex items-center gap-3 text-sm text-[var(--ink)]"
          >
            <WifiOff className="w-5 h-5 text-[var(--goldK)] shrink-0" />
            <span>
              You&apos;re offline. Your form is saved on this device and won&apos;t
              be lost.
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Explanation & Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <div className="space-y-3 hidden lg:block">
              <p className="kick">Enquire</p>
              <h1 className="text-[clamp(34px,4.2vw,52px)] font-light tracking-[-0.025em] text-[var(--ink)] leading-[1.06]">
                No forms to pay,{' '}
                <strong className="font-semibold text-[var(--pri)]">
                  no slots to pick.
                </strong>
              </h1>
              <p className="text-base text-[var(--mut)] font-light leading-relaxed">
                Start with a calm note. Lovneet&apos;s care team reads every
                enquiry personally and writes back within one business day.
              </p>
            </div>

            {/* Desktop 4 Numbered Steps */}
            <div className="hidden lg:block space-y-3 pt-2">
              {INTAKE_STEPS.map((s) => (
                <div
                  key={s.num}
                  className="rounded-2xl bg-[var(--surf)] border border-[var(--line)] p-4 flex items-start gap-3.5"
                >
                  <span className="w-7 h-7 rounded-full bg-[var(--careT)] border border-[var(--line)] text-[var(--pri)] text-xs font-semibold flex items-center justify-center shrink-0">
                    {s.num}
                  </span>
                  <div>
                    <p className="text-base font-medium text-[var(--ink)]">
                      {s.title}
                    </p>
                    <p className="text-xs text-[var(--mut)] font-light mt-0.5">
                      {s.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Collapsible Accordion */}
            <details className="lg:hidden rounded-2xl bg-[var(--surf)] border border-[var(--line)] p-4">
              <summary className="cursor-pointer list-none flex items-center justify-between text-sm font-medium text-[var(--ink)]">
                <span>What happens after you send</span>
                <ChevronDown className="w-4 h-4 text-[var(--pri)]" />
              </summary>
              <div className="pt-3 space-y-2.5 border-t border-[var(--line)] mt-3">
                {INTAKE_STEPS.map((s) => (
                  <p key={s.num} className="text-xs text-[var(--mut)]">
                    <strong className="text-[var(--ink)]">
                      {s.num} · {s.title}:
                    </strong>{' '}
                    {s.detail}
                  </p>
                ))}
              </div>
            </details>

            {/* Direct WhatsApp + Email Options */}
            <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 space-y-3">
              <p className="kick text-[10px] m-0">Prefer direct contact?</p>
              <div className="flex flex-col gap-2.5">
                <a
                  href="https://wa.me/919811000000?text=Hello%20Nutrition%20by%20Lovneet%2C%20I%20would%20like%20to%20request%20a%20consultation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp the care team</span>
                </a>
                <a
                  href="mailto:lb@nutritionbylovneet.com"
                  className="w-full py-3 px-4 rounded-full bg-[var(--sunk)] border border-[var(--line)] text-[var(--ink)] text-xs sm:text-sm inline-flex items-center justify-center gap-2 hover:border-[var(--pri)] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--pri)]" />
                  <span>Email lb@nutritionbylovneet.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Conversational Form / Confirmation / Send Failed */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            {/* Mobile Compact Header so form starts above fold */}
            <div className="lg:hidden space-y-2 mb-6">
              <p className="kick">Enquire</p>
              <h1 className="text-3xl font-light text-[var(--ink)]">
                No forms to pay, <strong className="font-semibold">no slots to pick.</strong>
              </h1>
            </div>

            {status === 'sent' ? (
              <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--pri)]/50 p-7 sm:p-10 space-y-6 animate-fadeIn">
                <div className="flex items-center gap-3 text-[var(--pri)]">
                  <CheckCircle2 className="w-8 h-8 shrink-0" />
                  <div>
                    <p className="kick text-[10px] m-0">
                      Request Received {reference ? `· ${reference}` : ''}
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-light text-[var(--ink)]">
                      Thank you, <strong className="font-semibold">{name}.</strong>
                    </h2>
                  </div>
                </div>

                <p className="text-base text-[var(--mut)] font-light leading-relaxed">
                  Your note is with Lovneet&apos;s care team. We will reply via{' '}
                  <strong className="font-medium text-[var(--ink)]">
                    {replyVia === 'whatsapp'
                      ? `WhatsApp (${whatsappNumber})`
                      : `Email (${email})`}
                  </strong>{' '}
                  within one business day.
                </p>

                <div className="rounded-2xl bg-[var(--sunk)] border border-[var(--line)] p-5 space-y-2.5">
                  <p className="kick text-[10px] m-0">What happens next</p>
                  <ul className="space-y-1.5 text-sm text-[var(--mut)] font-light">
                    <li>1. A senior clinician reads what you shared.</li>
                    <li>
                      2. We send tailored program scope and transparent fee
                      details.
                    </li>
                    <li>
                      3. You choose a consultation slot only once everything
                      feels clear.
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/health-hubs"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-sm font-medium transition-colors"
                  >
                    <span>Explore condition guides while you wait</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="px-5 py-3 rounded-full border border-[var(--line)] text-sm text-[var(--ink)] hover:border-[var(--pri)] cursor-pointer transition-colors"
                  >
                    Send another note
                  </button>
                </div>
              </div>
            ) : status === 'failed' ? (
              <div
                role="alert"
                className="rounded-[24px] bg-[var(--surf)] border border-red-400/50 p-7 sm:p-10 space-y-5 animate-fadeIn"
              >
                <div className="flex items-start gap-3 text-red-300">
                  <AlertCircle className="w-6 h-6 shrink-0 mt-0.5" />
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-medium text-[var(--ink)]">
                      We couldn&apos;t send that right now.
                    </h2>
                    <p className="text-sm text-[var(--mut)] mt-1">
                      Nothing you typed was lost. You can retry below or reach us
                      instantly via WhatsApp or email.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="px-6 py-3 rounded-full bg-[var(--pri)] text-[var(--on)] text-sm font-medium cursor-pointer"
                  >
                    Try again
                  </button>
                  <a
                    href="https://wa.me/919811000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 rounded-full border border-[var(--pri)] text-[var(--pri)] text-sm font-medium"
                  >
                    WhatsApp care team
                  </a>
                  <a
                    href="mailto:lb@nutritionbylovneet.com"
                    className="px-6 py-3 rounded-full border border-[var(--line)] text-[var(--ink)] text-sm"
                  >
                    Email lb@nutritionbylovneet.com
                  </a>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[28px] bg-[var(--surf)] border border-[var(--line)] p-6 sm:p-9 space-y-5"
              >
                {errorCount > 0 && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-[#3D1B1A] border border-red-400/50 px-4 py-3 text-sm text-red-200 flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>
                      Please check {errorCount}{' '}
                      {errorCount === 1 ? 'field' : 'fields'} below.
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="enq-name"
                      className="text-xs font-medium text-[var(--ink)]"
                    >
                      Your name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ananya Sharma"
                      className={`w-full rounded-2xl border px-4 py-3 text-sm bg-[var(--sunk)] text-[var(--ink)] placeholder:text-[var(--mut)]/60 focus:outline-none focus:border-[var(--pri)] ${
                        errors.name ? 'border-red-400' : 'border-[var(--line)]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-300">{errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="enq-email"
                      className="text-xs font-medium text-[var(--ink)]"
                    >
                      Email *
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full rounded-2xl border px-4 py-3 text-sm bg-[var(--sunk)] text-[var(--ink)] placeholder:text-[var(--mut)]/60 focus:outline-none focus:border-[var(--pri)] ${
                        errors.email ? 'border-red-400' : 'border-[var(--line)]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-300">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Reply channel toggle */}
                <div className="space-y-2">
                  <span className="text-xs font-medium text-[var(--ink)] block">
                    How should we reply?
                  </span>
                  <div className="inline-flex rounded-full border border-[var(--line)] p-1 bg-[var(--sunk)]">
                    <button
                      type="button"
                      onClick={() => setReplyVia('email')}
                      className={`px-5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        replyVia === 'email'
                          ? 'bg-[var(--pri)] text-[var(--on)]'
                          : 'text-[var(--ink)]'
                      }`}
                    >
                      Email
                    </button>
                    <button
                      type="button"
                      onClick={() => setReplyVia('whatsapp')}
                      className={`px-5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        replyVia === 'whatsapp'
                          ? 'bg-[var(--pri)] text-[var(--on)]'
                          : 'text-[var(--ink)]'
                      }`}
                    >
                      WhatsApp
                    </button>
                  </div>
                </div>

                {replyVia === 'whatsapp' && (
                  <div className="space-y-1.5 animate-fadeIn">
                    <label
                      htmlFor="enq-whatsapp"
                      className="text-xs font-medium text-[var(--ink)]"
                    >
                      WhatsApp number (with country code) *
                    </label>
                    <input
                      id="enq-whatsapp"
                      type="tel"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="+91 98110 00000"
                      className={`w-full rounded-2xl border px-4 py-3 text-sm bg-[var(--sunk)] text-[var(--ink)] placeholder:text-[var(--mut)]/60 focus:outline-none focus:border-[var(--pri)] ${
                        errors.whatsappNumber
                          ? 'border-red-400'
                          : 'border-[var(--line)]'
                      }`}
                    />
                    {errors.whatsappNumber && (
                      <p className="text-xs text-red-300">
                        {errors.whatsappNumber}
                      </p>
                    )}
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="enq-program"
                    className="text-xs font-medium text-[var(--ink)]"
                  >
                    What would you like help with?
                  </label>
                  <select
                    id="enq-program"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className="w-full rounded-2xl border border-[var(--line)] px-4 py-3 text-sm bg-[var(--sunk)] text-[var(--ink)] focus:outline-none focus:border-[var(--pri)]"
                  >
                    <option value="unsure">
                      Not sure yet — help me decide
                    </option>
                    {PROGRAMS.map((p) => (
                      <option key={p.slug} value={p.slug}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="enq-notes"
                    className="text-xs font-medium text-[var(--ink)]"
                  >
                    Anything you&apos;d like us to know? (optional)
                  </label>
                  <textarea
                    id="enq-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Symptoms, goals, diet style, or time zone..."
                    className="w-full rounded-2xl border border-[var(--line)] px-4 py-3 text-sm bg-[var(--sunk)] text-[var(--ink)] placeholder:text-[var(--mut)]/60 focus:outline-none focus:border-[var(--pri)]"
                  />
                </div>

                <div className="space-y-2.5 pt-1">
                  <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-[var(--mut)]">
                    <input
                      type="checkbox"
                      checked={hasRecentReports}
                      onChange={(e) => setHasRecentReports(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[#3FB97A]"
                    />
                    <span>I have recent health or blood reports I can share</span>
                  </label>

                  <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-[var(--mut)]">
                    <input
                      type="checkbox"
                      checked={underDoctorCare}
                      onChange={(e) => setUnderDoctorCare(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[#3FB97A]"
                    />
                    <span>
                      I am currently under a doctor&apos;s care or medication
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-4 px-6 rounded-full bg-[var(--pri)] text-[var(--on)] text-sm font-medium hover:bg-[var(--priH)] disabled:opacity-60 transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>
                    {status === 'submitting'
                      ? 'Sending…'
                      : 'Send consultation request'}
                  </span>
                  {status !== 'submitting' && (
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
