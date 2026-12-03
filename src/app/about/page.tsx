import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Award, BookOpen } from 'lucide-react';
import { CARE_TEAM, BOOKS_AND_PRESS, CREDENTIALS } from '@/data/team';
import { FAQS } from '@/data/testimonials';
import { PressBar } from '@/components/PressBar';

export const metadata: Metadata = {
  title: 'About — Story, Proof, Care Team, Credentials & FAQ',
  description:
    'Meet Nutritionist Lovneet Batra and the clinical care team. Read her story, books & press features, credentials, and frequently asked questions.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Nutrition by Lovneet',
    description: 'Her story, books & press, care team, credentials, and FAQ.',
    url: '/about',
  },
};

export default function AboutPage() {
  return (
    <div className="bg-[#FBF9F4]">
      {/* 1. Her Story */}
      <section id="story" className="py-14 lg:py-20 border-b border-[#E7E2D5]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
              Her Story &bull; Nutrition by Lovneet
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
              A journey rooted in <br />
              <span className="italic text-[#616B47]">purpose and care.</span>
            </h1>
            <p className="text-sm text-[#5E6459] leading-relaxed">
              Lovneet Batra&apos;s journey began with a clear conviction: real healing happens when nutrition is personalized, rooted in clinical evidence, and built around your home kitchen rather than restriction.
            </p>
            <p className="text-sm text-[#5E6459] leading-relaxed">
              Over 14+ years, she and her care team have transformed 25,000+ lives across PCOS, thyroid health, maternal nourishment, metabolic weight wellness, and gut repair.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/enquire"
                className="px-7 py-3.5 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-colors inline-flex items-center gap-2"
              >
                <span>Enquire With Our Team</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/care-finder"
                className="px-6 py-3.5 rounded-full border border-[#D2CCBC] text-[#2C3026] text-xs font-semibold hover:bg-[#F2EFE6] transition-colors"
              >
                Take Care Finder
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[440px]">
              <img
                src="/images/cropped/note-lovneet.png"
                alt="Nutritionist Lovneet Batra arched portrait"
                className="w-full h-auto block"
              />
            </div>
          </div>
        </div>
      </section>

      <PressBar />

      {/* 2. Books & Press */}
      <section id="books-press" className="py-14 lg:py-20 border-b border-[#E7E2D5]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
              Books &amp; Press
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2C3026]">
              Recognized. Respected. Recommended.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {BOOKS_AND_PRESS.map((item) => (
              <div
                key={item.title}
                className="bg-[#F2EFE6] rounded-3xl border border-[#E5E0D3] p-7 space-y-5"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-[#E5E0D3]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#616B47] font-semibold flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.subtitle}</span>
                  </p>
                  <h3 className="font-serif text-2xl text-[#2C3026]">{item.title}</h3>
                  <p className="text-xs text-[#5E6459] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Care Team */}
      <section id="team" className="py-14 lg:py-20 bg-[#F7F4EC] border-b border-[#E7E2D5]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
              Care Team
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2C3026]">
              Dedicated Clinical Nutritionists
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CARE_TEAM.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-3xl border border-[#EAE4D7] overflow-hidden shadow-card flex flex-col justify-between"
              >
                <div className="aspect-[4/3.6] bg-[#EFECE2] overflow-hidden">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6 space-y-2.5 flex-1">
                  <span className="inline-block text-[10px] uppercase tracking-[0.14em] font-semibold text-[#616B47]">
                    {member.experience}
                  </span>
                  <h3 className="font-serif text-2xl text-[#2C3026]">{member.name}</h3>
                  <p className="text-xs font-semibold text-[#233F16]">{member.role}</p>
                  <p className="text-xs text-[#5E6459] leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Credentials & 5. FAQ */}
      <section id="credentials" className="py-14 lg:py-20">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 bg-[#233F16] text-white rounded-3xl p-8 space-y-5 h-fit">
            <div className="inline-flex items-center gap-2 text-[#A4BD8F] text-xs uppercase tracking-[0.18em] font-semibold">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>Credentials &amp; Proof</span>
            </div>
            <h2 className="font-serif text-3xl text-white">
              Rooted in Science &amp; Clinical Practice
            </h2>
            <ul className="space-y-3 text-xs text-[#D5DEC9]">
              {CREDENTIALS.map((cred) => (
                <li key={cred} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#A4BD8F] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/enquire"
              className="w-full py-3.5 px-6 rounded-full bg-[#F2EFE6] text-[#233F16] text-xs font-semibold hover:bg-white transition-colors inline-flex items-center justify-center gap-2 mt-4"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div id="faq" className="lg:col-span-7 space-y-4">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
              FAQ
            </p>
            <h2 className="font-serif text-3xl text-[#2C3026]">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3 pt-2">
              {FAQS.map((faq, i) => (
                <div key={i} className="bg-white rounded-2xl border border-[#EAE4D7] p-5 space-y-1.5">
                  <h3 className="font-serif text-xl text-[#2C3026]">{faq.question}</h3>
                  <p className="text-xs sm:text-sm text-[#5E6459] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
