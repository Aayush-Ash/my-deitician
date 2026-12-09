'use client';

import React, { useState } from 'react';
import { Check, Copy, Share2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export const ArticleInteractionClient: React.FC<{ title: string }> = ({
  title,
}) => {
  const [helpful, setHelpful] = useState<'yes' | 'no' | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      trackEvent('social_share', { platform: 'copy_link', item: title });
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="rounded-[22px] bg-white border border-[#1C3358]/10 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-card">
      <div className="space-y-1">
        <p className="text-sm font-medium text-[#1C3358]">Was this helpful?</p>
        {helpful ? (
          <p className="text-xs text-[#197A6B]">
            Thank you—your feedback helps our clinical editors refine these guides.
          </p>
        ) : (
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setHelpful('yes')}
              className="px-3.5 py-1.5 rounded-full border border-[#1C3358]/15 text-xs text-[#1C3358] hover:border-[#197A6B] inline-flex items-center gap-1.5"
            >
              <ThumbsUp className="w-3.5 h-3.5 text-[#197A6B]" />
              <span>Yes</span>
            </button>
            <button
              type="button"
              onClick={() => setHelpful('no')}
              className="px-3.5 py-1.5 rounded-full border border-[#1C3358]/15 text-xs text-[#1C3358] hover:border-[#197A6B] inline-flex items-center gap-1.5"
            >
              <ThumbsDown className="w-3.5 h-3.5 text-[#6A7B93]" />
              <span>Needs more detail</span>
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="px-4 py-2 rounded-full bg-[#E8EEF2] text-[#1C3358] text-xs font-medium hover:bg-[#DCEBE4] transition-colors inline-flex items-center gap-1.5"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#197A6B]" />
              <span>Link copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy link</span>
            </>
          )}
        </button>

        <a
          href={`https://wa.me/?text=${encodeURIComponent(
            `${title} — Nutrition by Lovneet`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-full border border-[#197A6B] text-[#197A6B] text-xs font-medium hover:bg-[#DCEBE4]/40 inline-flex items-center gap-1.5"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share</span>
        </a>
      </div>
    </div>
  );
};
