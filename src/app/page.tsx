import React from 'react';
import type { Metadata } from 'next';
import { HeroSection } from '@/components/HeroSection';
import { TrustMarqueeBanner } from '@/components/TrustMarqueeBanner';
import { WhyNutritionSection } from '@/components/WhyNutritionSection';
import { ConcernPickerSection } from '@/components/ConcernPickerSection';
import { ProgramsGridSection } from '@/components/ProgramsGridSection';
import { WellKnownVoicesSection } from '@/components/WellKnownVoicesSection';
import { ClientStoriesSection } from '@/components/ClientStoriesSection';
import { PhotoJourneyGridSection } from '@/components/PhotoJourneyGridSection';
import { FeaturedWritingSection } from '@/components/FeaturedWritingSection';
import { MediaBannerSection } from '@/components/MediaBannerSection';
import { HomeEnquirySection } from '@/components/HomeEnquirySection';

export const metadata: Metadata = {
  title: 'Nutrition by Lovneet · Clinical Nutritionist Lovneet Batra',
  description:
    'One-on-one clinical nutrition with Lovneet Batra for PCOS, thyroid, diabetes, weight management, gut health, pregnancy, and family care. Online consultations across India & worldwide.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Nutrition by Lovneet · Clinical Nutritionist Lovneet Batra',
    description:
      'One-on-one clinical nutrition led by Lovneet Batra. Science-backed guidance rooted in everyday Indian home food.',
    url: '/',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nutrition by Lovneet · Clinical Nutritionist Lovneet Batra',
    description:
      'One-on-one clinical nutrition led by Lovneet Batra for diabetes, thyroid, PCOS, weight & family wellness.',
  },
};

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'MedicalBusiness',
  name: 'Nutrition by Lovneet',
  description:
    'Clinical nutrition practice led by award-winning clinical nutritionist and author Lovneet Batra.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://nutritionbylovneet.com',
  email: 'lb@nutritionbylovneet.com',
  telephone: '+91-98110-00000',
  areaServed: 'Worldwide',
  founder: {
    '@type': 'Person',
    name: 'Lovneet Batra',
    jobTitle: 'Clinical Nutritionist & Author',
    award: 'Cosmopolitan Nutritionist of the Year (Popular Choice) 2024-25',
    sameAs: [
      'https://www.instagram.com/lovneetb',
      'https://www.youtube.com/c/LovneetBatra',
      'https://www.facebook.com/nutritionbylovneet/',
      'https://x.com/lovneetbatra',
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_JSON_LD) }}
      />
      <HeroSection />
      <TrustMarqueeBanner />
      <WhyNutritionSection />
      <ConcernPickerSection />
      <ProgramsGridSection />
      <WellKnownVoicesSection />
      <ClientStoriesSection />
      <PhotoJourneyGridSection />
      <FeaturedWritingSection />
      <MediaBannerSection />
      <HomeEnquirySection />
    </>
  );
}
