'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Download, Mail, Check, Sparkles } from 'lucide-react';
import { BLOGS, FREE_EBOOKS, FreeEbook } from '@/data/recipes';
import { trackEvent } from '@/lib/analytics';

export default function LearnHubPage() {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleDownloadEbook = (eb: FreeEbook) => {
    const content = [
      `NUTRITION BY LOVNEET — FREE WELLNESS GUIDE`,
      `Title: ${eb.title}`,
      `Summary: ${eb.subtitle}`,
      ``,
      `Key Topics Covered:`,
      ...eb.topics.map((t, i) => `${i + 1}. ${t}`),
      ``,
      `Ready for a personalized 1:1 protocol? Visit /enquire or email hello@nutritionbylovneet.com`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${eb.id}-${eb.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadedId(eb.id);
    setTimeout(() => setDownloadedId(null), 3000);
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    trackEvent('newsletter_subscribe', { location: 'learn_page' });
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="bg-[#FBF9F4]">
      {/* Header */}
      <section className="py-14 lg:py-20 border-b border-[#E7E2D5]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7A8073] font-semibold">
            Learn &bull; Journal Articles, 5 Free eBooks &amp; Newsletter
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
            Wellness knowledge you can <span className="italic text-[#616B47]">use every day.</span>
          </h1>
          <p className="text-sm text-[#5E6459] max-w-xl mx-auto">
            Evidence-backed journal articles, five complimentary starter guides, and weekly nourishment notes straight to your inbox.
          </p>
        </div>
      </section>

      {/* 1. Journal Articles */}
      <section id="journal" className="py-14 border-b border-[#E7E2D5]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A8073] font-semibold">
                Journal Articles
              </p>
              <h2 className="font-serif text-3xl text-[#2C3026] mt-1">
                Deep-Dive Clinical Reads
              </h2>
            </div>
            <Link
              href="/health-hubs/articles"
              className="text-xs font-semibold text-[#233F16] hover:underline inline-flex items-center gap-1"
            >
              <span>Browse Health Hubs</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOGS.map((blog) => (
              <article
                key={blog.slug}
                className="bg-white rounded-3xl border border-[#EAE4D7] overflow-hidden flex flex-col justify-between shadow-card hover:shadow-lift transition-all group"
              >
                <Link href={`/learn/${blog.slug}`} className="block aspect-[16/10] bg-[#E5E0D3] overflow-hidden">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-[10px] uppercase tracking-[0.16em] text-[#616B47] font-semibold">
                      {blog.category} &bull; {blog.readTime}
                    </span>
                    <h3 className="font-serif text-xl text-[#2C3026] leading-snug">
                      <Link href={`/learn/${blog.slug}`} className="hover:text-[#616B47]">
                        {blog.title}
                      </Link>
                    </h3>
                    <p className="text-xs text-[#5E6459] leading-relaxed">{blog.summary}</p>
                  </div>
                  <Link
                    href={`/learn/${blog.slug}`}
                    className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#233F16] inline-flex items-center gap-1.5 hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 2. 5 Free eBooks */}
      <section id="ebooks" className="py-14 bg-[#F7F4EC] border-b border-[#E7E2D5]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A8073] font-semibold">
              Complimentary Guides
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2C3026]">
              5 Free Clinical eBooks
            </h2>
            <p className="text-xs sm:text-sm text-[#5E6459] max-w-lg">
              Download practical nutrition guides curated by Lovneet Batra and her care team.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FREE_EBOOKS.map((eb) => (
              <div
                key={eb.id}
                className="bg-[#FBF9F4] rounded-3xl border border-[#E5E0D3] p-6 flex flex-col justify-between space-y-5 shadow-card"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#4B5535] text-white text-[9px] font-semibold uppercase tracking-[0.14em]">
                      {eb.highlight}
                    </span>
                    <span className="text-[11px] text-[#7A8073] font-medium">{eb.pages}</span>
                  </div>
                  <span className="block font-serif text-sm text-[#848879]">{eb.number}</span>
                  <h3 className="font-serif text-2xl text-[#2C3026] leading-snug">{eb.title}</h3>
                  <p className="text-xs text-[#5E6459] leading-relaxed">{eb.subtitle}</p>
                  <ul className="space-y-1 text-[11px] text-[#4E5449] pt-1">
                    {eb.topics.map((t) => (
                      <li key={t} className="flex items-center gap-1.5">
                        <BookOpen className="w-3 h-3 text-[#616B47] shrink-0" aria-hidden="true" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownloadEbook(eb)}
                  className="w-full py-3 px-5 rounded-full bg-[#1F441E] text-white text-xs font-semibold hover:bg-[#163115] transition-colors inline-flex items-center justify-center gap-2"
                >
                  {downloadedId === eb.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#A4BD8F]" aria-hidden="true" />
                      <span>Downloaded Guide</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download Free Guide</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Newsletter + Enquire Conversion */}
      <section id="newsletter" className="py-14">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="bg-[#233F16] text-white rounded-3xl p-8 sm:p-10 text-center space-y-5 shadow-lift">
            <Mail className="w-6 h-6 mx-auto text-[#A4BD8F]" aria-hidden="true" />
            <h2 className="font-serif text-3xl sm:text-4xl">
              Stay nourished with weekly wellness notes.
            </h2>
            <p className="text-xs sm:text-sm text-[#D5DEC9] max-w-md mx-auto">
              Receive seasonal Indian recipes, myth-busting clinical research, and gentle habit prompts—never spam.
            </p>

            {subscribed ? (
              <div
                role="status"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#314B22] text-xs text-[#DCE5D2]"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>You&apos;re subscribed to weekly wellness notes!</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto pt-2"
              >
                <input
                  type="email"
                  required
                  aria-label="Email address for newsletter"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full px-5 py-3 rounded-full bg-[#1D3513] border border-[#456235] text-xs text-white placeholder:text-[#98AF86] focus:outline-none focus:ring-2 focus:ring-[#A4BD8F]"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto shrink-0 px-7 py-3 rounded-full bg-[#F2EFE6] text-[#233F16] text-xs font-semibold hover:bg-white transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-[#375528] flex flex-wrap items-center justify-center gap-4 text-xs">
              <Link href="/care-finder" className="text-[#DCE5D2] hover:text-white inline-flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-[#A4BD8F]" aria-hidden="true" />
                <span>Take Care Finder</span>
              </Link>
              <Link href="/enquire" className="text-white font-semibold hover:underline inline-flex items-center gap-1">
                <span>Enquire for 1:1 Care</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
