import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { BLOG_POSTS } from "@/data/company";
import {
  BlurTextReveal,
  FadeSlideIn,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";

export const metadata: Metadata = {
  title: "Blogs & Technical Insights | WebNote Technologies",
  description:
    "Engineering insights, AI architecture breakdowns, Next.js performance deep dives, and US digital marketing strategies from WebNote Technologies.",
};

export default function BlogsPage() {
  return (
    <div className="bg-[#FAF9F6] text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <section className="relative py-16 sm:py-20 overflow-hidden gradient-mesh-indigo border-b border-slate-200/80">
        <div className="absolute top-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-blue-300/30 rounded-full blur-3xl pointer-events-none animate-ambient-glow" />
        <div className="absolute -bottom-24 -left-24 w-72 sm:w-96 h-72 sm:h-96 bg-indigo-300/25 rounded-full blur-3xl pointer-events-none animate-ambient-pulse" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeSlideIn trigger="mount" y={10}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-700 bg-white/90 border border-blue-200/70 mb-6 shadow-xs backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span>Engineering &amp; Strategy Publications</span>
            </div>
          </FadeSlideIn>

          <BlurTextReveal
            text="Technical Research, Architecture Guides & Market Insights"
            as="h1"
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6"
          />

          <FadeSlideIn trigger="mount" delay={0.16}>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
              Essays and technical whitepapers authored by our lead software architects, AI researchers, and digital growth strategists.
            </p>
          </FadeSlideIn>
        </div>
      </section>

      <section className="py-20 sm:py-24 relative overflow-hidden gradient-mesh-blue">
        <div className="absolute top-1/4 -right-32 w-[420px] sm:w-[500px] h-[420px] sm:h-[500px] bg-blue-300/25 rounded-full blur-3xl pointer-events-none animate-ambient-glow" />
        <div className="absolute bottom-1/4 -left-32 w-[420px] sm:w-[500px] h-[420px] sm:h-[500px] bg-cyan-300/25 rounded-full blur-3xl pointer-events-none animate-ambient-pulse" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {BLOG_POSTS.map((post, idx) => (
              <FadeSlideIn key={post.slug} delay={(idx % 2) * 0.08} className="h-full">
                <article className="h-full">
                  <SpotlightGlassCard className="group h-full p-6 sm:p-8">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="text-xs font-bold text-blue-700 bg-blue-50/90 px-3 py-1 rounded-full border border-blue-200/70 shadow-2xs">
                          {post.category}
                        </span>
                        <span className="text-xs text-slate-500 font-semibold bg-white/85 border border-slate-200/70 px-2.5 py-0.5 rounded-md shadow-2xs">
                          {post.readTime}
                        </span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors">
                        {post.title}
                      </h2>

                      <p className="text-sm text-slate-600 mb-6 leading-relaxed font-normal">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-xs text-slate-500 font-medium">
                        <span className="font-bold text-slate-800">{post.author}</span>
                        <span className="mx-1.5">&bull;</span>
                        <span>{post.publishedAt}</span>
                      </div>

                      <Link
                        href={`/blogs/${post.slug}`}
                        className="inline-flex items-center text-xs font-bold text-blue-700 hover:text-blue-900 group-hover:translate-x-0.5 transition-all"
                      >
                        <span>Read Article</span>
                        <span className="ml-1">&rarr;</span>
                      </Link>
                    </div>
                  </SpotlightGlassCard>
                </article>
              </FadeSlideIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 relative overflow-hidden gradient-mesh-cyan border-t border-slate-200/70">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeSlideIn>
            <SpotlightGlassCard hoverLift={false} className="p-7 sm:p-12 rounded-3xl">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Stay Ahead of Emerging Engineering Paradigms
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed text-sm font-normal">
                We publish quarterly deep-dives on LLM evaluation, Next.js optimization, and international digital growth strategies.
              </p>
              <div className="flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-6 py-3 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all hover:scale-[1.01]"
                >
                  <span>Subscribe to Engineering Memo</span>
                </Link>
              </div>
            </SpotlightGlassCard>
          </FadeSlideIn>
        </div>
      </section>
    </div>
  );
}
