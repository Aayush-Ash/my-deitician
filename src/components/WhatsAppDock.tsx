'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MessageCircle, X, ArrowRight, Sparkles } from 'lucide-react';

export const WhatsAppDock: React.FC = () => {
  const [open, setOpen] = useState(false);

  const whatsappUrl =
    'https://wa.me/919811000000?text=Hello%20Nutrition%20by%20Lovneet%2C%20I%20would%20like%20to%20enquire%20about%20a%20personalized%20nutrition%20program.';

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div
          role="dialog"
          aria-label="WhatsApp quick care assistant"
          className="w-72 bg-[#FBF9F4] rounded-2xl border border-[#DFD9C9] shadow-lift p-4 space-y-3 animate-fadeIn"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-[#233F16]">
                Care Concierge Dock
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp dock"
              className="p-1 rounded-full text-[#7A8073] hover:text-[#2C3026] hover:bg-[#EFECE2]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="text-xs text-[#5E6459] leading-relaxed">
            Have a question about PCOS, Weight Wellness, or Maternal care? Message our care team or start the 3-tap Care Finder.
          </p>

          <div className="flex flex-col gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-4 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <Link
              href="/enquire"
              onClick={() => setOpen(false)}
              className="w-full py-2 px-4 rounded-full border border-[#D2CCBC] text-[#2C3026] text-xs font-medium hover:bg-[#F2EFE6] transition-colors inline-flex items-center justify-center gap-1.5"
            >
              <span>Open Enquiry Form</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>

            <Link
              href="/care-finder"
              onClick={() => setOpen(false)}
              className="text-center text-[11px] font-medium text-[#616B47] hover:underline inline-flex items-center justify-center gap-1 pt-0.5"
            >
              <Sparkles className="w-3 h-3" aria-hidden="true" />
              <span>Find Your Program in 3 Taps</span>
            </Link>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Open WhatsApp and enquiry dock"
        className="flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#233F16] text-[#F7F4EC] shadow-lift border border-[#456235] hover:bg-[#192F0F] hover:scale-[1.03] active:scale-[0.98] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#233F16] focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-4 h-4 text-[#A4BD8F]" aria-hidden="true" />
        <span className="text-xs font-semibold tracking-wide">WhatsApp Care</span>
      </button>
    </div>
  );
};
