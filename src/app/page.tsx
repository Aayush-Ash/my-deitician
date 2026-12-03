import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { PressBar } from '@/components/PressBar';
import { ProgramsGridSection } from '@/components/ProgramsGridSection';
import { ProcessTrustSection } from '@/components/ProcessTrustSection';
import { ExpertiseSection } from '@/components/ExpertiseSection';
import { FounderNoteSection } from '@/components/FounderNoteSection';
import { CommunityAndStoriesSection } from '@/components/CommunityAndStoriesSection';
import { WellnessKnowledgeSection } from '@/components/WellnessKnowledgeSection';
import { FaqSection } from '@/components/FaqSection';
import { BeginWithClaritySection } from '@/components/BeginWithClaritySection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PressBar />
      <ProgramsGridSection />
      <ProcessTrustSection />
      <ExpertiseSection />
      <FounderNoteSection />
      <CommunityAndStoriesSection />
      <WellnessKnowledgeSection />
      <FaqSection />
      <BeginWithClaritySection />
    </>
  );
}
