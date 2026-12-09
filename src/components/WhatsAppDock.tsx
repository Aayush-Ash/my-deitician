'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, X, ArrowRight } from 'lucide-react';

export const WhatsAppDock: React.FC = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const whatsappUrl =
    'https://wa.me/919811000000?text=Hello%20Nutrition%20by%20Lovneet%2C%20I%20would%20like%20to%20request%20a%20consultation.';

  // Hide mobile dock on /programs/[slug] which already renders a program-specific sticky bottom bar
  const isProgramDetail =
    pathname.startsWith('/programs/') && pathname !== '/programs';

  return (
    <>
      {/* Desktop Floating Circular WA Button + Care Popover */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        {open && (
          <div
            role="dialog"
            aria-label="WhatsApp quick care assistant"
            className="w-80 bg-white rounded-[22px] border border-[#1C3358]/15 shadow-lift p-5 space-y-3.5 animate-fadeIn"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#197A6B]" />
                <span className="text-xs uppercase tracking-[0.2em] font-medium text-[#1C3358]">
                  Care Team Desk
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp menu"
                className="p-1.5 rounded-full text-[#6A7B93] hover:text-[#1C3358] hover:bg-[#FAF8F3]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#4B5E7B] leading-relaxed">
              Have a question before you book? Message Lovneet&apos;s care team directly or send a consultation request.
            </p>

            <div className="flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp the care team</span>
              </a>

              <Link
                href="/enquire"
                onClick={() => setOpen(false)}
                className="w-full py-2.5 px-4 rounded-full border border-[#1C3358]/20 text-[#1C3358] text-sm font-medium hover:bg-[#FAF8F3] transition-colors inline-flex items-center justify-center gap-1.5"
              >
                <span>Request a consultation</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-expanded={open}
          aria-label="Open WhatsApp care assistant"
          className="w-14 h-14 rounded-full bg-[#197A6B] text-white shadow-lift border-2 border-[#FAF8F3] hover:bg-[#136054] hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1C3358]"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span className="text-[9px] font-semibold tracking-widest mt-0.5">
            WA
          </span>
        </button>
      </div>

      {/* Mobile Sticky 2-Button Bottom Dock: WhatsApp | Enquire */}
      {!isProgramDetail && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#1C3358]/15 px-3 py-2.5 shadow-lift">
          <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-4 rounded-full border border-[#197A6B] text-[#197A6B] bg-[#DCEBE4]/40 text-sm font-medium inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/enquire"
              className="py-2.5 px-4 rounded-full bg-[#197A6B] text-white text-sm font-medium inline-flex items-center justify-center gap-1.5"
            >
              <span>Enquire</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
