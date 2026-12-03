import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { BLOGS, getBlogBySlug } from '@/data/recipes';

export function generateStaticParams() {
  return BLOGS.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogBySlug(params.slug);
  if (!post) return { title: 'Article Not Found' };

  return {
    title: post.title,
    description: post.summary,
    alternates: {
      canonical: `/learn/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Nutrition by Lovneet`,
      description: post.summary,
      url: `/learn/${post.slug}`,
      images: [{ url: post.image }],
    },
  };
}

export default function JournalArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogBySlug(params.slug);
  if (!post) notFound();

  return (
    <article className="bg-[#FBF9F4] py-12 lg:py-16">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          href="/learn"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#616B47] hover:text-[#233F16]"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Learn Hub</span>
        </Link>

        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#616B47] font-semibold">
            <span>{post.category}</span>
            <span>&bull;</span>
            <span>{post.readTime}</span>
            <span>&bull;</span>
            <span>{post.date}</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl text-[#2C3026] leading-[1.08] font-normal">
            {post.title}
          </h1>

          <p className="text-xs text-[#7A8073] font-medium">
            By {post.author}
          </p>
        </header>

        <div className="rounded-3xl overflow-hidden border border-[#E7E2D5] aspect-[16/9] bg-[#EFECE2]">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
        </div>

        <div className="bg-[#F2EFE6] rounded-2xl border border-[#E5E0D3] p-6 space-y-3">
          <h2 className="font-serif text-xl text-[#2C3026]">Clinical Takeaways</h2>
          <ul className="space-y-2 text-xs sm:text-sm text-[#5E6459]">
            {post.keyTakeaways.map((t, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#616B47] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-5 text-sm sm:text-base text-[#3E433A] leading-relaxed">
          {post.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="bg-[#233F16] text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h3 className="font-serif text-2xl">Ready for personalized clinical guidance?</h3>
            <p className="text-xs text-[#D5DEC9] mt-1">
              Turn these principles into a customized protocol for your body.
            </p>
          </div>
          <Link
            href="/enquire"
            className="shrink-0 px-6 py-3 rounded-full bg-[#F2EFE6] text-[#233F16] text-xs font-semibold hover:bg-white transition-colors inline-flex items-center gap-1.5"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
