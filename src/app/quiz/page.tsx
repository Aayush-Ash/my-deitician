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
    <div className="min-h-screen bg-[#FFF8F0] flex flex-col items-center justify-center p-4 sm:p-6">
      {/* Top Brand Link */}
      <div className="w-full max-w-2xl flex items-center justify-between pb-6">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#0D3B22] hover:underline">
          <ArrowLeft className="w-4 h-4" /> Back to MyDietician Home
        </Link>
        <span className="text-xs font-serif font-bold text-[#0D3B22]">MyDietician Diagnostic Engine</span>
      </div>

      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl border border-[#E3D7C6] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0D3B22] text-[#FFF8F0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <h1 className="font-serif font-bold text-base sm:text-lg">
              Clinical Health &amp; Nutrition Diagnostic
            </h1>
          </div>
          {step <= 4 && (
            <span className="text-xs text-emerald-200">Step {step} of 4</span>
          )}
        </div>

        {/* Progress Bar */}
        {step <= 4 && (
          <div className="w-full bg-stone-100 h-1.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-full transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        )}

        {/* Form Body */}
        <div className="p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold font-serif text-[#0D3B22]">
                1. What is your primary health goal?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {GOALS.map((g) => {
                  const isSelected = selectedGoal === g.title;
                  return (
                    <button
                      key={g.id}
                      onClick={() => setSelectedGoal(g.title)}
                      className={`p-3.5 rounded-2xl text-left border transition-all ${
                        isSelected
                          ? 'border-[#0D3B22] bg-emerald-50 text-[#0D3B22] ring-2 ring-[#0D3B22]/20'
                          : 'border-stone-200 hover:border-emerald-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm">{g.title}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#0D3B22]" />}
                      </div>
                      <p className="text-xs text-stone-500 mt-1">{g.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  disabled={!selectedGoal}
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-full bg-[#0D3B22] text-white text-xs font-semibold disabled:opacity-40"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold font-serif text-[#0D3B22]">
                2. What is your dietary preference?
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {DIET_TYPES.map((d) => {
                  const isSelected = selectedDiet === d.title;
                  return (
                    <button
                      key={d.id}
                      onClick={() => setSelectedDiet(d.title)}
                      className={`p-3.5 rounded-2xl text-left border transition-all ${
                        isSelected
                          ? 'border-[#0D3B22] bg-emerald-50 text-[#0D3B22] ring-2 ring-[#0D3B22]/20'
                          : 'border-stone-200 hover:border-emerald-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm">{d.title}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#0D3B22]" />}
                      </div>
                      <p className="text-xs text-stone-500 mt-1">{d.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-stone-600 hover:text-[#0D3B22]"
                >
                  Back
                </button>
                <button
                  disabled={!selectedDiet}
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 rounded-full bg-[#0D3B22] text-white text-xs font-semibold disabled:opacity-40"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <h2 className="text-xl font-bold font-serif text-[#0D3B22]">
                3. Check any symptoms you experience:
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {SYMPTOMS.map((sym, i) => {
                  const isChecked = selectedSymptoms.includes(sym);
                  return (
                    <div
                      key={i}
                      onClick={() => toggleSymptom(sym)}
                      className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between ${
                        isChecked ? 'border-[#0D3B22] bg-emerald-50 font-bold text-[#0D3B22]' : 'border-stone-200'
                      }`}
                    >
                      <span>{sym}</span>
                      <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isChecked ? 'bg-[#0D3B22] text-white' : 'border-stone-300'}`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button onClick={() => setStep(2)} className="text-xs font-semibold text-stone-600">Back</button>
                <button onClick={() => setStep(4)} className="px-6 py-2.5 rounded-full bg-[#0D3B22] text-white text-xs font-semibold">
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <form onSubmit={handleSubmitQuiz} className="space-y-4">
              <h2 className="text-xl font-bold font-serif text-[#0D3B22]">
                4. Your Details for the Personalized Plan:
              </h2>
              <div className="space-y-3">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-stone-300"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-stone-300"
                />
                <input
                  type="tel"
                  placeholder="WhatsApp / Phone (optional for reminders)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-stone-300"
                />
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button type="button" onClick={() => setStep(3)} className="text-xs font-semibold text-stone-600">Back</button>
                <button type="submit" className="px-8 py-2.5 rounded-full bg-[#0D3B22] text-white text-xs font-bold shadow-md">
                  Submit &amp; View Plan
                </button>
              </div>
            </form>
          )}

          {step === 5 && (
            <div className="py-12 flex flex-col items-center text-center space-y-3">
              <Loader2 className="w-10 h-10 text-[#0D3B22] animate-spin" />
              <h3 className="font-serif font-bold text-base text-[#0D3B22]">Analyzing Metabolic Markers...</h3>
            </div>
          )}

          {step === 6 && result && (
            <div className="space-y-5 animate-fadeIn">
              <div className="bg-[#0D3B22] text-white p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold text-emerald-300 uppercase">Assessment Complete</span>
                  <h3 className="text-lg font-serif font-bold mt-1">{result.recommendation.programName}</h3>
                  <p className="text-xs text-emerald-100 mt-1">Recommended for {name} ({selectedDiet})</p>
                </div>
                <div className="bg-white/10 px-4 py-2 rounded-xl text-center">
                  <span className="text-[10px] text-emerald-200 block">Metabolic Score</span>
                  <span className="text-2xl font-bold font-serif">{result.recommendation.healthScore}/100</span>
                </div>
              </div>

              <div className="bg-[#FAF5EE] p-4 rounded-xl border border-[#E5DAC8] text-xs space-y-2">
                <span className="font-bold text-[#0D3B22]">Focus Nutrients:</span>
                <div className="flex flex-wrap gap-1.5">
                  {result.recommendation.focusNutrients.map((n: string, i: number) => (
                    <span key={i} className="px-2.5 py-1 bg-white rounded-md border text-[#0D3B22] font-medium">
                      ✦ {n}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => setBookingOpen(true)}
                  className="w-full sm:flex-1 py-3 rounded-full bg-[#0D3B22] text-white font-bold text-xs shadow-md hover:bg-[#155432]"
                >
                  Book Consultation with Diagnostic Voucher ({result.recommendation.discountCode})
                </button>
                <Link
                  href="/"
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-white border border-[#0D3B22] text-[#0D3B22] text-xs font-semibold text-center"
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

