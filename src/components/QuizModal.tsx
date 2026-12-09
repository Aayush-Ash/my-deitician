'use client';

import React, { useState } from 'react';
import { X, Sparkles, Check, ArrowRight, ArrowLeft, Loader2, Award, Calendar, Heart } from 'lucide-react';
import { PROGRAMS, Program } from '@/data/programs';
import { trackEvent } from '@/lib/analytics';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
  onSelectProgram: (program: Program) => void;
}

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

export const QuizModal: React.FC<QuizModalProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
  onSelectProgram,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [selectedDiet, setSelectedDiet] = useState<string>('');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [quizError, setQuizError] = useState<string | null>(null);
  const [result, setResult] = useState<any>(null);

  if (!isOpen) return null;

  const toggleSymptom = (sym: string) => {
    if (selectedSymptoms.includes(sym)) {
      setSelectedSymptoms(selectedSymptoms.filter((s) => s !== sym));
    } else {
      setSelectedSymptoms([...selectedSymptoms, sym]);
    }
  };

  const handleNextFromStep3 = () => {
    setStep(4);
  };

  const handleSubmitQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setQuizError(null);
    setStep(5); // Show evaluating animation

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
        throw new Error(resData.error || 'Please verify your name and email address.');
      }

      trackEvent('quiz_completed', { goal: selectedGoal, diet: selectedDiet });
      setTimeout(() => {
        setResult(resData);
        setLoading(false);
        setStep(6); // Show final results
      }, 900);
    } catch (err: any) {
      setQuizError(err?.message || 'Unable to submit quiz right now. Please try again.');
      setLoading(false);
      setStep(4);
    }
  };

  const matchedProgram = PROGRAMS.find((p) => p.id === result?.recommendation?.programId) || PROGRAMS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalized Nutrition Diagnostic Quiz"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl bg-[#FFF8F0] rounded-3xl shadow-2xl border border-[#E3D3C1] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0D3B22] text-[#FFF8F0]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <h3 className="font-serif font-bold text-base sm:text-lg">
              Personalized Nutrition Diagnostic
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close quiz"
            className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-emerald-800/40 focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Tracker (Steps 1-4) */}
        {step <= 4 && (
          <div className="px-6 pt-4 pb-2 bg-[#FAF4EC] border-b border-[#E8DECE] flex items-center justify-between text-xs font-semibold text-[#0D3B22]">
            <span>Step {step} of 4: {step === 1 ? 'Primary Goal' : step === 2 ? 'Diet Type' : step === 3 ? 'Symptoms & Constraints' : 'Your Plan'}</span>
            <div className="w-32 bg-stone-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#0D3B22] h-full transition-all duration-300 rounded-full"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* STEP 1: GOAL */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="text-center sm:text-left">
                <h4 className="text-xl font-bold font-serif text-[#0D3B22]">
                  What is your primary health &amp; wellness goal?
                </h4>
                <p className="text-xs text-[#526859] mt-1">
                  Select the core outcome you want to achieve over the next 12-16 weeks.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {GOALS.map((g) => {
                  const isSelected = selectedGoal === g.title;
                  return (
                    <button
                      key={g.id}
                      onClick={() => setSelectedGoal(g.title)}
                      className={`p-3.5 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#0D3B22] bg-emerald-50/70 ring-2 ring-[#0D3B22]/20'
                          : 'border-[#E3D7C6] bg-white hover:border-[#0D3B22]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-[#0D3B22]">{g.title}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#0D3B22]" />}
                      </div>
                      <span className="text-xs text-[#5F7366] mt-1 leading-snug">{g.desc}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  disabled={!selectedGoal}
                  onClick={() => setStep(2)}
                  className="px-6 py-2.5 rounded-full bg-[#0D3B22] text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#155432] flex items-center gap-1.5"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: DIET TYPE */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center sm:text-left">
                <h4 className="text-xl font-bold font-serif text-[#0D3B22]">
                  What is your primary dietary preference?
                </h4>
                <p className="text-xs text-[#526859] mt-1">
                  Our clinical protocols are customized around what you already eat.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {DIET_TYPES.map((d) => {
                  const isSelected = selectedDiet === d.title;
                  return (
                    <button
                      key={d.id}
                      onClick={() => setSelectedDiet(d.title)}
                      className={`p-3.5 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#0D3B22] bg-emerald-50/70 ring-2 ring-[#0D3B22]/20'
                          : 'border-[#E3D7C6] bg-white hover:border-[#0D3B22]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-[#0D3B22]">{d.title}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#0D3B22]" />}
                      </div>
                      <span className="text-xs text-[#5F7366] mt-1">{d.desc}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2 rounded-full text-xs font-medium text-[#465E50] hover:text-[#0D3B22] flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  disabled={!selectedDiet}
                  onClick={() => setStep(3)}
                  className="px-6 py-2.5 rounded-full bg-[#0D3B22] text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#155432] flex items-center gap-1.5"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: SYMPTOMS & CONSTRAINTS */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="text-center sm:text-left">
                <h4 className="text-xl font-bold font-serif text-[#0D3B22]">
                  Any health triggers or symptoms you experience?
                </h4>
                <p className="text-xs text-[#526859] mt-1">
                  Select all that apply. This helps us calculate your nutrient deficiency flags.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                {SYMPTOMS.map((sym, i) => {
                  const isChecked = selectedSymptoms.includes(sym);
                  return (
                    <div
                      key={i}
                      onClick={() => toggleSymptom(sym)}
                      className={`p-3 rounded-xl border text-xs cursor-pointer flex items-center justify-between transition-colors ${
                        isChecked
                          ? 'border-[#0D3B22] bg-emerald-50/80 font-semibold text-[#0D3B22]'
                          : 'border-[#E3D7C6] bg-white text-[#384C3F] hover:border-[#0D3B22]/40'
                      }`}
                    >
                      <span className="pr-2">{sym}</span>
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          isChecked
                            ? 'bg-[#0D3B22] border-[#0D3B22] text-white'
                            : 'border-stone-300'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-4 py-2 rounded-full text-xs font-medium text-[#465E50] hover:text-[#0D3B22] flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  onClick={handleNextFromStep3}
                  className="px-6 py-2.5 rounded-full bg-[#0D3B22] text-white text-xs font-semibold hover:bg-[#155432] flex items-center gap-1.5"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: CONTACT COLLECTION */}
          {step === 4 && (
            <form onSubmit={handleSubmitQuiz} className="space-y-4">
              <div className="text-center sm:text-left">
                <h4 className="text-xl font-bold font-serif text-[#0D3B22]">
                  Where should we send your customized roadmap?
                </h4>
                <p className="text-xs text-[#526859] mt-1">
                  We will compute your metabolic score and send your personalized menu sample.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-[#0D3B22] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Connor"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D5C7B5] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D3B22]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0D3B22] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D5C7B5] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D3B22]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0D3B22] mb-1">
                    WhatsApp / Phone Number (Optional for SMS/Reminders)
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D5C7B5] bg-white focus:outline-none focus:ring-2 focus:ring-[#0D3B22]"
                  />
                </div>
              </div>

              {quizError && (
                <div role="alert" className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-medium">
                  {quizError}
                </div>
              )}

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-4 py-2 rounded-full text-xs font-medium text-[#465E50] hover:text-[#0D3B22] flex items-center gap-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  type="submit"
                  className="px-7 py-2.5 rounded-full bg-[#0D3B22] text-white text-xs font-bold hover:bg-[#155432] shadow-md flex items-center gap-1.5"
                >
                  <span>Evaluate My Plan</span>
                  <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 5: EVALUATING ANIMATION */}
          {step === 5 && (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
              <div className="relative">
                <Loader2 className="w-12 h-12 text-[#0D3B22] animate-spin" />
                <Sparkles className="w-5 h-5 text-amber-500 absolute -top-1 -right-1 animate-pulse" />
              </div>
              <h4 className="text-lg font-bold font-serif text-[#0D3B22]">
                Formulating Your Clinical Protocol...
              </h4>
              <p className="text-xs text-[#526859] max-w-sm">
                Analyzing glycemic markers, digestive symptom flags, and matching with Lovneet Batra&apos;s clinical team.
              </p>
            </div>
          )}

          {/* STEP 6: FINAL RECOMMENDATION CARD */}
          {step === 6 && result && (
            <div className="space-y-5 animate-fadeIn">
              {/* Score & Banner */}
              <div className="bg-gradient-to-br from-[#0D3B22] to-[#174F30] rounded-2xl p-5 text-white shadow-md">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 text-[10px] font-semibold border border-emerald-400/30">
                      <Award className="w-3 h-3" /> Personalized Assessment Complete
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold font-serif mt-1">
                      Target Protocol: {result.recommendation.programName}
                    </h4>
                    <p className="text-xs text-emerald-100/90 mt-1">
                      Specially optimized for {name} ({selectedDiet} diet).
                    </p>
                  </div>

                  <div className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20 min-w-[100px]">
                    <span className="text-[10px] uppercase font-bold text-emerald-200">Metabolic Score</span>
                    <span className="text-3xl font-extrabold font-serif text-white mt-0.5">
                      {result.recommendation.healthScore}<span className="text-xs font-normal text-emerald-300">/100</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Recommended Program Details */}
              <div className="bg-white rounded-2xl p-4 border border-[#E3D7C6] shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <h5 className="font-bold text-sm text-[#0D3B22]">Key Biochemical Focus:</h5>
                  <span className="text-[10px] font-bold text-[#0F3D35] bg-[#DCEBE4] px-2.5 py-0.5 rounded-full">
                    {matchedProgram.categoryPill}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {result.recommendation.focusNutrients.map((n: string, i: number) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-full bg-[#FAF5EE] text-[#0D3B22] border border-[#E5DAC8] font-medium"
                    >
                      ✦ {n}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-[#4A5D50] leading-relaxed">
                  {matchedProgram.longDesc}
                </p>

                {/* Voucher code */}
                <div className="bg-amber-50 rounded-xl p-3 border border-amber-200 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-amber-800">Exclusive Diagnostic Voucher</span>
                    <p className="text-xs font-bold text-amber-950">{result.recommendation.discountValue}</p>
                  </div>
                  <span className="text-xs font-mono font-bold bg-white px-2.5 py-1 rounded border border-amber-300 text-amber-900 shadow-sm">
                    {result.recommendation.discountCode}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
                <button
                  onClick={() => {
                    onClose();
                    onOpenBooking();
                  }}
                  className="w-full sm:flex-1 py-3 rounded-full bg-[#0D3B22] text-[#FFF8F0] font-bold text-xs tracking-wide shadow-md hover:bg-[#155432] flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-emerald-300" />
                  <span>Book Consultation with Voucher</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onSelectProgram(matchedProgram);
                  }}
                  className="w-full sm:w-auto px-5 py-3 rounded-full bg-white border border-[#0D3B22] text-[#0D3B22] font-semibold text-xs hover:bg-[#FAF4EC]"
                >
                  View Full Program Details
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

