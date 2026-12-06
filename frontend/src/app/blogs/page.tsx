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
    <div className="noomo-canvas text-[#181520] selection:bg-blue-600/15 selection:text-blue-900">
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#181520]/10">
        <AnimatedGridBackdrop variant="indigo" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 text-center">
          <FadeSlideIn trigger="mount" y={10}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] text-[#181520] bg-white/85 border border-[#181520]/10 mb-6 shadow-2xs backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
              <span>Engineering &amp; Strategy Publications</span>
            </div>
          </FadeSlideIn>

          <BlurTextReveal
            text="Technical Research, Architecture Guides & Market Insights"
            as="h1"
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06] mb-6"
          />

          <FadeSlideIn trigger="mount" delay={0.16}>
            <p className="text-base sm:text-lg text-[#5d606e] leading-relaxed max-w-2xl mx-auto font-normal">
              Essays and technical whitepapers authored by our lead software architects, AI researchers, and digital growth strategists.
            </p>
          </FadeSlideIn>
        </div>
      </section>

      <section className="py-20 sm:py-28 relative overflow-hidden bg-white/45 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <BlogsCatalogClient posts={BLOG_POSTS} />
        </div>
      </section>

      <section className="py-16 sm:py-24 relative overflow-hidden noomo-canvas border-t border-[#181520]/10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-10 text-center relative z-10">
          <FadeSlideIn>
            <SpotlightGlassCard
              shimmerBorder
              hoverLift={false}
              className="p-8 sm:p-12 rounded-3xl noomo-glass"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mb-4 tracking-tight">
                Stay Ahead of Emerging Engineering Paradigms
              </h2>
              <p className="text-[#5d606e] mb-8 leading-relaxed text-sm font-normal">
                We publish quarterly deep-dives on LLM evaluation, Next.js optimization, and international digital growth strategies.
              </p>
              <div className="flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-8 py-3.5 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all hover:scale-[1.02]"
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
