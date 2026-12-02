'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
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
import { Footer } from '@/components/Footer';
import { BookingModal } from '@/components/BookingModal';
import { QuizModal } from '@/components/QuizModal';
import { ProgramDetailModal } from '@/components/ProgramDetailModal';
import { ArchitectureModal } from '@/components/ArchitectureModal';
import { Program } from '@/data/programs';

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [architectureOpen, setArchitectureOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);
  const [bookingProgramName, setBookingProgramName] = useState<string | undefined>(undefined);

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (programTitle?: string) => {
    setBookingProgramName(programTitle);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EC] text-[#2C3026] selection:bg-[#233F16] selection:text-[#F7F4EC]">
      {/* 1. Header */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenQuiz={() => setQuizOpen(true)}
        onOpenArchitecture={() => setArchitectureOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      {/* 2. Hero + Press Strip */}
      <main id="main-content" className="flex-1">
        <HeroSection
          onBookConsultation={() => handleOpenBooking()}
          onExplorePrograms={() => handleNavigateSection('programs-grid')}
        />

        <PressBar />

        {/* 3. Personalized Wellness Programs + The Process + Trust Banner */}
        <ProgramsGridSection
          onSelectProgram={(program) => setSelectedProgram(program)}
          onOpenQuiz={() => setQuizOpen(true)}
        />

        <ProcessTrustSection onOpenBooking={() => handleOpenBooking()} />

        {/* 4. Expertise Botanical Banner + Quote + 6 Pillars */}
        <ExpertiseSection />

        {/* 5. A Note From Nutritionist Lovneet Batra + Community + Story/Book */}
        <FounderNoteSection />

        <CommunityAndStoriesSection
          onOpenBooking={() => handleOpenBooking()}
          onOpenQuiz={() => setQuizOpen(true)}
        />

        {/* 6. Wellness Knowledge Hub */}
        <WellnessKnowledgeSection />

        {/* 7. FAQ Section */}
        <FaqSection onOpenBooking={() => handleOpenBooking()} />

        {/* 8. Begin With Clarity Pre-Footer CTA */}
        <BeginWithClaritySection
          onOpenBooking={() => handleOpenBooking()}
          onExplorePrograms={() => handleNavigateSection('programs-grid')}
        />
      </main>

      {/* 9. Deep Forest Green Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onOpenQuiz={() => setQuizOpen(true)}
        onOpenArchitecture={() => setArchitectureOpen(true)}
        onNavigateSection={handleNavigateSection}
        onSelectProgram={(program) => setSelectedProgram(program)}
      />

      {/* Interactive Modals */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultProgramName={bookingProgramName}
      />

      <QuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        onOpenBooking={() => handleOpenBooking()}
        onSelectProgram={(program) => setSelectedProgram(program)}
      />

      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onEnroll={(prog) => {
          setSelectedProgram(null);
          handleOpenBooking(prog.title);
        }}
      />

      <ArchitectureModal
        isOpen={architectureOpen}
        onClose={() => setArchitectureOpen(false)}
      />
    </div>
  );
}
