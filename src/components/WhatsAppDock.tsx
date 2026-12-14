'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle, X, ArrowRight } from 'lucide-react';

export const WhatsAppDock: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [mobileDockVisible, setMobileDockVisible] = useState(true);
  const pathname = usePathname();

  const whatsappUrl =
    "https://wa.me/919811000000?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20a%20consultation%20with%20Lovneet.";

  const enquireHref = pathname === '/' ? '#enquire' : '/enquire';
  const isProgramDetail =
    pathname.startsWith('/programs/') && pathname !== '/programs';

  useEffect(() => {
    if (pathname !== '/') {
      setMobileDockVisible(true);
      return;
    }

    let pastHero = false;
    let atForm = false;

    const update = () => setMobileDockVisible(pastHero && !atForm);

    const heroEl = document.getElementById('heroacts');
    const enqEl = document.getElementById('enquire');
    if (!heroEl || !enqEl) {
      setMobileDockVisible(true);
      return;
    }

    setMobileDockVisible(false);

    const obsHero = new IntersectionObserver(([entry]) => {
      pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      update();
    });
    const obsForm = new IntersectionObserver(
      ([entry]) => {
        atForm = entry.isIntersecting;
        update();
      },
      { rootMargin: '0px 0px -20% 0px' }
    );

    obsHero.observe(heroEl);
    obsForm.observe(enqEl);

    return () => {
      obsHero.disconnect();
      obsForm.disconnect();
    };
  }, [pathname]);

  return (
    <>
      {/* Desktop Floating Circular WA Button */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        {open && (
          <div
            role="dialog"
            aria-label="WhatsApp quick care assistant"
            className="w-80 bg-[var(--surf)] rounded-[24px] border border-[var(--line)] shadow-lift p-5 space-y-3.5 animate-rise"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--care)]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--kick)]">
                  Care Team Desk
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp menu"
                className="p-1.5 rounded-full text-[var(--mut)] hover:text-[var(--ink)] hover:bg-[var(--bg)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[var(--mut)] leading-relaxed">
              Have a question before booking? Message our care team directly on
              WhatsApp or fill in a quick consultation note.
            </p>

            <div className="flex flex-col gap-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-[var(--pri)] text-[var(--on)] text-sm font-medium hover:bg-[var(--priH)] transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp us</span>
              </a>

              <Link
                href={enquireHref}
                onClick={() => setOpen(false)}
                className="w-full py-2.5 px-4 rounded-full border border-[var(--ink)] text-[var(--ink)] text-sm font-medium hover:bg-[var(--careT)] transition-colors inline-flex items-center justify-center gap-1.5"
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
          className="w-14 h-14 rounded-full bg-[var(--pri)] text-[var(--on)] shadow-lift border-2 border-[var(--bg)] hover:bg-[var(--priH)] hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span className="text-[9px] font-semibold tracking-widest mt-0.5">
            WA
          </span>
        </button>
      </div>

      {/* Mobile Scroll-Aware Avatar Dock matching (Copy)(1) */}
      {!isProgramDetail && (
        <div
          aria-hidden={!mobileDockVisible}
          className={`md:hidden fixed left-0 right-0 bottom-0 z-25 flex items-center gap-3 px-[max(5vw,20px)] py-3 bg-[color-mix(in_srgb,var(--bg)_90%,transparent)] backdrop-blur-md border-t border-[var(--line)] transition-transform duration-300 ${
            mobileDockVisible ? 'translate-y-0' : 'translate-y-[110%]'
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/avatar-lovneet.jpg"
            width={48}
            height={48}
            alt=""
            className="w-12 h-12 rounded-full shrink-0 border-2 border-[var(--surf)] object-cover"
          />
          <Link
            href={enquireHref}
            tabIndex={mobileDockVisible ? 0 : -1}
            className="flex-1 inline-flex items-center justify-center min-h-[52px] px-6 rounded-full bg-[var(--pri)] hover:bg-[var(--priH)] text-[var(--on)] font-medium text-[16px]"
          >
            Request a consultation
          </Link>
        </div>
      )}
    </>
  );
};
