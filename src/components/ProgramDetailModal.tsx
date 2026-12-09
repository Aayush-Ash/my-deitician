'use client';

import React from 'react';
import { Program } from '@/data/programs';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { ProgramIcon } from './ProgramIcon';

interface ProgramDetailModalProps {
  program: Program;
  onClose: () => void;
  onBookProgram: (programTitle: string) => void;
}

export const ProgramDetailModal: React.FC<ProgramDetailModalProps> = ({
  program,
  onClose,
  onBookProgram,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C3358]/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF8F3] rounded-[22px] shadow-lift border border-[#1C3358]/15">
        <div className="sticky top-0 z-10 dark-band px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-[#DCEBE4]">
              <ProgramIcon type={program.iconType} className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-light text-white">
                {program.title}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A24A]">
                {program.categoryPill}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close program dialog"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          <p className="text-sm sm:text-base text-[#4B5E7B] leading-relaxed border-l-2 border-[#197A6B] pl-4">
            {program.longDesc}
          </p>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-[#6D5A28] mb-3">
              What your care includes
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {program.includes.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-white border border-[#1C3358]/10 text-xs text-[#1C3358]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#197A6B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-medium text-[#6D5A28] mb-3">
              This program is for you if...
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-[#4B5E7B]">
              {program.forYouIf.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C6A24A] mt-1.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#EFE6C8] border border-[#C6A24A]/40 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-[#1C3358] max-w-md">
              {program.aboutFeesNote}
            </p>
            <button
              type="button"
              onClick={() => onBookProgram(program.title)}
              className="px-6 py-3 rounded-full bg-[#197A6B] text-white text-xs sm:text-sm font-medium hover:bg-[#136054] inline-flex items-center justify-center gap-2 shrink-0"
            >
              <span>Enquire about this program</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
