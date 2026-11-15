'use client';

import React, { useState } from 'react';
import { X, Server, Video, Layers, Database, ShieldCheck, Zap, Code, Check } from 'lucide-react';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({ isOpen, onClose }) => {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#FFF8F0] rounded-3xl shadow-2xl border border-[#E3D3C1] overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0D3B22] text-[#FFF8F0]">
          <div className="flex items-center gap-2.5">
            <Server className="w-5 h-5 text-emerald-300" />
            <div>
              <h3 className="font-serif font-bold text-base sm:text-lg">
                Technical Stack &amp; Architectural Blueprint
              </h3>
              <p className="text-[11px] text-emerald-200">
                Jamstack SSR • Video Delivery Pipeline • Headless CMS • Booking API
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

        {/* Step Tabs Navigation */}
        <div className="px-4 py-2 bg-[#FAF4EC] border-b border-[#E8DECة] flex items-center gap-1.5 overflow-x-auto text-xs font-semibold">
          {[
            { id: 1, label: 'Step 1: Stack & Arch' },
            { id: 2, label: 'Step 2: Video Pipeline' },
            { id: 3, label: 'Step 3: Arched Geometry' },
            { id: 4, label: 'Step 4: Quiz & Booking' },
            { id: 5, label: 'Step 5: Integrations' },
            { id: 6, label: 'Step 6: SEO & Speed' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveStep(item.id as any)}
              className={`px-3 py-1.5 rounded-full shrink-0 transition-all ${
                activeStep === item.id
                  ? 'bg-[#0D3B22] text-white shadow-sm'
                  : 'text-[#4A5E51] hover:text-[#0D3B22] hover:bg-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
          {activeStep === 1 && (
            <div className="space-y-3.5">
              <h4 className="text-base font-serif font-bold text-[#0D3B22]">
                Step 1: Technical Stack &amp; Architecture
              </h4>
              <p className="text-[#3F5346] leading-relaxed">
                Engineered with Next.js 14 App Router (SSR &amp; Edge routing), styled with Tailwind CSS brand tokens (<code className="bg-emerald-50 text-emerald-800 px-1 rounded">#FFF8F0</code> Warm Cream and <code className="bg-emerald-50 text-emerald-800 px-1 rounded">#0D3B22</code> Forest Green), and animated with Framer Motion physics.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 bg-white rounded-2xl border border-stone-200 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#0D3B22]">
                    <Database className="w-4 h-4 text-emerald-700" />
                    <span>Database (Supabase / PostgreSQL)</span>
                  </div>
                  <p className="text-stone-600 leading-snug">
                    Prisma ORM schema with tables for Users, QuizProfiles, Bookings, Subscriptions, and DailyAppMeals.
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-2xl border border-stone-200 space-y-1.5">
                  <div className="flex items-center gap-2 font-bold text-[#0D3B22]">
                    <Layers className="w-4 h-4 text-emerald-700" />
                    <span>Headless CMS (Sanity.io / Strapi)</span>
                  </div>
                  <p className="text-stone-600 leading-snug">
                    Structured content schemas for Recipes, Clinical Blogs, and Program roadmaps with instant webhook cache invalidation.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeStep === 2 && (
            <div className="space-y-3.5">
              <h4 className="text-base font-serif font-bold text-[#0D3B22]">
                Step 2: Video Optimization &amp; Intersection Playback
              </h4>
              <p className="text-[#3F5346] leading-relaxed">
                Zero-lag video delivery architecture ensuring sub-2-second Time-to-Interactive (TTI):
              </p>

              <div className="bg-stone-900 text-emerald-300 p-3.5 rounded-2xl font-mono text-[11px] space-y-1 overflow-x-auto">
                <div className="text-stone-400">// Video 2: Scroll Intersection Hook</div>
                <div>const isVisible = useIntersectionObserver(videoRef, &#123; threshold: 0.3 &#125;);</div>
                <div>useEffect(() =&gt; &#123;</div>
                <div>&nbsp;&nbsp;if (isVisible) videoRef.current?.play();</div>
                <div>&nbsp;&nbsp;else videoRef.current?.pause();</div>
                <div>&#125;, [isVisible]);</div>
              </div>

              <div className="space-y-1.5 text-stone-700">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Bitrate constrained below 1.5 Mbps with modern H.264/WebM dual fallbacks</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Poster image pre-rendering eliminates cumulative layout shift (CLS: 0.00)</span>
                </div>
              </div>
            </div>
          )}

          {activeStep === 3 && (
            <div className="space-y-3.5">
              <h4 className="text-base font-serif font-bold text-[#0D3B22]">
                Step 3: Arched Plan Carousel Coordinates
              </h4>
              <p className="text-[#3F5346] leading-relaxed">
                Dynamic mathematical transformation applied to each carousel card based on distance from active center index:
              </p>

              <div className="bg-stone-900 text-emerald-300 p-3.5 rounded-2xl font-mono text-[11px] space-y-1 overflow-x-auto">
                <div className="text-stone-400">// Arched Math calculation:</div>
                <div>const diff = index - activeIndex;</div>
                <div>transform: translateY($&#123;Math.abs(diff) * 14&#125;px) rotate($&#123;diff * 3.5&#125;deg) scale($&#123;activeIndex === index ? 1.05 : 0.85&#125;);</div>
                <div>opacity: $&#123;Math.abs(diff) &gt; 1 ? 0.6 : 1&#125;;</div>
              </div>
            </div>
          )}

          {activeStep === 4 && (
            <div className="space-y-3.5">
              <h4 className="text-base font-serif font-bold text-[#0D3B22]">
                Step 4: Interactive Health Quiz &amp; Virtual Dietitian Booking
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 bg-white rounded-xl border border-stone-200">
                  <span className="font-bold text-[#0D3B22] block">/api/quiz (Diagnostic Evaluator)</span>
                  <p className="text-stone-600 text-[11px] mt-1">
                    Multi-choice diagnostic pipeline that categorizes metabolic flags, maps to one of 6 target clinical programs, and triggers CRM nurture sequence.
                  </p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-stone-200">
                  <span className="font-bold text-[#0D3B22] block">/api/booking (Calendar &amp; Video API)</span>
                  <p className="text-stone-600 text-[11px] mt-1">
                    Dual support for Cal.com / Calendly embeds or internal time-slot tables with downloadable iCal (.ics) calendar files and unique video room URLs.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeStep === 5 && (
            <div className="space-y-3.5">
              <h4 className="text-base font-serif font-bold text-[#0D3B22]">
                Step 5: Third-Party &amp; Integrative Systems
              </h4>
              <div className="space-y-2">
                <div className="p-2.5 bg-white rounded-xl border border-stone-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#0D3B22]">Payment Gateways</span>
                    <p className="text-[11px] text-stone-500">Stripe (USD) for international clients + Razorpay (INR) for Indian UPI / NetBanking.</p>
                  </div>
                  <span className="font-mono text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">Multi-Currency</span>
                </div>
                <div className="p-2.5 bg-white rounded-xl border border-stone-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#0D3B22]">Messaging Gateways</span>
                    <p className="text-[11px] text-stone-500">Twilio / Gallabox WhatsApp Business API &amp; Msg91 SMS for appointment reminders.</p>
                  </div>
                  <span className="font-mono text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">Webhooks Ready</span>
                </div>
              </div>
            </div>
          )}

          {activeStep === 6 && (
            <div className="space-y-3.5">
              <h4 className="text-base font-serif font-bold text-[#0D3B22]">
                Step 6: SEO &amp; Page Loading Speed Checklist
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <span className="text-lg font-bold text-emerald-800 block">98+</span>
                  <span className="text-[10px] text-stone-600">Lighthouse Performance</span>
                </div>
                <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <span className="text-lg font-bold text-emerald-800 block">&lt; 1.2s</span>
                  <span className="text-[10px] text-stone-600">First Contentful Paint</span>
                </div>
                <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <span className="text-lg font-bold text-emerald-800 block">0.00</span>
                  <span className="text-[10px] text-stone-600">Cumulative Layout Shift</span>
                </div>
                <div className="bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                  <span className="text-lg font-bold text-emerald-800 block">100%</span>
                  <span className="text-[10px] text-stone-600">SEO &amp; Schema.org</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

