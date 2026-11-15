'use client';

import React from 'react';
import { Check } from 'lucide-react';

export const TrustStats: React.FC = () => {
  return (
    <div className="w-full bg-[#FFF8F0] border-t border-b border-[#EBDDCF]/60 py-6 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-items-center">
        {/* Metric 1 */}
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-extrabold text-[#0D3B22] font-serif">
            10+
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#2E4738]">
            Years of Expertise
          </span>
        </div>

        {/* Metric 2 */}
        <div className="flex items-baseline gap-2">
          <span className="text-2xl sm:text-3xl font-extrabold text-[#0D3B22] font-serif">
            10k+
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#2E4738]">
            Trusted Clients
          </span>
        </div>

        {/* Badge 1 */}
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-full bg-[#0D3B22] flex items-center justify-center text-white shrink-0 shadow-sm">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <span className="text-xs sm:text-sm font-medium text-[#2E4738] leading-tight">
            Verified Global <br className="hidden sm:inline" />Credentials
          </span>
        </div>

        {/* Badge 2 */}
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-full bg-[#0D3B22] flex items-center justify-center text-white shrink-0 shadow-sm">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <span className="text-xs sm:text-sm font-medium text-[#2E4738] leading-tight">
            Evidence-Based <br className="hidden sm:inline" />Holistic Plans
          </span>
        </div>
      </div>
    </div>
  );
};

