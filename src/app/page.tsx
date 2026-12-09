import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { ExpertiseTrustSection } from '@/components/ExpertiseTrustSection';
import { ProgramsGridSection } from '@/components/ProgramsGridSection';
import { ProcessTrustSection } from '@/components/ProcessTrustSection';
import { FounderNoteSection } from '@/components/FounderNoteSection';
import { WellnessKnowledgeSection } from '@/components/WellnessKnowledgeSection';
import { HomeEnquirySection } from '@/components/HomeEnquirySection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ExpertiseTrustSection />
      <ProgramsGridSection />
      <ProcessTrustSection />
      <FounderNoteSection />
      <WellnessKnowledgeSection />
      <HomeEnquirySection />
    </>
  );
}
