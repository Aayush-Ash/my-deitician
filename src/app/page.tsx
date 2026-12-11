import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { TrustMarqueeBanner } from '@/components/TrustMarqueeBanner';
import { ConcernPickerSection } from '@/components/ConcernPickerSection';
import { ClientStoriesSection } from '@/components/ClientStoriesSection';
import { AwardSection } from '@/components/AwardSection';
import { FounderNoteSection } from '@/components/FounderNoteSection';
import { ProgramsGridSection } from '@/components/ProgramsGridSection';
import { ProcessTrustSection } from '@/components/ProcessTrustSection';
import { HomeEnquirySection } from '@/components/HomeEnquirySection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustMarqueeBanner />
      <ConcernPickerSection />
      <ClientStoriesSection />
      <AwardSection />
      <FounderNoteSection />
      <ProgramsGridSection />
      <ProcessTrustSection />
      <HomeEnquirySection />
    </>
  );
}
