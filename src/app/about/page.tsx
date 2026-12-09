import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ArrowRight, ExternalLink, CheckCircle2, Award } from 'lucide-react';
import {
  CARE_TEAM,
  HER_STORY_PARAGRAPHS,
  WHAT_GUIDES_EVERY_PLAN,
  CREDENTIALS,
  BOOKS_PUBLISHED,
  AWARDS_AND_PRESS,
} from '@/data/team';

export const metadata: Metadata = {
  title: 'About Lovneet Batra & The Care Team',
  description:
    'Meet Clinical Nutritionist Lovneet Batra: her clinical philosophy, credentials, published books, media recognition, and care team.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="bg-[#FAF8F3]">
      {/* Page Hero */}
      <section className="py-14 sm:py-20 border-b border-[#1C3358]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <span className="eyebrow-hairline" />
                <p className="eyebrow-tracked">About Lovneet</p>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-light text-[#1C3358] leading-[1.08]">
                The clinician behind <br />
                <span className="italic text-[#197A6B]">every plan.</span>
              </h1>
              <p className="text-lg text-[#4B5E7B] font-light leading-relaxed max-w-xl">
                Fourteen years of clinical nutrition practice built on calm
                listening, blood-marker literacy, and home kitchens across
                India and worldwide.
              </p>
              <p className="font-script text-3xl text-[#197A6B] pt-1">
                Lovneet Batra
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/4.6] rounded-[22px] overflow-hidden border border-[#1C3358]/10 shadow-lift bg-[#E8EEF2]">
                <Image
                  src="/images/cropped/story-lovneet.png"
                  alt="Lovneet Batra sitting in a natural sunlit consultation room"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Her Story */}
      <section className="py-14 sm:py-18">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="space-y-2 mb-6">
            <p className="eyebrow-tracked">Her story</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1C3358]">
              A clinical approach born from real kitchens.
            </h2>
          </div>

          <div className="space-y-5 text-base sm:text-lg text-[#4B5E7B] font-light leading-relaxed">
            {HER_STORY_PARAGRAPHS.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </section>

      {/* What guides every plan (3 columns on Mist) */}
      <section className="py-14 sm:py-18 bg-[#E8EEF2] border-y border-[#1C3358]/10">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="mb-10 space-y-2">
            <p className="eyebrow-tracked">Clinical Philosophy</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1C3358]">
              What guides every plan.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHAT_GUIDES_EVERY_PLAN.map((pillar, i) => (
              <div
                key={pillar.title}
                className="rounded-[22px] bg-white border border-[#1C3358]/10 p-7 space-y-3 shadow-card"
              >
                <span className="font-serif text-xl italic text-[#197A6B]">
                  0{i + 1}
                </span>
                <h3 className="font-serif text-2xl font-normal text-[#1C3358]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#4B5E7B] font-light leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training, Practice & Books */}
      <section className="py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Credentials */}
          <div className="lg:col-span-5 space-y-5">
            <p className="eyebrow-tracked">Credentials</p>
            <h2 className="font-serif text-3xl font-light text-[#1C3358]">
              Training and practice.
            </h2>
            <ul className="space-y-3 pt-2">
              {CREDENTIALS.map((cred) => (
                <li
                  key={cred}
                  className="flex items-start gap-3 rounded-2xl bg-white border border-[#1C3358]/10 p-4 text-sm text-[#1C3358]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#197A6B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Published Books */}
          <div className="lg:col-span-7 space-y-5">
            <p className="eyebrow-tracked">Books</p>
            <h2 className="font-serif text-3xl font-light text-[#1C3358]">
              Written for your pantry shelf.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              {BOOKS_PUBLISHED.map((book) => (
                <div
                  key={book.title}
                  className="rounded-[22px] bg-[#EFE6C8]/65 border border-[#C6A24A]/35 p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="relative h-44 rounded-2xl overflow-hidden bg-white border border-[#1C3358]/10">
                      <Image
                        src={book.image}
                        alt={book.title}
                        fill
                        sizes="300px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#6D5A28]">
                        {book.subtitle}
                      </p>
                      <h3 className="font-serif text-2xl font-normal text-[#1C3358] mt-1">
                        {book.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#4B5E7B] font-light leading-relaxed">
                      {book.desc}
                    </p>
                  </div>

                  <a
                    href={book.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#197A6B] hover:text-[#0F3D35]"
                  >
                    <span>Find it on Amazon</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recognition & Press */}
      <section
        id="recognition"
        className="py-14 sm:py-16 bg-white border-y border-[#1C3358]/10"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="eyebrow-tracked">Recognition</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1C3358]">
              Awards &amp; national media.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {AWARDS_AND_PRESS.awards.map((award) => (
              <div
                key={award}
                className="rounded-2xl bg-[#FAF8F3] border border-[#1C3358]/10 p-5 flex items-start gap-3"
              >
                <Award
                  className="w-5 h-5 text-[#C6A24A] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm text-[#1C3358] leading-relaxed">{award}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {AWARDS_AND_PRESS.pressLogos.map((logo) => (
              <a
                key={logo.name}
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-[#1C3358]/10 bg-[#FAF8F3] px-4 py-4 text-center font-serif text-sm tracking-wider text-[#1C3358] hover:border-[#197A6B] hover:text-[#197A6B] transition-colors"
              >
                {logo.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Your Care Team */}
      <section className="py-14 sm:py-18">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-10 space-y-2">
            <p className="eyebrow-tracked">Clinicians</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#1C3358]">
              Your care team.
            </h2>
            <p className="text-base text-[#4B5E7B] font-light">
              Every plan is overseen by Lovneet alongside senior clinical
              dietitians trained in endocrinology, gut care, and maternal health.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CARE_TEAM.map((member) => (
              <div
                key={member.id}
                className="rounded-[22px] bg-white border border-[#1C3358]/10 overflow-hidden shadow-card flex flex-col"
              >
                <div className="relative aspect-[4/3.6] bg-[#E8EEF2]">
                  <Image
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-2.5 flex-1">
                  <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-[#6D5A28]">
                    {member.experience}
                  </span>
                  <h3 className="font-serif text-2xl font-normal text-[#1C3358]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#197A6B]">
                    {member.role}
                  </p>
                  <p className="text-sm text-[#4B5E7B] font-light leading-relaxed pt-1">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark CTA Band */}
      <section className="pb-16 sm:pb-20 px-5 sm:px-8 lg:px-10">
        <div className="max-w-[1320px] mx-auto dark-band rounded-[22px] p-8 sm:p-14 text-center space-y-5 shadow-lift">
          <p className="eyebrow-tracked text-[#C6A24A]">Next Step</p>
          <h2 className="font-serif text-3xl sm:text-5xl font-light text-white">
            Ready when you are.
          </h2>
          <p className="text-base text-[#FAF8F3]/80 font-light max-w-xl mx-auto">
            Share your health focus and preferred reply channel—no payment gates
            upfront.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3.5 pt-2">
            <Link
              href="/enquire"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#197A6B] text-white text-sm font-medium hover:bg-[#136054] transition-colors"
            >
              <span>Request a consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/programs"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/25 bg-white/10 text-white text-sm font-normal hover:bg-white/15 transition-colors"
            >
              <span>Explore Care Programs</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
