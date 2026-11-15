'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { PROGRAMS, Program } from '@/data/programs';
import { ProgramIcon } from './ProgramIcon';

interface ArchedCarouselProps {
  onSelectProgram: (program: Program) => void;
}

export const ArchedCarousel: React.FC<ArchedCarouselProps> = ({ onSelectProgram }) => {
  const [activeIndex, setActiveIndex] = useState(2); // Start centered around item 2/3 as in screenshot

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PROGRAMS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === PROGRAMS.length - 1 ? 0 : prev + 1));
  };

  // Custom arch style according to Step 3 specification
  const getArchStyle = (index: number) => {
    const diff = index - activeIndex;
    const translateY = Math.abs(diff) * 14;
    const rotate = diff * 3.5;
    const scale = activeIndex === index ? 1.05 : Math.max(0.85, 1 - Math.abs(diff) * 0.08);
    const opacity = Math.abs(diff) > 2 ? 0.4 : Math.abs(diff) > 1 ? 0.75 : 1;
    const zIndex = 20 - Math.abs(diff);

    return {
      transform: `translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`,
      opacity,
      zIndex,
      transition: 'all 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)',
    };
  };

  return (
    <section id="programs-carousel" className="w-full bg-[#FFF8F0] pt-8 pb-10 px-4 sm:px-6 relative select-none">
      <div className="text-center mb-6">
        <h2 className="text-3xl sm:text-4xl font-bold font-serif text-[#0D3B22] tracking-tight">
          Choose Your Program
        </h2>
        <p className="text-sm text-[#4E6355] mt-1.5 max-w-md mx-auto">
          Clinically formulated protocols targeted to your unique biochemistry
        </p>
      </div>

      {/* Carousel Container */}
      <div className="relative max-w-full mx-auto flex items-center justify-center">
        {/* Left Arrow Button */}
        <button
          onClick={handlePrev}
          aria-label="Previous program"
          className="absolute left-0 sm:left-2 z-30 w-11 h-11 rounded-full bg-white/95 border border-[#DACFBF] shadow-md flex items-center justify-center text-[#0D3B22] hover:bg-[#0D3B22] hover:text-white hover:scale-105 active:scale-95 transition-all focus:outline-none"
        >
          <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
        </button>

        {/* Carousel Cards Track */}
        <div className="w-full overflow-hidden py-6 px-10">
          <div className="flex items-center justify-center gap-2 sm:gap-3.5 min-h-[300px] sm:min-h-[320px]">
            {PROGRAMS.map((program, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={program.id}
                  onClick={() => setActiveIndex(index)}
                  style={getArchStyle(index)}
                  className={`cursor-pointer shrink-0 w-[140px] sm:w-[155px] md:w-[170px] bg-[#FAF6EE] border rounded-t-[3.5rem] rounded-b-2xl p-3.5 sm:p-4 text-center flex flex-col items-center justify-between shadow-sm hover:shadow-lg transition-shadow duration-300 ${
                    isActive
                      ? 'border-[#0D3B22] shadow-xl ring-2 ring-[#0D3B22]/15 bg-white'
                      : 'border-[#E3D7C6]/80'
                  }`}
                >
                  {/* Arched Top Badge */}
                  <div className="w-full pt-1 flex flex-col items-center">
                    <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-full flex items-center justify-center p-2 mb-2 transition-transform duration-300 hover:scale-110">
                      <ProgramIcon type={program.iconType} className="w-16 h-16 sm:w-18 sm:h-18" />
                    </div>

                    <h3 className="text-xs sm:text-sm font-bold text-[#0D3B22] leading-tight min-h-[36px] flex items-center justify-center px-1">
                      {program.title}
                    </h3>
                  </div>

                  {/* Learn More Action */}
                  <div className="w-full pt-3 mt-2 border-t border-[#EAE0D2]">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectProgram(program);
                      }}
                      className="inline-flex items-center justify-center gap-1 text-[11px] sm:text-xs font-semibold text-[#185331] hover:text-[#0D3B22] group"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Arrow Button */}
        <button
          onClick={handleNext}
          aria-label="Next program"
          className="absolute right-0 sm:right-2 z-30 w-11 h-11 rounded-full bg-white/95 border border-[#DACFBF] shadow-md flex items-center justify-center text-[#0D3B22] hover:bg-[#0D3B22] hover:text-white hover:scale-105 active:scale-95 transition-all focus:outline-none"
        >
          <ChevronRight className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>

      {/* Pagination Dot Indicators */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {PROGRAMS.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`transition-all duration-300 rounded-full ${
              i === activeIndex
                ? 'w-7 h-2 bg-[#0D3B22]'
                : 'w-2 h-2 bg-[#D1C3B2] hover:bg-[#A89886]'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

