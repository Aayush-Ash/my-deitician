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
    <div className="rounded-[24px] bg-[var(--surf)] border border-[var(--line)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="space-y-1">
        <p className="text-sm font-medium text-[var(--ink)]">Was this helpful?</p>
        {helpful ? (
          <p className="text-xs text-[var(--pri)]">
            Thank you—your feedback helps our clinical editors refine these guides.
          </p>
        ) : (
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setHelpful('yes')}
              className="px-3.5 py-1.5 rounded-full border border-[var(--line)] text-xs text-[var(--ink)] hover:border-[var(--pri)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ThumbsUp className="w-3.5 h-3.5 text-[var(--pri)]" />
              <span>Yes</span>
            </button>
            <button
              type="button"
              onClick={() => setHelpful('no')}
              className="px-3.5 py-1.5 rounded-full border border-[var(--line)] text-xs text-[var(--ink)] hover:border-[var(--pri)] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <ThumbsDown className="w-3.5 h-3.5 text-[var(--mut)]" />
              <span>Needs more detail</span>
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="px-4 py-2 rounded-full bg-[var(--sunk)] border border-[var(--line)] text-[var(--ink)] text-xs font-medium hover:border-[var(--pri)] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[var(--pri)]" />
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
          className="px-4 py-2 rounded-full border border-[var(--pri)] text-[var(--pri)] text-xs font-medium hover:bg-[var(--pri)] hover:text-[var(--on)] transition-colors inline-flex items-center gap-1.5"
        >
          <Share2 className="w-3.5 h-3.5" />
          <span>Share</span>
        </a>
      </div>
    </div>
  );
};
