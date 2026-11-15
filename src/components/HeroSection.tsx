'use client';

import React, { useRef, useState } from 'react';
import { Sparkles, Play, Pause, Volume2, VolumeX, ShieldCheck, HeartPulse } from 'lucide-react';

interface HeroSectionProps {
  onChooseProgram: () => void;
  onTakeQuiz: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onChooseProgram,
  onTakeQuiz,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="hero" className="relative w-full overflow-hidden bg-[#FFF8F0] pt-7 pb-4 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Headline & CTAs (Col 1-7) */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/70 border border-emerald-300/50 text-[#0D3B22] text-xs font-semibold w-fit tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Clinical Precision Nutrition &amp; Holistic Wellness</span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-[#0D3B22] leading-[1.12]">
            Nourish Your Body, <br className="hidden sm:inline" />
            <span className="text-[#134e2c]">Transform Your Life</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#3F5446] max-w-xl font-normal leading-relaxed">
            Science-backed, sustainable nutrition tailored to your lifestyle
          </p>

          {/* Action CTAs matching screenshot */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onChooseProgram}
              className="px-7 py-3.5 rounded-full bg-[#0D3B22] text-[#FFF8F0] font-medium text-[15px] shadow-md hover:bg-[#155432] hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#0D3B22]/40"
            >
              Choose Your Program
            </button>

            <button
              onClick={onTakeQuiz}
              className="px-7 py-3.5 rounded-full bg-[#FFF8F0] text-[#0D3B22] font-medium text-[15px] border border-[#0D3B22]/80 hover:bg-[#F2E8DC] hover:border-[#0D3B22] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#0D3B22]/30"
            >
              Take the Free Quiz
            </button>
          </div>

          {/* Micro trust indicators */}
          <div className="pt-2 flex items-center gap-6 text-xs text-[#526859]">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Certified Clinical Nutritionists</span>
            </div>
            <div className="flex items-center gap-1.5">
              <HeartPulse className="w-4 h-4 text-emerald-600" />
              <span>Zero Crash Diets</span>
            </div>
          </div>
        </div>

        {/* Right Video / Levitating Fresh Salad Visual (Col 8-12) */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          <div className="relative w-full max-w-[540px] aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/60 bg-stone-100 group">
            {/* Video 1 (Full hero section / large split screen loop as requested in Step 2) */}
            <video
              ref={videoRef}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="auto"
              poster="/images/hero-salad-poster.png"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            >
              <source src="/videos/hero-salad-loop.mp4" type="video/mp4" />
              {/* Fallback to image if video not supported */}
              Your browser does not support the video tag.
            </video>

            {/* Subtle natural gradient vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

            {/* Video Controls Overlay */}
            <div className="absolute bottom-3 right-3 flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-white text-xs z-20">
              <button
                onClick={togglePlay}
                className="hover:text-emerald-300 transition-colors p-1"
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <div className="w-[1px] h-3 bg-white/30" />
              <button
                onClick={toggleMute}
                className="hover:text-emerald-300 transition-colors p-1"
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              <span className="text-[10px] uppercase tracking-wider text-emerald-200 font-medium pl-1">
                4K Loop
              </span>
            </div>

            {/* Floating Tag Badge */}
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-md border border-emerald-100 flex items-center gap-1.5 text-xs font-semibold text-[#0D3B22]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>100% Whole Foods Protocol</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

