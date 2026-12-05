import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { BLOG_POSTS, COMPANY_CONTACT } from "@/data/company";
import {
  BlurTextReveal,
  FadeSlideIn,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((b) => b.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: `${post.title} | WebNote Technologies Blog`,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((b) => b.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((b) => b.slug !== post.slug).slice(0, 2);

  return (
    <div className="bg-[#FAF9F6] text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <article className="py-16 sm:py-20 relative overflow-hidden gradient-mesh-indigo border-b border-slate-200/80">
        <div className="absolute top-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none animate-ambient-glow" />
        <div className="absolute -bottom-20 -left-20 w-72 sm:w-96 h-72 sm:h-96 bg-indigo-300/25 rounded-full blur-3xl pointer-events-none animate-ambient-pulse" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeSlideIn trigger="mount" y={8}>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 mb-5">
              <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
              <span>/</span>
              <Link href="/blogs" className="hover:text-blue-600 transition-colors">Blogs</Link>
              <span>/</span>
              <span className="text-blue-700 font-bold">{post.category}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold bg-white/90 text-blue-700 border border-blue-200/70 shadow-xs backdrop-blur-sm">
                {post.category}
              </span>
              <span className="text-xs text-slate-500 font-semibold bg-white/85 border border-slate-200/70 px-2.5 py-0.5 rounded-md shadow-2xs">
                {post.readTime}
              </span>
              <span className="text-slate-300">&bull;</span>
              <span className="text-xs text-slate-500 font-semibold">
                {post.publishedAt}
              </span>
            </div>
          </FadeSlideIn>

          <BlurTextReveal
            text={post.title}
            as="h1"
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-8"
          />

          <FadeSlideIn trigger="mount" delay={0.14}>
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-slate-200/80">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 border border-blue-200/80 font-extrabold flex items-center justify-center text-sm shadow-2xs shrink-0">
                  WN
                </div>
                <div>
                  <div className="font-extrabold text-slate-900 text-sm tracking-tight">{post.author}</div>
                  <div className="text-xs text-slate-500 font-medium">Engineering Whitepaper Series</div>
                </div>
              </div>
              <Link
                href="/blogs"
                className="text-xs font-bold text-blue-700 hover:text-blue-900 transition-colors"
              >
                &larr; Back to all articles
              </Link>
            </div>
          </FadeSlideIn>

          <FadeSlideIn trigger="mount" delay={0.2}>
            <div className="space-y-6 text-slate-700 leading-relaxed text-base sm:text-lg">
              <SpotlightGlassCard hoverLift={false} className="p-6 text-slate-800 font-normal italic mb-8">
                {post.excerpt}
              </SpotlightGlassCard>

              {post.content.map((paragraph, idx) => (
                <p key={idx} className="leading-relaxed font-normal">
                  {paragraph}
                </p>
              ))}

              <SpotlightGlassCard hoverLift={false} className="my-10 p-6 sm:p-8 rounded-3xl space-y-4">
                <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                  Key Takeaways for Technical Leadership
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-700 list-disc list-inside font-normal">
                  <li>Production architectures must prioritize predictability and deterministic fallbacks over novelty.</li>
                  <li>Instrumenting end-to-end telemetry early saves dozens of engineering hours during critical scaling events.</li>
                  <li>Aligning engineering sprints directly to revenue objectives drives superior long-term business returns.</li>
                </ul>
              </SpotlightGlassCard>
            </div>

            <div className="mt-14 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-slate-600 font-normal text-center sm:text-left">
                Have feedback on this publication? Reach our editorial team at{" "}
                <a href={`mailto:${COMPANY_CONTACT.email}`} className="text-blue-700 font-bold hover:underline">
                  {COMPANY_CONTACT.email}
                </a>
              </div>
              <Link
                href="/contact"
                className="w-full sm:w-auto text-center px-6 py-3 rounded-xl bg-[#151514] text-white text-xs font-bold hover:bg-black shadow-md transition-all hover:scale-[1.01] shrink-0"
              >
                Schedule Technical Discussion
              </Link>
            </div>
          </FadeSlideIn>
        </div>
      </article>

      <section className="py-16 sm:py-20 relative overflow-hidden gradient-mesh-cyan border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeSlideIn>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8 tracking-tight">
              Related Whitepapers
            </h2>
          </FadeSlideIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {relatedPosts.map((rel, idx) => (
              <FadeSlideIn key={rel.slug} delay={idx * 0.06} className="h-full">
                <Link href={`/blogs/${rel.slug}`} className="block h-full group">
                  <SpotlightGlassCard className="p-6 sm:p-8 h-full">
                    <div>
                      <span className="text-xs font-bold text-blue-700 bg-blue-50/90 px-2.5 py-1 rounded-md border border-blue-200/60 shadow-2xs">
                        {rel.category}
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-3 group-hover:text-blue-600 transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                        {rel.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-blue-600">
                      <span>Read full article</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                    </div>
                  </SpotlightGlassCard>
                </Link>
              </FadeSlideIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
