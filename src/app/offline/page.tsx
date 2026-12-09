'use client';

import React from 'react';
import Link from 'next/link';
import { MessageCircle, RefreshCw, WifiOff } from 'lucide-react';

export default function OfflinePage() {
  return (
    <div className="bg-[#FAF8F3] py-20 sm:py-28">
      <div className="max-w-xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <div className="w-14 h-14 rounded-full bg-[#EFE6C8] text-[#6D5A28] mx-auto flex items-center justify-center">
          <WifiOff className="w-6 h-6" />
        </div>

        <h1 className="font-serif text-4xl font-light text-[#1C3358]">
          You&apos;re offline.
        </h1>

        <p className="text-base text-[#4B5E7B] font-light leading-relaxed">
          Your form is saved on this device and won&apos;t be lost. Reconnect to
          send your request, or reach Lovneet&apos;s care team directly on
          WhatsApp once mobile data returns.
        </p>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-6 py-3 rounded-full bg-[#197A6B] text-white text-sm font-medium inline-flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Retry connection</span>
          </button>
          <Link
            href="/enquire"
            className="px-6 py-3 rounded-full border border-[#1C3358]/20 bg-white text-sm text-[#1C3358]"
          >
            Return to Enquire
          </Link>
          <a
            href="https://wa.me/919811000000"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full border border-[#197A6B] text-[#197A6B] text-sm font-medium inline-flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
