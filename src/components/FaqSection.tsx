'use client';

import React, { useState } from 'react';
import { ChevronDown, ArrowRight, HelpCircle } from 'lucide-react';
import { FAQS } from '@/data/testimonials';

interface FaqSectionProps {
  onOpenBooking: () => void;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ onOpenBooking }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-[#F7F4EC] py-16 lg:py-20 border-t border-[#E8E2D4]"
    >
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2.5 mb-10">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            Common Questions
          </p>
          <h2
            id="faq-heading"
            className="font-serif text-3xl sm:text-4xl text-[#2C3026] font-normal"
          >
            Everything you need to know <span className="italic">before beginning.</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5E6459] max-w-md mx-auto">
            Transparent answers on consultations, Indian home-cooked protocols, and ongoing guidance.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div
                key={idx}
                className="bg-[#FBF9F4] rounded-2xl border border-[#E5E0D3] overflow-hidden transition-shadow hover:shadow-card"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4.5 py-4 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] focus-visible:ring-inset"
                >
                  <span className="font-serif text-lg sm:text-xl text-[#2C3026] font-medium">
                    {item.question}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-4 h-4 text-[#616B47] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 pb-5 pt-1 text-xs sm:text-sm text-[#5E6459] leading-relaxed border-t border-[#EFECE2]"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] focus-visible:ring-offset-2"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#A4BD8F]" aria-hidden="true" />
            <span>Still have a question? Book a Discovery Call</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
