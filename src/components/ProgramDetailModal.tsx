'use client';

import React, { useState } from 'react';
import { X, Check, Calendar, Utensils, Clock, Users, ArrowRight, ShieldCheck } from 'lucide-react';
import { Program } from '@/data/programs';
import { ProgramIcon } from './ProgramIcon';

interface ProgramDetailModalProps {
  program: Program | null;
  onClose: () => void;
  onEnroll: (program: Program) => void;
}

export const ProgramDetailModal: React.FC<ProgramDetailModalProps> = ({
  program,
  onClose,
  onEnroll,
}) => {
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');

  if (!program) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#FFF8F0] rounded-3xl shadow-2xl border border-[#E3D3C1] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0D3B22] text-[#FFF8F0]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <ProgramIcon type={program.iconType} className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-base sm:text-lg">
                  {program.title}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/30">
                  {program.badge}
                </span>
              </div>
              <p className="text-[11px] text-emerald-100">
                {program.duration} • {program.consultations}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-emerald-800/40 focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 text-xs">
          {/* Summary */}
          <div>
            <h4 className="font-bold text-sm text-[#0D3B22] mb-1">Program Overview</h4>
            <p className="text-[#3F5447] leading-relaxed">
              {program.longDesc}
            </p>
          </div>

          {/* Key Program Highlights */}
          <div className="bg-white rounded-2xl p-4 border border-[#E5DAC8] space-y-2.5">
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#0D3B22]">
              What&apos;s Included in Your Protocol
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {program.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2 text-[#2D4233]">
                  <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sample Day Menu Preview */}
          <div className="bg-[#FAF5EE] rounded-2xl p-4 border border-[#E5DAC8] space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs uppercase tracking-wider text-[#0D3B22] flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5 text-emerald-700" /> Sample Daily Menu
              </h4>
              <span className="text-[10px] text-stone-500 font-medium">Customized to your pantry</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              {program.sampleMenu.map((m, i) => (
                <div key={i} className="p-2.5 bg-white rounded-xl border border-stone-200">
                  <span className="font-bold text-[#0D3B22] block">{m.meal}</span>
                  <span className="text-stone-600 leading-snug">{m.description}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Ideal For */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-[#0D3B22] mb-2">
              Who This Program Is Designed For
            </h4>
            <ul className="space-y-1.5 text-[#3F5447]">
              {program.idealFor.map((item, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing & Enrollment Footer */}
          <div className="bg-[#0D3B22] rounded-2xl p-4 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold text-emerald-300">All-Inclusive Tuition</span>
                <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-md">
                  <button
                    onClick={() => setCurrency('USD')}
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${currency === 'USD' ? 'bg-white text-[#0D3B22]' : 'text-emerald-200'}`}
                  >
                    USD
                  </button>
                  <button
                    onClick={() => setCurrency('INR')}
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${currency === 'INR' ? 'bg-white text-[#0D3B22]' : 'text-emerald-200'}`}
                  >
                    INR
                  </button>
                </div>
              </div>
              <div className="text-2xl font-bold font-serif mt-0.5">
                {currency === 'USD' ? `$${program.pricing.usd}` : `₹${program.pricing.inr}`}
                <span className="text-xs font-normal text-emerald-200 ml-1">/{program.duration}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onEnroll(program);
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#FFF8F0] text-[#0D3B22] font-bold text-xs hover:bg-white transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Enroll In This Program</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

