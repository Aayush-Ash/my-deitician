'use client';

import React, { useRef, useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, ChevronDown, Check, ArrowRight, Video, Sparkles, BookOpen } from 'lucide-react';
import { TESTIMONIALS, FAQS } from '@/data/testimonials';

interface SidebarHowItWorksProps {
  onOpenBooking: () => void;
  onOpenAbout: () => void;
  onOpenCollaboration: () => void;
}

export const SidebarHowItWorks: React.FC<SidebarHowItWorksProps> = ({
  onOpenBooking,
  onOpenAbout,
  onOpenCollaboration,
}) => {
  // Video 2 intersection observer as requested in Step 2.3
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsPlaying(true);
            videoRef.current?.play().catch(() => {
              // Browser autoplay policy catch
            });
          } else {
            setIsPlaying(false);
            videoRef.current?.pause();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  // Testimonials state
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const currentTestimonial = TESTIMONIALS[testimonialIndex];

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  // FAQ Accordion state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <aside className="w-full bg-[#FAF5EE] rounded-3xl p-5 sm:p-6 border border-[#E9DECة] space-y-7 shadow-sm">
      {/* 1. How It Works Section */}
      <div className="space-y-3.5">
        <h3 className="text-xl font-bold font-serif text-[#0D3B22] tracking-tight">
          How It Works
        </h3>

        {/* Split Video/App Interactive Card */}
        <div ref={containerRef} className="grid grid-cols-2 gap-2.5 sm:gap-3 rounded-2xl overflow-hidden bg-white p-2 border border-[#E5DAC8] shadow-sm">
          {/* Left: Video Consultation Call (Live with MyDietician) */}
          <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-stone-900 group">
            <video
              ref={videoRef}
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-top"
            >
              <source src="/videos/consultation-app-loop.mp4" type="video/mp4" />
            </video>

            {/* Overlay badge matching screenshot: "Live with MyDietician Connecting..." */}
            <div className="absolute top-2 left-2 right-2 bg-black/60 backdrop-blur-md rounded-full px-2 py-1 text-[10px] text-white flex items-center justify-center gap-1.5 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="truncate font-medium">Connecting...</span>
            </div>

            {/* Bottom tag: 1:1 Video Consultation */}
            <div className="absolute bottom-2 left-2 right-2 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1 text-[10px] text-emerald-100 flex items-center gap-1">
              <Video className="w-3 h-3 text-emerald-300" />
              <span className="truncate">Live Video Consult</span>
            </div>
          </div>

          {/* Right: Mobile App Meal Tracking ("Tracking Day 3") */}
          <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#EAE2D5] group">
            <img
              src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=500&q=80"
              alt="Meal tracking in app"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Overlay badge matching screenshot: "Tracking Day 3" */}
            <div className="absolute top-2 left-2 right-2 bg-black/60 backdrop-blur-md rounded-full px-2 py-1 text-[10px] text-white flex items-center justify-center gap-1.5 border border-white/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="font-medium">Tracking Day 3</span>
            </div>

            {/* Simulated Phone Frame on top right */}
            <div className="absolute bottom-2 left-2 right-2 bg-white/90 backdrop-blur-sm rounded-lg p-1.5 text-[10px] text-[#0D3B22] border border-stone-200 shadow">
              <div className="flex items-center justify-between font-semibold">
                <span>Meal Logged</span>
                <span className="text-emerald-700">420 kcal</span>
              </div>
              <div className="w-full bg-stone-200 h-1 rounded-full mt-1 overflow-hidden">
                <div className="bg-emerald-600 h-full w-[78%]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Founder's Note Section */}
      <div id="founder" className="pt-2 border-t border-[#E8DECة] space-y-3">
        <h3 className="text-lg font-bold font-serif text-[#0D3B22]">
          Founder&apos;s Note
        </h3>

        <div className="grid grid-cols-12 gap-3.5 items-center bg-white rounded-2xl p-3.5 border border-[#E8DECة]">
          {/* Left: Founder Photo Card */}
          <div className="col-span-5 relative rounded-xl overflow-hidden aspect-[3/4] bg-stone-200">
            <img
              src="https://images.unsplash.com/photo-1594824813633-4f952f4c3bf5?auto=format&fit=crop&w=400&q=80"
              alt="Dr. Jenkins, RD Founder"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-2 text-white">
              <p className="text-[11px] font-bold leading-tight">Dr. Jenkins, RD</p>
              <p className="text-[9px] text-emerald-200">Founder &amp; Lead</p>
            </div>
          </div>

          {/* Right: 3 Clear Steps */}
          <div className="col-span-7 flex flex-col justify-center space-y-2 text-xs">
            <div className="space-y-1.5 text-[#2B4032]">
              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-[#0D3B22] text-[#FFF8F0] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  1
                </span>
                <span className="font-medium">Select Program</span>
              </div>

              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-[#0D3B22] text-[#FFF8F0] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  2
                </span>
                <span className="font-medium">Join video consultation</span>
              </div>

              <div className="flex items-start gap-2">
                <span className="w-4 h-4 rounded-full bg-[#0D3B22] text-[#FFF8F0] flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                  3
                </span>
                <span className="font-medium">Track meals in the app</span>
              </div>
            </div>

            <button
              onClick={onOpenAbout}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0D3B22] hover:text-emerald-700 pt-1 group"
            >
              <span>More About Us</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. Happy Customers Carousel Card */}
      <div className="pt-2 border-t border-[#E8DECة] space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold font-serif text-[#0D3B22]">
            Happy Customers
          </h3>

          <div className="flex items-center gap-1.5">
            <button
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
              className="w-7 h-7 rounded-full bg-white border border-[#DACFBF] flex items-center justify-center text-[#0D3B22] hover:bg-[#0D3B22] hover:text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextTestimonial}
              aria-label="Next testimonial"
              className="w-7 h-7 rounded-full bg-white border border-[#DACFBF] flex items-center justify-center text-[#0D3B22] hover:bg-[#0D3B22] hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Customer Review Card matching screenshot */}
        <div className="bg-white rounded-2xl p-4 border border-[#E5DAC8] shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={currentTestimonial.avatar}
                alt={currentTestimonial.name}
                className="w-10 h-10 rounded-full object-cover border border-emerald-200"
              />
              <div>
                <p className="text-xs font-bold text-[#0D3B22]">{currentTestimonial.name}</p>
                <div className="flex items-center gap-1">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-stone-500 font-medium">Ratings</span>
                </div>
              </div>
            </div>

            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200">
              {currentTestimonial.metric}
            </span>
          </div>

          <p className="text-xs text-[#3A4E41] italic line-clamp-3 leading-relaxed">
            &ldquo;{currentTestimonial.quote}&rdquo;
          </p>

          {/* Badges matching screenshot: Better Digestion, No Starvation */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {currentTestimonial.tags.map((tag, i) => (
              <span
                key={i}
                className="text-[10px] font-medium px-2.5 py-1 rounded-full bg-[#FAF5EE] text-[#0D3B22] border border-[#E5DAC8]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Celebrity Book Endorsement badge matching screenshot */}
        <div className="bg-[#FAF0E4] rounded-xl p-2.5 border border-[#E3D3C1] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
              <BookOpen className="w-3.5 h-3.5" />
            </div>
            <span className="text-xs font-medium text-[#4A3319]">
              Celebrity book endorsement
            </span>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">
            Featured
          </span>
        </div>
      </div>

      {/* 4. Work With Us / Collaborations Card */}
      <div
        onClick={onOpenCollaboration}
        className="relative rounded-2xl overflow-hidden cursor-pointer group shadow-sm border border-[#2B563D]"
      >
        {/* Dark lush green background */}
        <div className="absolute inset-0 bg-[#0D3B22] group-hover:bg-[#124B2C] transition-colors" />
        {/* Subtle leafy texture overlay */}
        <div
          className="absolute inset-0 opacity-20 mix-blend-overlay bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=600&q=80)',
          }}
        />

        <div className="relative p-4 text-white space-y-1 z-10">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-300">
              Work With Us
            </span>
            <ArrowRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-1 transition-transform" />
          </div>
          <h4 className="text-base font-bold font-serif text-[#FFF8F0]">
            Collaborations
          </h4>
          <p className="text-[11px] text-emerald-100/90 leading-snug">
            Partner with us on corporate wellness, clinical research, and healthy product formulation.
          </p>
        </div>
      </div>

      {/* 5. FAQ Accordion */}
      <div id="faq-section" className="pt-2 border-t border-[#E8DECة] space-y-3">
        <h3 className="text-lg font-bold font-serif text-[#0D3B22]">
          FAQ
        </h3>

        <div className="space-y-2">
          {FAQS.slice(0, 3).map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-xl border border-[#E5DAC8] overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-3.5 py-2.5 text-left flex items-center justify-between text-xs font-semibold text-[#0D3B22] hover:bg-[#FAF6EE] focus:outline-none"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-stone-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0D3B22]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-3.5 pb-3 text-[11px] text-[#42574A] leading-relaxed border-t border-stone-100 pt-2 bg-[#FDFCFA]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Consultation CTA Pill in Sidebar */}
      <div className="pt-2">
        <button
          onClick={onOpenBooking}
          className="w-full py-3 rounded-full bg-[#0D3B22] text-[#FFF8F0] font-semibold text-xs tracking-wide shadow-md hover:bg-[#165633] transition-colors flex items-center justify-center gap-2"
        >
          <span>Schedule Instant 1:1 Video Call</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};

