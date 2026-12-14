'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Check, ArrowRight, Loader2, Award, Calendar } from 'lucide-react';
import { PROGRAMS } from '@/data/programs';
import { BookingModal } from '@/components/BookingModal';
import { trackEvent } from '@/lib/analytics';

const GOALS = [
  { id: 'weight', title: 'Sustainable Weight Loss', desc: 'Shed stubborn fat without starving' },
  { id: 'pcos', title: 'PCOS & Hormonal Balance', desc: 'Fix cycle irregularity, insulin & cortisol' },
  { id: 'maternal', title: 'Mothers & Mothers-to-Be', desc: 'Preconception, pregnancy & lactation' },
  { id: 'kids', title: 'Kids Nutrition & Picky Eating', desc: 'Healthy growth & peaceful family meals' },
  { id: 'skin', title: 'Glowing Skin & Hair Health', desc: 'Target acne, hair thinning & collagen' },
  { id: 'gut', title: 'Gut Microbiome & Bloating', desc: 'Heal leaky gut, acid reflux & low energy' },
];

const DIET_TYPES = [
  { id: 'veg', title: 'Vegetarian', desc: 'Plant-based with dairy & honey' },
  { id: 'vegan', title: '100% Vegan', desc: 'Pure plant-based whole foods' },
  { id: 'nonveg', title: 'Non-Vegetarian', desc: 'Includes poultry, fish & eggs' },
  { id: 'eggetarian', title: 'Eggetarian', desc: 'Vegetarian plus eggs' },
  { id: 'jain', title: 'Jain / Satvic', desc: 'No root vegetables, purely mindful' },
];

const SYMPTOMS = [
  'Frequent bloating or acid reflux after meals',
  'Afternoon 3 PM energy slumps & brain fog',
  'Stubborn visceral belly fat that won’t budge',
  'Irregular periods, PMS, or hormonal acne',
  'Hair fall, thinning, or brittle nails',
  'Intense sugar cravings in the evening',
  'Poor sleep quality or waking unrefreshed',
  'Sluggish metabolism or constipation',
];

export default function QuizPage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [selectedDiet, setSelectedDiet] = useState<string>('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [bookingOpen, setBookingOpen] = useState(false);

  const toggleSymptom = (sym: string) => {
    if (selectedSymptoms.includes(sym)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== sym));
    } else {
      setSelectedSymptoms([...selectedSymptoms, sym]);
    }
  };

  const handleSubmitQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStep(5);

    try {
      const response = await fetch('/api/quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal: selectedGoal,
          dietType: selectedDiet,
          symptoms: selectedSymptoms,
          name,
          email,
          phone,
        }),
      });

      const resData = await response.json();
      if (!response.ok) {
        throw new Error(resData.error || 'Could not evaluate quiz');
      }
      trackEvent('quiz_completed', { goal: selectedGoal, diet: selectedDiet });
      setTimeout(() => {
        setResult(resData);
        setLoading(false);
        setStep(6);
      }, 900);
    } catch (err) {
      console.error(err);
      setLoading(false);
      setStep(4);
    }
  };

  const matchedProgram = PROGRAMS.find((p) => p.id === result?.recommendation?.programId) || PROGRAMS[0];

  return (
    <div className="relative isolate hero-glow min-h-[85vh] flex flex-col items-center justify-center p-4 sm:p-8">
      {/* Top Brand Link */}
      <div className="relative z-10 w-full max-w-2xl flex items-center justify-between pb-6">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--pri)] hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to Nutrition by Lovneet
        </Link>
        <span className="kick text-[11px] m-0">Diagnostic Engine</span>
      </div>

      <div className="relative z-10 w-full max-w-2xl bg-[var(--surf)] rounded-[28px] border border-[var(--line)] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-[var(--form)] border-b border-[var(--line)] text-[var(--ink)] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[var(--pri)]" />
            <h1 className="font-medium text-base sm:text-lg m-0">
              Clinical Health &amp; Nutrition Diagnostic
            </h1>
          </div>
          {step <= 4 && (
            <span className="text-xs text-[var(--kick)]">Step {step} of 4</span>
          )}
        </div>

        {/* Progress Bar */}
        {step <= 4 && (
          <div className="w-full bg-[var(--sunk)] h-1.5 overflow-hidden">
            <div
              className="bg-[var(--pri)] h-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-light text-[var(--ink)]">
                1. What is your <strong className="font-semibold">primary health goal?</strong>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {GOALS.map((g) => {
                  const isSelected = selectedGoal === g.title;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setSelectedGoal(g.title)}
                      className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[var(--pri)] bg-[var(--careT)] text-[var(--ink)]'
                          : 'border-[var(--line)] bg-[var(--sunk)] text-[var(--ink)] hover:border-[var(--pri)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{g.title}</span>
                        {isSelected && <Check className="w-4 h-4 text-[var(--pri)]" />}
                      </div>
                      <p className="text-xs text-[var(--mut)] mt-1">{g.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  disabled={!selectedGoal}
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-xs font-semibold disabled:opacity-40 cursor-pointer transition-colors"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-light text-[var(--ink)]">
                2. What is your <strong className="font-semibold">dietary preference?</strong>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {DIET_TYPES.map((d) => {
                  const isSelected = selectedDiet === d.title;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDiet(d.title)}
                      className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[var(--pri)] bg-[var(--careT)] text-[var(--ink)]'
                          : 'border-[var(--line)] bg-[var(--sunk)] text-[var(--ink)] hover:border-[var(--pri)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{d.title}</span>
                        {isSelected && <Check className="w-4 h-4 text-[var(--pri)]" />}
                      </div>
                      <p className="text-xs text-[var(--mut)] mt-1">{d.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-[var(--mut)] hover:text-[var(--ink)] cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!selectedDiet}
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-xs font-semibold disabled:opacity-40 cursor-pointer transition-colors"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-2xl font-light text-[var(--ink)]">
                3. Check any <strong className="font-semibold">symptoms you experience:</strong>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {SYMPTOMS.map((sym, i) => {
                  const isChecked = selectedSymptoms.includes(sym);
                  return (
                    <div
                      key={i}
                      onClick={() => toggleSymptom(sym)}
                      className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between gap-2 transition-colors ${
                        isChecked
                          ? 'border-[var(--pri)] bg-[var(--careT)] font-medium text-[var(--ink)]'
                          : 'border-[var(--line)] bg-[var(--sunk)] text-[var(--mut)] hover:border-[var(--pri)]/60'
                      }`}
                    >
                      <span>{sym}</span>
                      <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isChecked ? 'bg-[var(--pri)] border-[var(--pri)] text-[var(--on)]' : 'border-[var(--line)]'}`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button type="button" onClick={() => setStep(2)} className="text-xs font-semibold text-[var(--mut)] hover:text-[var(--ink)] cursor-pointer">Back</button>
                <button type="button" onClick={() => setStep(4)} className="px-6 py-2.5 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-xs font-semibold cursor-pointer transition-colors">
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <form onSubmit={handleSubmitQuiz} className="space-y-4">
              <h2 className="text-2xl font-light text-[var(--ink)]">
                4. Your Details for the <strong className="font-semibold">Personalized Plan:</strong>
              </h2>
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--line)] bg-[var(--sunk)] text-[var(--ink)] placeholder:text-[var(--mut)]/60 focus:outline-none focus:border-[var(--pri)]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--line)] bg-[var(--sunk)] text-[var(--ink)] placeholder:text-[var(--mut)]/60 focus:outline-none focus:border-[var(--pri)]"
                />
                <input
                  type="tel"
                  placeholder="WhatsApp / Phone (optional for reminders)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 text-sm rounded-xl border border-[var(--line)] bg-[var(--sunk)] text-[var(--ink)] placeholder:text-[var(--mut)]/60 focus:outline-none focus:border-[var(--pri)]"
                />
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button type="button" onClick={() => setStep(3)} className="text-xs font-semibold text-[var(--mut)] hover:text-[var(--ink)] cursor-pointer">Back</button>
                <button type="submit" className="px-8 py-3 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] text-xs font-semibold cursor-pointer transition-colors">
                  Submit &amp; View Plan
                </button>
              </div>
            </form>
          )}

          {step === 5 && (
            <div className="py-12 flex flex-col items-center text-center space-y-3">
              <Loader2 className="w-10 h-10 text-[var(--pri)] animate-spin" />
              <h3 className="font-medium text-base text-[var(--ink)]">Analyzing Metabolic Markers...</h3>
            </div>
          )}

          {step === 6 && result && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-[var(--form)] border border-[var(--line)] text-[var(--ink)] p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="kick text-[10px]">Assessment Complete</span>
                  <h3 className="text-xl font-medium mt-1">{result.recommendation.programName}</h3>
                  <p className="text-xs text-[var(--mut)] mt-1">Recommended for {name} ({selectedDiet})</p>
                </div>
                <div className="bg-[var(--surf)] border border-[var(--line)] px-4 py-2 rounded-xl text-center">
                  <span className="text-[10px] text-[var(--kick)] block">Metabolic Score</span>
                  <span className="text-2xl font-semibold">{result.recommendation.healthScore}/100</span>
                </div>
              </div>

              <div className="bg-[var(--sunk)] p-4 rounded-xl border border-[var(--line)] text-xs space-y-2">
                <span className="font-semibold text-[var(--ink)]">Focus Nutrients:</span>
                <div className="flex flex-wrap gap-1.5">
                  {result.recommendation.focusNutrients.map((n: string, i: number) => (
                    <span key={i} className="px-2.5 py-1 bg-[var(--surf)] rounded-md border border-[var(--line)] text-[var(--goldK)] font-medium">
                      ✦ {n}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="w-full sm:flex-1 py-3 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] font-semibold text-xs cursor-pointer transition-colors"
                >
                  Book Consultation with Diagnostic Voucher ({result.recommendation.discountCode})
                </button>
                <Link
                  href="/"
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-[var(--sunk)] border border-[var(--line)] text-[var(--ink)] hover:border-[var(--pri)] text-xs font-semibold text-center transition-colors"
                >
                  Back to Overview
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultProgramName={matchedProgram.title}
      />
    </div>
  );
}

