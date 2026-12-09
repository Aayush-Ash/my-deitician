import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { PressBar } from '@/components/PressBar';
import { ProgramsGridSection } from '@/components/ProgramsGridSection';
import { ProcessTrustSection } from '@/components/ProcessTrustSection';
import { FounderNoteSection } from '@/components/FounderNoteSection';
import { WellnessKnowledgeSection } from '@/components/WellnessKnowledgeSection';
import { BeginWithClaritySection } from '@/components/BeginWithClaritySection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PressBar />
      <ProgramsGridSection />
      <ProcessTrustSection />
      <FounderNoteSection />
      <WellnessKnowledgeSection />
      <BeginWithClaritySection />
    </>
  );
}
