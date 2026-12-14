import React from 'react';
import Link from 'next/link';
import { BrandMarkSvg } from '@/components/Navbar';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[var(--foot)] text-[#F3EDE6]/75 text-[15px] pt-14 pb-28 sm:pb-10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-wrap justify-between items-center gap-6">
        <Link
          href="/"
          aria-label="Nutrition by Lovneet, home"
          className="inline-flex items-center gap-3 min-h-[44px] text-[#F3EDE6] font-medium text-[18px] tracking-[-0.01em] whitespace-nowrap"
        >
          <BrandMarkSvg />
          <span>Nutrition by Lovneet</span>
        </Link>

        <nav
          aria-label="Footer"
          className="flex flex-wrap gap-x-5 gap-y-1 text-[#F3EDE6]/80"
        >
          <Link
            href="/programs"
            className="min-h-[44px] inline-flex items-center hover:text-[#F3EDE6] hover:underline"
          >
            Programs
          </Link>
          <Link
            href="/stories"
            className="min-h-[44px] inline-flex items-center hover:text-[#F3EDE6] hover:underline"
          >
            Client stories
          </Link>
          <Link
            href="/about"
            className="min-h-[44px] inline-flex items-center hover:text-[#F3EDE6] hover:underline"
          >
            About Lovneet
          </Link>
          <Link
            href="/recipes"
            className="min-h-[44px] inline-flex items-center hover:text-[#F3EDE6] hover:underline"
          >
            Recipes
          </Link>
          <Link
            href="/learn"
            className="min-h-[44px] inline-flex items-center hover:text-[#F3EDE6] hover:underline"
          >
            Learn
          </Link>
          <Link
            href="/about#faq"
            className="min-h-[44px] inline-flex items-center hover:text-[#F3EDE6] hover:underline"
          >
            FAQ
          </Link>
          <a
            href="mailto:lb@nutritionbylovneet.com"
            className="min-h-[44px] inline-flex items-center hover:text-[#F3EDE6] hover:underline"
          >
            lb@nutritionbylovneet.com
          </a>
        </nav>

        <div className="w-full basis-full border-t border-[#F3EDE6]/15 pt-5 flex flex-wrap justify-between gap-2 text-[14px]">
          <span>© {new Date().getFullYear()} Nutrition by Lovneet</span>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            <span>Educational content does not replace advice from your doctor.</span>
            <span>·</span>
            <Link href="/privacy-policy" className="hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms
            </Link>
            <Link href="/disclaimer" className="hover:underline">
              Medical disclaimer
            </Link>
            <Link href="/about#faq" className="hover:underline">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
