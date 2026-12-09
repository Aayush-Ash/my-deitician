'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, X, ArrowRight } from 'lucide-react';

export const WhatsAppDock: React.FC = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const whatsappUrl =
    "https://wa.me/919811000000?text=Hello%20Nutrition%20by%20Lovneet%2C%20I%27d%20like%20to%20request%20a%20consultation.";

  const enquireHref = pathname === '/' ? '#enquire' : '/enquire';
  const isProgramDetail =
    pathname.startsWith('/programs/') && pathname !== '/programs';

  return (
    <>
      {/* Desktop Floating Circular WA Button */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        {open && (
          <div
            role="dialog"
            aria-label="WhatsApp quick care assistant"
            className="w-80 bg-[#FBF8F4] rounded-[24px] border border-[#E3D9CE] shadow-lift p-5 space-y-3.5 animate-rise"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#12B8B0]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#195A5F]">
                  Care Team Desk
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp menu"
                className="p-1.5 rounded-full text-[#4D6365] hover:text-[#12383B] hover:bg-[#F3EDE6]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#4D6365] leading-relaxed">
              Have a quick question about PCOS, thyroid, gut care, or maternal nutrition? Message our care team directly.
            </p>

            <div className="flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-[#195A5F] text-white text-sm font-medium hover:bg-[#134A4E] transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp the care team</span>
              </a>

              <Link
                href={enquireHref}
                onClick={() => setOpen(false)}
                className="w-full py-2.5 px-4 rounded-full border border-[#12383B] text-[#12383B] text-sm font-medium hover:bg-[#D7EFEC] transition-colors inline-flex items-center justify-center gap-1.5"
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
          className="w-14 h-14 rounded-full bg-[#195A5F] text-white shadow-lift border-2 border-[#F3EDE6] hover:bg-[#134A4E] hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span className="text-[9px] font-semibold tracking-widest mt-0.5">
            WA
          </span>
        </button>
      </div>

      {/* Mobile Sticky Contact Dock matching reference (<600px / sm) */}
      {!isProgramDetail && (
        <nav
          aria-label="Quick contact"
          className="sm:hidden fixed left-0 right-0 bottom-0 z-30 grid grid-cols-2 gap-2 px-3 py-2.5 bg-[#F3EDE6]/90 backdrop-blur-md border-t border-[#E3D9CE]"
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 rounded-full border-[1.5px] border-[#12383B] text-[#12383B] bg-transparent hover:bg-[#D7EFEC] text-[15px] font-medium inline-flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <Link
            href={enquireHref}
            className="min-h-[48px] px-4 rounded-full bg-[#195A5F] hover:bg-[#134A4E] text-white text-[15px] font-medium inline-flex items-center justify-center"
          >
            Enquire
          </Link>
        </nav>
      )}
    </>
  );
};
