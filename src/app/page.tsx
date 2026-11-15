'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { TrustStats } from '@/components/TrustStats';
import { ArchedCarousel } from '@/components/ArchedCarousel';
import { SidebarHowItWorks } from '@/components/SidebarHowItWorks';
import { RecipesBlogSection } from '@/components/RecipesBlogSection';
import { Footer } from '@/components/Footer';
import { BookingModal } from '@/components/BookingModal';
import { QuizModal } from '@/components/QuizModal';
import { ProgramDetailModal } from '@/components/ProgramDetailModal';
import { ArchitectureModal } from '@/components/ArchitectureModal';
import { Program, PROGRAMS } from '@/data/programs';

export default function HomePage() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [architectureOpen, setArchitectureOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const handleOpenBookingWithProgram = (program?: Program) => {
    setSelectedProgram(null);
    setBookingOpen(true);
  };

  const handleSelectProgram = (program: Program) => {
    setSelectedProgram(program);
  };

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F0] selection:bg-[#0D3B22] selection:text-[#FFF8F0]">
      {/* 1. Global Navigation Bar */}
      <Navbar
        onOpenBooking={() => setBookingOpen(true)}
        onOpenQuiz={() => setQuizOpen(true)}
        onNavigateSection={handleNavigateSection}
      />

      {/* 2. Main Content Layout mirroring the user's reference mockup */}
      <main className="flex-1 max-w-[1520px] w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Left Section: Hero, Stats Bar, Arched Program Carousel (Col 1-8) */}
          <div className="lg:col-span-8 flex flex-col space-y-4 rounded-3xl overflow-hidden border border-[#EDE1D1] bg-[#FFF8F0] shadow-sm">
            {/* Hero Section */}
            <HeroSection
              onChooseProgram={() => handleNavigateSection('programs-carousel')}
              onTakeQuiz={() => setQuizOpen(true)}
            />

            {/* Trust Proof Stats Bar */}
            <TrustStats />

            {/* Arched Plan Carousel (Step 3) */}
            <ArchedCarousel
              onSelectProgram={handleSelectProgram}
            />
          </div>

          {/* Right Sidebar Column: How It Works, Founder's Note, Happy Customers, Collaborations, FAQ (Col 9-12) */}
          <div className="lg:col-span-4 sticky top-24">
            <SidebarHowItWorks
              onOpenBooking={() => setBookingOpen(true)}
              onOpenAbout={() => handleNavigateSection('founder')}
              onOpenCollaboration={() => setBookingOpen(true)}
            />
          </div>
        </div>

        {/* 3. Recipes & CMS Blog Section */}
        <div className="mt-8">
          <RecipesBlogSection />
        </div>
      </main>

      {/* 4. Footer */}
      <Footer
        onOpenBooking={() => setBookingOpen(true)}
        onOpenQuiz={() => setQuizOpen(true)}
        onOpenArchitecture={() => setArchitectureOpen(true)}
      />

      {/* 5. Interactive Modals */}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultProgramName={selectedProgram?.title}
      />

      <QuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        onOpenBooking={() => setBookingOpen(true)}
        onSelectProgram={handleSelectProgram}
      />

      <ProgramDetailModal
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
        onEnroll={(prog) => {
          setSelectedProgram(null);
          setBookingOpen(true);
        }}
      />

      <ArchitectureModal
        isOpen={architectureOpen}
        onClose={() => setArchitectureOpen(false)}
      />
    </div>
  );
}

