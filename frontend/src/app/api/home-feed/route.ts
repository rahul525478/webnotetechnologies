import { NextRequest, NextResponse } from "next/server";
import {
  BLOG_POSTS,
  ENTERPRISE_SHOWCASE_PROJECTS,
  PORTFOLIO_PROJECTS,
} from "@/data/company";

export interface HomeFeedItem {
  id: string;
  kind: "Showcase" | "Case Study" | "Engineering Insight";
  category: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  href: string;
  ctaLabel: string;
}

function buildAllFeedItems(): HomeFeedItem[] {
  const showcaseItems: HomeFeedItem[] = ENTERPRISE_SHOWCASE_PROJECTS.map((p) => ({
    id: `showcase-${p.id}`,
    kind: "Showcase",
    category: p.category,
    title: p.title,
    description: p.description,
    image: p.image,
    tags: p.technologies,
    href: "/contact",
    ctaLabel: "Discuss Similar System",
  }));

  const portfolioItems: HomeFeedItem[] = PORTFOLIO_PROJECTS.map((p) => ({
    id: `portfolio-${p.slug}`,
    kind: "Case Study",
    category: p.deliverableType,
    title: p.title,
    description: p.summary,
    image: "/images/services/custom-software-saas.jpg",
    tags: p.technologies.slice(0, 4),
    href: `/portfolio/${p.slug}`,
    ctaLabel: "View Case Study",
  }));

  const blogItems: HomeFeedItem[] = BLOG_POSTS.map((b) => ({
    id: `blog-${b.slug}`,
    kind: "Engineering Insight",
    category: b.category,
    title: b.title,
    description: b.excerpt,
    image:
      b.category === "AI & Innovation"
        ? "/images/services/ai-automation-agents.jpg"
        : b.category === "Digital Growth"
          ? "/images/services/digital-marketing-growth.jpg"
          : "/images/services/cloud-hosting-maintenance.jpg",
    tags: [b.readTime, b.publishedAt],
    href: `/blogs/${b.slug}`,
    ctaLabel: "Read Article",
  }));

  return [...showcaseItems, ...portfolioItems, ...blogItems];
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get("page") || "1"));
  const limit = Math.min(6, Math.max(1, Number(searchParams.get("limit") || "3")));

  const allItems = buildAllFeedItems();
  const start = (page - 1) * limit;
  const items = allItems.slice(start, start + limit);
  const totalPages = Math.ceil(allItems.length / limit);

  return NextResponse.json({
    items,
    page,
    totalPages,
    totalItems: allItems.length,
    hasMore: page < totalPages,
  });
}
