import React from 'react';

interface ProgramIconProps {
  type: 'scale' | 'hormone' | 'maternity' | 'kids' | 'skin' | 'holistic';
  className?: string;
}

export const ProgramIcon: React.FC<ProgramIconProps> = ({ type, className = "w-16 h-16" }) => {
  switch (type) {
    case 'scale':
      return (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          {/* Mint green rounded weighing scale with dial */}
          <rect x="14" y="24" width="52" height="46" rx="14" fill="#A8D8B9" />
          <rect x="18" y="28" width="44" height="38" rx="10" fill="#BFE3CD" />
          {/* Dial Window */}
          <circle cx="40" cy="40" r="13" fill="#FFFFFF" stroke="#4A8C66" strokeWidth="2.5" />
          <line x1="40" y1="40" x2="44" y2="34" stroke="#D9534F" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="40" r="2.5" fill="#4A8C66" />
          {/* Measurement marks */}
          <line x1="33" y1="36" x2="35" y2="37" stroke="#4A8C66" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="31" x2="40" y2="33" stroke="#4A8C66" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="47" y1="36" x2="45" y2="37" stroke="#4A8C66" strokeWidth="1.5" strokeLinecap="round" />
          {/* Scale feet */}
          <rect x="22" y="68" width="8" height="3" rx="1.5" fill="#4A8C66" />
          <rect x="50" y="68" width="8" height="3" rx="1.5" fill="#4A8C66" />
          {/* Little green apple or leaf on top */}
          <path d="M40 18C37 18 35 20 35 22C35 25 40 27 40 27C40 27 45 25 45 22C45 20 43 18 40 18Z" fill="#3A8E58" />
          <path d="M40 18C41 15 44 14 46 14" stroke="#2B6B40" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'hormone':
      return (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          {/* Coral pink feminine hormone & endocrine balance symbols */}
          <circle cx="34" cy="36" r="14" fill="#FCE7F3" stroke="#DB2777" strokeWidth="2.5" />
          <circle cx="48" cy="44" r="13" fill="#FDF2F8" stroke="#F43F5E" strokeWidth="2.5" />
          {/* Female symbol crosses */}
          <line x1="34" y1="50" x2="34" y2="60" stroke="#DB2777" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="29" y1="55" x2="39" y2="55" stroke="#DB2777" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="48" y1="57" x2="48" y2="65" stroke="#F43F5E" strokeWidth="2" strokeLinecap="round" />
          <line x1="44" y1="61" x2="52" y2="61" stroke="#F43F5E" strokeWidth="2" strokeLinecap="round" />
          {/* Balance infinity / cycle spark */}
          <path d="M26 28C28 24 38 24 40 28C42 32 52 32 54 28" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="22" r="2" fill="#DB2777" />
          <circle cx="22" cy="38" r="1.5" fill="#F43F5E" />
          <circle cx="60" cy="46" r="1.5" fill="#F43F5E" />
        </svg>
      );

    case 'maternity':
      return (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          {/* Nurturing mother and baby bump */}
          <circle cx="40" cy="22" r="8" fill="#FCD34D" stroke="#D97706" strokeWidth="2" />
          {/* Hair bun */}
          <circle cx="48" cy="18" r="4.5" fill="#B45309" />
          {/* Torso & curved baby bump */}
          <path d="M36 30C32 35 28 42 28 50C28 60 35 68 45 68C52 68 56 63 56 55C56 46 50 38 42 30" fill="#FED7AA" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          {/* Loving hand gently resting on belly */}
          <path d="M48 44C44 48 40 52 46 54C50 54 52 50 52 46" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
          {/* Little heart inside belly */}
          <path d="M38 52C36.5 50 34 51 34 53C34 55.5 38 58 38 58C38 58 42 55.5 42 53C42 51 39.5 50 38 52Z" fill="#F43F5E" />
        </svg>
      );

    case 'kids':
      return (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          {/* Joyful kid with green bowl */}
          <circle cx="40" cy="28" r="12" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2" />
          {/* Hair pigtails / cute curls */}
          <path d="M28 24C24 20 22 26 25 30" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <path d="M52 24C56 20 58 26 55 30" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <path d="M30 22C34 16 46 16 50 22" fill="#78350F" />
          {/* Happy eyes & smile */}
          <circle cx="36" cy="27" r="1.5" fill="#431407" />
          <circle cx="44" cy="27" r="1.5" fill="#431407" />
          <path d="M37 32C39 34 41 34 43 32" stroke="#431407" strokeWidth="1.5" strokeLinecap="round" />
          {/* Green veggie bowl in hands */}
          <path d="M26 50C26 62 54 62 54 50H26Z" fill="#86EFAC" stroke="#16A34A" strokeWidth="2.5" />
          {/* Fresh greens popping out */}
          <circle cx="34" cy="46" r="4" fill="#22C55E" />
          <circle cx="42" cy="44" r="5" fill="#15803D" />
          <circle cx="48" cy="47" r="3.5" fill="#4ADE80" />
          {/* Cute carrot piece */}
          <polygon points="38,48 40,42 42,48" fill="#F97316" />
        </svg>
      );

    case 'skin':
      return (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          {/* Radiant face with glowing hair and sparkles */}
          <path d="M40 18C30 18 24 26 24 38C24 50 30 62 40 66C50 62 56 50 56 38C56 26 50 18 40 18Z" fill="#FDF4FF" stroke="#C084FC" strokeWidth="2" />
          {/* Flowing radiant hair outline */}
          <path d="M26 34C20 40 22 56 25 64" stroke="#9333EA" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M54 34C60 40 58 56 55 64" stroke="#9333EA" strokeWidth="2.5" strokeLinecap="round" />
          {/* Soft serene face */}
          <path d="M33 38C35 40 37 40 38 38" stroke="#7E22CE" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M42 38C43 40 45 40 47 38" stroke="#7E22CE" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M37 48C39 50 41 50 43 48" stroke="#E879F9" strokeWidth="2" strokeLinecap="round" />
          {/* Beauty sparkles */}
          <path d="M62 20L64 24L68 26L64 28L62 32L60 28L56 26L60 24Z" fill="#FACC15" />
          <path d="M18 26L19 28L21 29L19 30L18 32L17 30L15 29L17 28Z" fill="#F472B6" />
          <circle cx="58" cy="46" r="2" fill="#FDE047" />
        </svg>
      );

    case 'holistic':
      return (
        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
          {/* Two caring hands holding a thriving sprout */}
          <path d="M40 36V52" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
          {/* Leaves sprouting */}
          <path d="M40 40C34 34 30 38 32 44C34 50 40 45 40 45" fill="#5EEAD4" stroke="#0F766E" strokeWidth="2" />
          <path d="M40 36C46 30 50 34 48 40C46 46 40 41 40 41" fill="#2DD4BF" stroke="#0F766E" strokeWidth="2" />
          {/* Cupping hands */}
          <path d="M20 54C22 62 30 68 40 68C50 68 58 62 60 54C54 58 48 60 40 60C32 60 26 58 20 54Z" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
          <path d="M20 54C24 48 30 50 34 54" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
          <path d="M60 54C56 48 50 50 46 54" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" />
          {/* Sparkles / Vitality */}
          <circle cx="28" cy="30" r="2" fill="#14B8A6" />
          <circle cx="52" cy="26" r="2.5" fill="#0D9488" />
        </svg>
      );
  }
};

