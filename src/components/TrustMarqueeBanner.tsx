import React from 'react';
import {
  Award,
  BookOpen,
  GraduationCap,
  HeartPulse,
  Newspaper,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Trophy,
} from 'lucide-react';

const BADGES = [
  { icon: Award, label: 'Cosmopolitan Nutritionist of the Year 2024–25' },
  { icon: GraduationCap, label: 'M.Sc. Dietetics · Michigan State University' },
  { icon: ShieldCheck, label: 'Former Clinical Consultant · Fortis Hospitals' },
  { icon: Trophy, label: 'Commonwealth & Asian Games Sports Nutritionist' },
  { icon: BookOpen, label: 'Published Author · 50 Desi Super Drinks' },
  { icon: HeartPulse, label: '10,000+ Clients Helped Globally' },
  { icon: Sparkles, label: 'Featured in Vogue, Forbes & Hindustan Times' },
  { icon: Stethoscope, label: 'Doctor-Coordinated Clinical Care' },
  { icon: Newspaper, label: '15+ Years Evidence-Based Practice' },
];

export const TrustMarqueeBanner: React.FC = () => {
  return (
    <section
      aria-label="Credentials, awards and media highlights"
      className="marquee-wrap bg-[#163F43] text-[#F3EDE6] py-5 sm:py-6 overflow-hidden border-y border-[#F3EDE6]/10"
    >
      <div className="animate-icon-marquee items-center">
        {[...BADGES, ...BADGES].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="inline-flex items-center gap-3.5 px-7 sm:px-8 shrink-0"
            >
              <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2BB5A5]/20 text-[#8FD8CC] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </span>
              <span className="text-[16px] sm:text-[17px] font-medium tracking-wide text-[#F3EDE6]/95 whitespace-nowrap">
                {item.label}
              </span>
              <span
                aria-hidden="true"
                className="ml-5 w-2 h-2 rounded-full bg-[#2BB5A5]/60"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
};
