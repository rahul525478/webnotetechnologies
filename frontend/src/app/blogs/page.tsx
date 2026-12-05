import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { BLOG_POSTS } from "@/data/company";
import {
  AnimatedGridBackdrop,
  BlurTextReveal,
  FadeSlideIn,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";
import { BlogsCatalogClient } from "@/components/sections/BlogsCatalogClient";

export const metadata: Metadata = {
  title: "Blogs & Technical Insights | WebNote Technologies",
  description:
    "Engineering insights, AI architecture breakdowns, Next.js performance deep dives, and US digital marketing strategies from WebNote Technologies.",
};

export default function BlogsPage() {
  return (
    <div className="bg-[#FAF9F6] text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <section className="relative py-16 sm:py-20 overflow-hidden bg-gradient-to-b from-white via-[#F5F8FF] to-[#FAF9F6] border-b border-slate-200/80">
        <AnimatedGridBackdrop variant="indigo" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeSlideIn trigger="mount" y={10}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-700 bg-white/95 border border-blue-200/80 mb-6 shadow-xs backdrop-blur-md">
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <BlogsCatalogClient posts={BLOG_POSTS} />
        </div>
      </section>

      <section className="py-16 sm:py-20 relative overflow-hidden gradient-mesh-cyan border-t border-slate-200/70">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeSlideIn>
            <SpotlightGlassCard
              shimmerBorder
              hoverLift={false}
              className="p-7 sm:p-12 rounded-3xl bg-gradient-to-br from-white/95 via-blue-50/50 to-indigo-50/50"
            >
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
