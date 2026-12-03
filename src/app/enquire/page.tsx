'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
import { PROGRAMS, getProgramBySlug } from '@/data/programs';
import { trackEvent } from '@/lib/analytics';

const TIME_SLOTS = ['10:00 AM', '11:30 AM', '02:00 PM', '04:00 PM', '06:00 PM'];

function EnquireFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const paramProgram = searchParams.get('program') || '';
  const paramGoal = searchParams.get('goal') || '';
  const paramDiet = searchParams.get('diet') || '';
  const paramChallenge = searchParams.get('challenge') || '';
  const paramHub = searchParams.get('hub') || '';

  const matchedProg = paramProgram ? getProgramBySlug(paramProgram) : undefined;

  const [programSlug, setProgramSlug] = useState(
    matchedProg?.slug || PROGRAMS[0].slug
  );
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('Tomorrow');
  const [timeSlot, setTimeSlot] = useState('11:30 AM');
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [notes, setNotes] = useState('');
  const [whatsAppAlert, setWhatsAppAlert] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (matchedProg) {
      setProgramSlug(matchedProg.slug);
    }
    const prefilledParts = [
      paramGoal ? `Goal: ${paramGoal}` : '',
      paramDiet ? `Diet: ${paramDiet}` : '',
      paramChallenge ? `Challenge: ${paramChallenge}` : '',
      paramHub ? `Health Hub: ${paramHub}` : '',
    ].filter(Boolean);

    if (prefilledParts.length > 0) {
      setNotes(prefilledParts.join(' | '));
    }
  }, [matchedProg, paramGoal, paramDiet, paramChallenge, paramHub]);

  const activeProgram = getProgramBySlug(programSlug) || PROGRAMS[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dietitianName: 'Lovneet Batra & Clinical Care Team',
          consultationType: `1:1 Enquiry — ${activeProgram.title}`,
          date: preferredDate,
          timeSlot,
          clientName,
          email,
          phone,
          currency,
          paymentGateway: currency === 'INR' ? 'razorpay' : 'stripe',
          sendWhatsAppAlert: whatsAppAlert,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit enquiry. Please check required fields.');
      }

      trackEvent('book_consultation', {
        program: activeProgram.slug,
        currency,
      });

      router.push(
        `/enquire/thank-you?ref=${encodeURIComponent(
          data.bookingReference
        )}&program=${encodeURIComponent(activeProgram.title)}&name=${encodeURIComponent(
          clientName
        )}`
      );
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to submit enquiry right now.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Form */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EAE4D7] shadow-soft p-6 sm:p-10 space-y-6">
        {(paramGoal || paramDiet || paramProgram) && (
          <div className="bg-[#F2EFE6] border border-[#DFD9C9] rounded-2xl p-4 flex items-start gap-3 text-xs text-[#233F16]">
            <Sparkles className="w-4 h-4 text-[#616B47] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold">Prefilled from your selection</p>
              <p className="text-[#5E6459] mt-0.5">
                Program: <span className="font-semibold text-[#2C3026]">{activeProgram.title}</span>
                {paramDiet ? ` • ${paramDiet}` : ''}
              </p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="enq-program" className="block text-xs font-semibold text-[#2C3026] mb-1.5">
              Program of Interest
            </label>
            <select
              id="enq-program"
              value={programSlug}
              onChange={(e) => setProgramSlug(e.target.value)}
              className="w-full px-4 py-3 text-xs rounded-xl border border-[#D2CCBC] bg-[#FBF9F4] text-[#2C3026] font-medium focus:outline-none focus:ring-2 focus:ring-[#233F16]"
            >
              {PROGRAMS.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.title} ({p.shortLabel})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="enq-name" className="block text-xs font-semibold text-[#2C3026] mb-1.5">
                Full Name *
              </label>
              <input
                id="enq-name"
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-4 py-3 text-xs rounded-xl border border-[#D2CCBC] bg-[#FBF9F4] focus:outline-none focus:ring-2 focus:ring-[#233F16]"
              />
            </div>
            <div>
              <label htmlFor="enq-email" className="block text-xs font-semibold text-[#2C3026] mb-1.5">
                Email Address *
              </label>
              <input
                id="enq-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 text-xs rounded-xl border border-[#D2CCBC] bg-[#FBF9F4] focus:outline-none focus:ring-2 focus:ring-[#233F16]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="enq-phone" className="block text-xs font-semibold text-[#2C3026] mb-1.5">
                WhatsApp / Phone Number *
              </label>
              <input
                id="enq-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-3 text-xs rounded-xl border border-[#D2CCBC] bg-[#FBF9F4] focus:outline-none focus:ring-2 focus:ring-[#233F16]"
              />
            </div>

            <div>
              <label htmlFor="enq-date" className="block text-xs font-semibold text-[#2C3026] mb-1.5">
                Preferred Call Window
              </label>
              <div className="grid grid-cols-2 gap-2">
                <select
                  id="enq-date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="px-3 py-3 text-xs rounded-xl border border-[#D2CCBC] bg-[#FBF9F4] focus:outline-none focus:ring-2 focus:ring-[#233F16]"
                >
                  <option value="Today">Today</option>
                  <option value="Tomorrow">Tomorrow</option>
                  <option value="This Week">This Week</option>
                  <option value="Next Week">Next Week</option>
                </select>
                <select
                  aria-label="Preferred time slot"
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="px-3 py-3 text-xs rounded-xl border border-[#D2CCBC] bg-[#FBF9F4] focus:outline-none focus:ring-2 focus:ring-[#233F16]"
                >
                  {TIME_SLOTS.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="enq-notes" className="block text-xs font-semibold text-[#2C3026] mb-1.5">
              Health Goals, Lifestyle or Questions
            </label>
            <textarea
              id="enq-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share any symptoms, routine notes, or preferred consultation time..."
              className="w-full px-4 py-3 text-xs rounded-xl border border-[#D2CCBC] bg-[#FBF9F4] focus:outline-none focus:ring-2 focus:ring-[#233F16]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#F2EFE6] rounded-2xl p-3.5 text-xs">
            <span className="font-semibold text-[#2C3026]">Preferred Currency:</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setCurrency('INR')}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                  currency === 'INR' ? 'bg-[#233F16] text-white' : 'bg-white text-[#5E6459]'
                }`}
              >
                INR (&#8377;)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                  currency === 'USD' ? 'bg-[#233F16] text-white' : 'bg-white text-[#5E6459]'
                }`}
              >
                USD ($)
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2.5 text-xs text-[#5E6459] cursor-pointer">
            <input
              type="checkbox"
              checked={whatsAppAlert}
              onChange={(e) => setWhatsAppAlert(e.target.checked)}
              className="rounded text-[#233F16] focus:ring-[#233F16]"
            />
            <span>Send instant WhatsApp consultation confirmation &amp; reminders</span>
          </label>

          {errorMsg && (
            <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
              {errorMsg}
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-[11px] text-[#616B47] inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              100% Confidential Care Intake
            </span>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-all inline-flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Calendar className="w-3.5 h-3.5 text-[#A4BD8F]" aria-hidden="true" />
              <span>{isSubmitting ? 'Submitting...' : 'Submit Enquiry & Book'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>

      {/* Right: Video Preview + WhatsApp + Email Channels */}
      <aside className="lg:col-span-5 space-y-5">
        {/* Consultation Video Preview */}
        <div className="bg-[#233F16] text-white rounded-3xl p-5 space-y-4 shadow-lift">
          <div className="relative rounded-2xl overflow-hidden aspect-[16/10] bg-black border border-[#456235]">
            <video
              autoPlay
              loop
              muted
              playsInline
              controls
              className="w-full h-full object-cover object-top"
            >
              <source src="/videos/consultation-app-loop.mp4" type="video/mp4" />
            </video>
            <div className="absolute top-3 left-3 bg-[#233F16]/85 px-2.5 py-1 rounded-full text-[10px] font-medium inline-flex items-center gap-1.5 pointer-events-none">
              <Video className="w-3 h-3 text-[#A4BD8F]" aria-hidden="true" />
              <span>Inside Your 1:1 Consultation</span>
            </div>
          </div>
          <div className="space-y-1 px-1">
            <h2 className="font-serif text-xl text-white">Calm, personal, science-led.</h2>
            <p className="text-xs text-[#D5DEC9] leading-relaxed">
              Your first call reviews your lifestyle, blood markers, and food preferences so your roadmap feels realistic from Day 1.
            </p>
          </div>
        </div>

        {/* Direct WhatsApp Card */}
        <div className="bg-white rounded-2xl border border-[#EAE4D7] p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#616B47] font-semibold">
              WhatsApp Care Desk
            </p>
            <p className="font-serif text-lg text-[#2C3026]">Prefer to chat directly?</p>
            <p className="text-xs text-[#5E6459]">Quick answers on program suitability &amp; slots.</p>
          </div>
          <a
            href="https://wa.me/919811000000?text=Hello%20Nutrition%20by%20Lovneet%2C%20I%20would%20like%20to%20enquire."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-4 py-2.5 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] inline-flex items-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Direct Email Card */}
        <div className="bg-[#F2EFE6] rounded-2xl border border-[#E5E0D3] p-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.16em] text-[#616B47] font-semibold">
              Email Us
            </p>
            <a
              href="mailto:hello@nutritionbylovneet.com"
              className="font-serif text-lg text-[#2C3026] hover:underline block"
            >
              hello@nutritionbylovneet.com
            </a>
            <p className="text-xs text-[#5E6459]">Response within 1 business day.</p>
          </div>
          <Mail className="w-5 h-5 text-[#616B47] shrink-0" aria-hidden="true" />
        </div>

        <p className="text-[11px] text-center text-[#7A8073]">
          Still deciding?{' '}
          <Link href="/care-finder" className="text-[#233F16] font-semibold underline">
            Try the 3-tap Care Finder
          </Link>
        </p>
      </aside>
    </div>
  );
}

export default function EnquirePage() {
  return (
    <div className="bg-[#FBF9F4] py-12 lg:py-16">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            Enquire &bull; A Private First Step
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
            Begin with clarity, <span className="italic text-[#616B47]">not pressure.</span>
          </h1>
          <p className="text-sm text-[#5E6459]">
            Submit your enquiry below, message us on WhatsApp, or write to our care team directly.
          </p>
        </div>

        <Suspense fallback={<div className="py-12 text-center text-xs text-[#7A8073]">Loading enquiry form...</div>}>
          <EnquireFormContent />
        </Suspense>
      </div>
    </div>
  );
}
