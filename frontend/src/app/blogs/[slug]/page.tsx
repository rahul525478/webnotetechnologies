import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { BLOG_POSTS, COMPANY_CONTACT } from "@/data/company";
import {
  AnimatedGridBackdrop,
  BlurTextReveal,
  FadeSlideIn,
  ScrollProgressBar,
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

export default function BlogDetailPage({ params }: BlogPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[75vh] noomo-canvas" />}>
      <BlogDetailContent params={params} />
    </Suspense>
  );
}

async function BlogDetailContent({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((b) => b.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = BLOG_POSTS.filter((b) => b.slug !== post.slug).slice(0, 2);

  return (
    <div className="noomo-canvas text-[#181520] selection:bg-blue-600/15 selection:text-blue-900">
      <ScrollProgressBar />
      <article className="py-16 sm:py-24 relative overflow-hidden border-b border-[#181520]/10">
        <AnimatedGridBackdrop variant="indigo" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <FadeSlideIn trigger="mount" y={8}>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5d606e] mb-5">
              <Link href="/" className="hover:text-[#2563eb] transition-colors">Home</Link>
              <span>/</span>
              <Link href="/blogs" className="hover:text-[#2563eb] transition-colors">Blogs</Link>
              <span>/</span>
              <span className="text-[#181520] font-bold">{post.category}</span>
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/85 text-[#2563eb] border border-[#181520]/10 shadow-2xs backdrop-blur-sm">
                {post.category}
              </span>
              <span className="text-xs text-[#5d606e] font-semibold bg-white/80 border border-[#181520]/10 px-2.5 py-0.5 rounded-full">
                {post.readTime}
              </span>
              <span className="text-[#181520]/25">&bull;</span>
              <span className="text-xs text-[#5d606e] font-semibold">
                {post.publishedAt}
              </span>
            </div>
          </FadeSlideIn>

          <BlurTextReveal
            text={post.title}
            as="h1"
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06] mb-8"
          />

          <FadeSlideIn trigger="mount" delay={0.14}>
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-10 border-b border-[#181520]/12">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-full bg-white/90 text-[#2563eb] border border-[#181520]/10 font-bold flex items-center justify-center text-sm shrink-0">
                  WN
                </div>
                <div>
                  <div className="font-bold text-[#181520] text-sm tracking-tight">{post.author}</div>
                  <div className="text-xs text-[#5d606e] font-medium">Engineering Whitepaper Series</div>
                </div>
              </div>
              <Link
                href="/blogs"
                className="text-xs font-bold text-[#181520] hover:text-[#2563eb] transition-colors"
              >
                &larr; Back to all articles
              </Link>
            </div>
          </FadeSlideIn>

          <FadeSlideIn trigger="mount" delay={0.2}>
            <div className="space-y-6 text-[#181520]/85 leading-relaxed text-base sm:text-lg">
              <SpotlightGlassCard hoverLift={false} className="p-6 noomo-glass rounded-2xl text-[#181520] font-normal italic mb-8">
                {post.excerpt}
              </SpotlightGlassCard>

              {post.content.map((paragraph, idx) => (
                <p key={idx} className="leading-relaxed font-normal">
                  {paragraph}
                </p>
              ))}

              <SpotlightGlassCard hoverLift={false} className="my-10 p-6 sm:p-8 noomo-glass rounded-3xl space-y-4">
                <h3 className="font-display text-lg font-bold text-[#181520] tracking-tight">
                  Key Takeaways for Technical Leadership
                </h3>
                <ul className="space-y-2.5 text-sm text-[#5d606e] list-disc list-inside font-normal">
                  <li>Production architectures must prioritize predictability and deterministic fallbacks over novelty.</li>
                  <li>Instrumenting end-to-end telemetry early saves dozens of engineering hours during critical scaling events.</li>
                  <li>Aligning engineering sprints directly to revenue objectives drives superior long-term business returns.</li>
                </ul>
              </SpotlightGlassCard>
            </div>

            <div className="mt-14 pt-8 border-t border-[#181520]/12 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm text-[#5d606e] font-normal text-center sm:text-left">
                Have feedback on this publication? Reach our editorial team at{" "}
                <a href={`mailto:${COMPANY_CONTACT.email}`} className="text-[#2563eb] font-bold hover:underline">
                  {COMPANY_CONTACT.email}
                </a>
              </div>
              <Link
                href="/contact"
                className="w-full sm:w-auto text-center px-7 py-3.5 rounded-full bg-[#181520] text-white text-xs font-bold hover:bg-[#2563eb] shadow-md transition-all hover:scale-[1.02] shrink-0"
              >
                Schedule Technical Discussion
              </Link>
            </div>
          </FadeSlideIn>
        </div>
      </article>

      <section className="py-16 sm:py-24 relative overflow-hidden bg-white/45 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <FadeSlideIn>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mb-8 tracking-tight">
              Related Whitepapers
            </h2>
          </FadeSlideIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {relatedPosts.map((rel, idx) => (
              <FadeSlideIn key={rel.slug} delay={idx * 0.06} className="h-full">
                <Link href={`/blogs/${rel.slug}`} className="block h-full group">
                  <SpotlightGlassCard className="p-6 sm:p-8 h-full noomo-glass rounded-2xl">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb] bg-white/85 px-2.5 py-1 rounded-full border border-[#181520]/10">
                        {rel.category}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#181520] mt-3 group-hover:text-[#2563eb] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-[#5d606e] mt-2 line-clamp-2 leading-relaxed">
                        {rel.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#181520]/10 flex items-center justify-between text-xs font-bold text-[#181520] group-hover:text-[#2563eb]">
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
