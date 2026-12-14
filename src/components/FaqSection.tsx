import React from 'react';
import Link from 'next/link';

const CLINICAL_FAQS = [
  {
    q: 'How do online consultations with Lovneet work?',
    a: 'Every client begins by sharing their main health goals, recent blood reports, and daily routine. Our clinical team schedules a comprehensive one-on-one online session (available across India and worldwide via video or call), builds a tailored food strategy around your home kitchen, and supports you with structured follow-ups.',
  },
  {
    q: 'Do I need to give up home-cooked Indian food or starve?',
    a: 'Never. Every plan is built around the food already cooked in your home — dal, roti, rice, sabzi, idli, khichdi, and seasonal produce — combined thoughtfully around your blood sugar, thyroid, gut symptoms, or weight goals. No crash diets or meal-replacement shakes.',
  },
  {
    q: 'Will I have to stop my prescribed doctor’s medication?',
    a: 'No. Nutrition by Lovneet works alongside your physician or endocrinologist, never in place of medical treatment. If you are on medication for diabetes, thyroid, blood pressure, PCOS, or pregnancy, we tailor food timing and nutrients safely around your prescriptions.',
  },
  {
    q: 'Which blood reports or health history should I keep ready?',
    a: 'Recent panels (within the last 3–6 months) such as CBC, HbA1c, fasting insulin/glucose, lipid profile, thyroid panel (TSH, Free T3/T4), vitamin D, B12, iron/ferritin, or liver/kidney tests are helpful — though not mandatory before your enquiry. If needed, our team will guide you on what is relevant.',
  },
  {
    q: 'Are transparent fees shared before anything starts?',
    a: 'Yes. Once you send an enquiry and share your goals, our care team replies within one working day by WhatsApp or email with the recommended program duration, consultation structure, and exact fees before you commit to booking.',
  },
  {
    q: 'Can families, children, or NRI clients outside India consult with you?',
    a: 'Yes. Over 10,000 clients across India, the UAE, the UK, Singapore, Europe, Canada, and the US work with Lovneet and her clinical team online, with meal swaps adapted to locally available groceries.',
  },
];

const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: CLINICAL_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

export const FaqSection: React.FC = () => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10 py-14 scroll-mt-24"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />

      <div className="max-w-2xl mb-8">
        <p className="kick mb-2">Common questions</p>
        <h2
          id="faq-heading"
          className="text-[clamp(30px,3.6vw,44px)] font-light tracking-[-0.025em] leading-[1.08] text-[var(--ink)]"
        >
          Before your{' '}
          <strong className="font-semibold">first consultation.</strong>
        </h2>
        <p className="text-[17px] text-[var(--mut)] mt-3 leading-[1.6]">
          Clear answers on how consultations run, blood tests, medication
          safety, and pricing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CLINICAL_FAQS.map((item, index) => (
          <details
            key={item.q}
            open={index < 2}
            className="group rounded-[20px] bg-[var(--surf)] border border-[var(--line)] p-6 transition-shadow open:shadow-[0_14px_30px_-20px_rgba(0,0,0,0.45)]"
          >
            <summary className="list-none cursor-pointer flex items-start justify-between gap-4 text-[17.5px] font-medium text-[var(--ink)] leading-[1.35]">
              <span>{item.q}</span>
              <span
                aria-hidden="true"
                className="shrink-0 w-7 h-7 rounded-full border border-[var(--line)] text-[var(--pri)] flex items-center justify-center text-base font-normal transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3.5 text-[15.5px] leading-[1.65] text-[var(--mut)] m-0">
              {item.a}
            </p>
          </details>
        ))}
      </div>

      <p className="mt-6 text-[15px] text-[var(--mut)]">
        Still have a specific question about your reports or schedule?{' '}
        <Link
          href="/enquire"
          className="text-[var(--pri)] font-medium underline underline-offset-4 hover:opacity-80"
        >
          Ask Lovneet&rsquo;s care team →
        </Link>
      </p>
    </section>
  );
};
