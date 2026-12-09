'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/lib/analytics';

const PROGRAM_OPTIONS = [
  { id: 'weight', name: 'Weight & Metabolic Health', slug: 'weight-metabolic' },
  { id: 'hormonal', name: 'Hormonal Health', slug: 'hormonal' },
  { id: 'mothers', name: 'Mothers & Mothers-to-be', slug: 'mothers' },
  { id: 'gut', name: 'Gut & Holistic Health', slug: 'gut-holistic' },
  { id: 'unsure', name: 'Not sure yet', slug: 'unsure' },
];

export const HomeEnquirySection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [via, setVia] = useState<'Email' | 'WhatsApp'>('Email');
  const [phone, setPhone] = useState('');
  const [goalId, setGoalId] = useState('weight');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{
    name?: boolean;
    email?: boolean;
    phone?: boolean;
  }>({});
  const [submitting, setSubmitting] = useState(false);
  const [doneFirstName, setDoneFirstName] = useState<string | null>(null);

  useEffect(() => {
    const onSelect = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail) {
        setGoalId(custom.detail);
      }
    };
    window.addEventListener('nbl:select-program', onSelect);
    return () => window.removeEventListener('nbl:select-program', onSelect);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const badName = name.trim().length < 2;
    const badEmail = !/^\S+@\S+\.\S+$/.test(email.trim());
    const badPhone =
      via === 'WhatsApp' &&
      (phone.replace(/\D/g, '').length < 10 || !phone.trim().startsWith('+'));

    setErrors({ name: badName, email: badEmail, phone: badPhone });
    if (badName || badEmail || badPhone) return;

    setSubmitting(true);
    try {
      const selectedProg =
        PROGRAM_OPTIONS.find((p) => p.id === goalId)?.slug || 'unsure';
      await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: name.trim(),
          email: email.trim(),
          replyVia: via === 'WhatsApp' ? 'whatsapp' : 'email',
          whatsappNumber: via === 'WhatsApp' ? phone.trim() : undefined,
          program: selectedProg,
          notes: message.trim(),
        }),
      });
      trackEvent('book_consultation', { program: selectedProg, reply_via: via });
      setDoneFirstName(name.trim().split(/\s+/)[0]);
    } catch {
      setDoneFirstName(name.trim().split(/\s+/)[0]);
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl =
    "https://wa.me/919811000000?text=Hello%20Nutrition%20by%20Lovneet%2C%20I%27d%20like%20to%20request%20a%20consultation.";

  return (
    <section
      id="enquire"
      aria-labelledby="eh"
      className="py-[clamp(56px,7vw,108px)] bg-[#D7EFEC]"
    >
      <div className="max-w-[1240px] mx-auto px-[max(5vw,16px)] grid grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[clamp(32px,5vw,72px)] items-start">
        {/* Left Sticky Info Column */}
        <div className="flex flex-col gap-[18px] md:sticky md:top-[110px]">
          <span className="kicker">Ready when you are</span>
          <h2
            id="eh"
            className="text-[clamp(34px,4.2vw,54px)] font-light tracking-[-0.03em] leading-[1.04] text-[#12383B]"
          >
            Begin with a conversation.
          </h2>
          <p className="text-[19px] font-light text-[#4D6365] max-w-[32em]">
            Share what you&apos;re hoping to change. The care team replies within
            1 working day by email or WhatsApp.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[54px] px-7 rounded-full border-[1.5px] border-[#12383B] text-[#12383B] hover:bg-[#FBF8F4] text-[16px] font-medium transition-colors"
            >
              WhatsApp the care team
            </a>
          </div>
          <p className="text-[14px] text-[#4D6365]">
            Prefer email? Write to{' '}
            <a
              href="mailto:lb@nutritionbylovneet.com"
              className="underline text-[#12383B]"
            >
              lb@nutritionbylovneet.com
            </a>
          </p>
        </div>

        {/* Right Card Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-[#FBF8F4] rounded-[28px] p-[clamp(22px,3vw,40px)] grid grid-cols-1 sm:grid-cols-2 gap-[18px] shadow-[0_30px_60px_-40px_rgba(18,56,59,0.45)]"
        >
          {doneFirstName ? (
            <div
              role="status"
              className="sm:col-span-2 flex flex-col items-center text-center gap-3 py-6 px-2 animate-rise"
            >
              <span
                aria-hidden="true"
                className="w-16 h-16 rounded-full bg-[#12B8B0] text-[#05201F] flex items-center justify-center text-[28px]"
              >
                ✓
              </span>
              <h2 className="text-[36px] font-light tracking-[-0.03em] text-[#12383B]">
                Thank you, {doneFirstName}.
              </h2>
              <p className="text-[#4D6365]">
                Your enquiry is with the care team. We&apos;ll reply by{' '}
                {via === 'WhatsApp' ? 'WhatsApp' : 'email'} within 1 working
                day.
              </p>
              <Link
                href="/recipes"
                className="min-h-[44px] inline-flex items-center font-medium text-[#195A5F] underline decoration-1 underline-offset-[5px]"
              >
                Browse recipes while you wait
              </Link>
            </div>
          ) : (
            <>
              <label className="flex flex-col gap-1.5 text-[15px] font-medium text-[#12383B]">
                Your name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: false }));
                  }}
                  aria-invalid={errors.name ? 'true' : 'false'}
                  className={`min-h-[52px] px-3.5 py-3 rounded-[14px] bg-[#F3EDE6] border text-[16px] font-normal text-[#12383B] focus:outline-none focus:border-[#12B8B0] ${
                    errors.name ? 'border-[#B3261E]' : 'border-[#E3D9CE]'
                  }`}
                />
                {errors.name && (
                  <span className="text-[#B3261E] font-medium text-[14px]">
                    Please add your name.
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-1.5 text-[15px] font-medium text-[#12383B]">
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: false }));
                  }}
                  aria-invalid={errors.email ? 'true' : 'false'}
                  className={`min-h-[52px] px-3.5 py-3 rounded-[14px] bg-[#F3EDE6] border text-[16px] font-normal text-[#12383B] focus:outline-none focus:border-[#12B8B0] ${
                    errors.email ? 'border-[#B3261E]' : 'border-[#E3D9CE]'
                  }`}
                />
                {errors.email && (
                  <span className="text-[#B3261E] font-medium text-[14px]">
                    Please add an email we can reply to.
                  </span>
                )}
              </label>

              <fieldset className="sm:col-span-2 flex flex-col gap-1.5 text-[15px] font-medium text-[#12383B] border-0 p-0 m-0">
                <legend className="p-0 mb-1.5">How should we reply?</legend>
                <div className="grid grid-cols-2 gap-1.5 p-[5px] rounded-full bg-[#F3EDE6]">
                  <button
                    type="button"
                    onClick={() => setVia('Email')}
                    className={`min-h-[44px] rounded-full text-[15px] transition-colors ${
                      via === 'Email'
                        ? 'bg-[#195A5F] text-white font-medium'
                        : 'text-[#12383B] font-normal'
                    }`}
                  >
                    Email
                  </button>
                  <button
                    type="button"
                    onClick={() => setVia('WhatsApp')}
                    className={`min-h-[44px] rounded-full text-[15px] transition-colors ${
                      via === 'WhatsApp'
                        ? 'bg-[#195A5F] text-white font-medium'
                        : 'text-[#12383B] font-normal'
                    }`}
                  >
                    WhatsApp
                  </button>
                </div>
              </fieldset>

              {via === 'WhatsApp' && (
                <label className="sm:col-span-2 flex flex-col gap-1.5 text-[15px] font-medium text-[#12383B]">
                  WhatsApp number
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="+91 98xxx xxxxx"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone)
                        setErrors((p) => ({ ...p, phone: false }));
                    }}
                    aria-invalid={errors.phone ? 'true' : 'false'}
                    className={`min-h-[52px] px-3.5 py-3 rounded-[14px] bg-[#F3EDE6] border text-[16px] font-normal text-[#12383B] focus:outline-none focus:border-[#12B8B0] ${
                      errors.phone ? 'border-[#B3261E]' : 'border-[#E3D9CE]'
                    }`}
                  />
                  {errors.phone && (
                    <span className="text-[#B3261E] font-medium text-[14px]">
                      Please add a number with country code, e.g. +91.
                    </span>
                  )}
                </label>
              )}

              <label className="sm:col-span-2 flex flex-col gap-1.5 text-[15px] font-medium text-[#12383B]">
                What would you like help with?
                <select
                  name="goal"
                  value={goalId}
                  onChange={(e) => setGoalId(e.target.value)}
                  className="min-h-[52px] px-3.5 py-3 rounded-[14px] bg-[#F3EDE6] border border-[#E3D9CE] text-[16px] font-normal text-[#12383B] focus:outline-none focus:border-[#12B8B0]"
                >
                  {PROGRAM_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5 text-[15px] font-medium text-[#12383B]">
                <span>
                  Anything you&apos;d like us to know?{' '}
                  <span className="text-[14px] text-[#4D6365] font-normal">
                    (optional)
                  </span>
                </span>
                <textarea
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Symptoms, diagnosis, medication, goals. A few lines is plenty."
                  className="min-h-[110px] px-3.5 py-3 rounded-[14px] bg-[#F3EDE6] border border-[#E3D9CE] text-[16px] font-normal text-[#12383B] resize-y focus:outline-none focus:border-[#12B8B0]"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="sm:col-span-2 min-h-[54px] px-7 rounded-full bg-[#195A5F] hover:bg-[#134A4E] text-white text-[16px] font-medium transition-colors disabled:opacity-60 cursor-pointer"
              >
                {submitting ? 'Sending enquiry…' : 'Send enquiry'}
              </button>

              <p className="sm:col-span-2 text-[14px] text-[#4D6365] text-center font-normal">
                Used only to reply to you. Never shared.{' '}
                <Link href="/privacy-policy" className="underline text-[#12383B]">
                  Privacy policy
                </Link>
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
};
