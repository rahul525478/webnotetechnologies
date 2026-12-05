"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import type { BlogPost } from "@/data/company";
import AnimatedTabs from "@/components/ui/AnimatedTabs";
import { SpotlightGlassCard } from "@/components/motion/LightMotionPrimitives";

export function BlogsCatalogClient({ posts }: { posts: BlogPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const tabs = useMemo(() => {
    const uniqueCats = Array.from(new Set(posts.map((p) => p.category)));
    return [
      { id: "All", label: `All (${posts.length})` },
      ...uniqueCats.map((cat) => ({ id: cat, label: cat })),
    ];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  return (
    <div className="space-y-10">
      <div className="flex justify-center">
        <AnimatedTabs
          tabs={tabs}
          activeTab={selectedCategory}
          onChange={setSelectedCategory}
          variant="pill"
          layoutId="blogs-filter"
          className="shadow-xs"
        />
      </div>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        <AnimatePresence mode="popLayout">
          {filteredPosts.map((post, idx) => {
            const isLead = selectedCategory === "All" && idx === 0 && filteredPosts.length > 2;
            return (
              <motion.article
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, delay: idx * 0.04 }}
                className={isLead ? "md:col-span-2" : ""}
              >
                <SpotlightGlassCard
                  shimmerBorder={isLead}
                  className={`group h-full p-6 sm:p-8 ${
                    isLead
                      ? "bg-gradient-to-br from-white/95 via-blue-50/40 to-indigo-50/40"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="text-xs font-bold text-blue-700 bg-blue-50/90 px-3 py-1 rounded-full border border-blue-200/70 shadow-2xs">
                        {post.category}
                      </span>
                      <span className="text-xs text-slate-500 font-semibold bg-white/90 border border-slate-200/70 px-2.5 py-0.5 rounded-md shadow-2xs">
                        {post.readTime}
                      </span>
                    </div>

                    <h2
                      className={`${
                        isLead ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                      } font-extrabold text-slate-900 mb-3 tracking-tight group-hover:text-blue-600 transition-colors`}
                    >
                      {post.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 mb-6 leading-relaxed font-normal max-w-3xl">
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
                      className="inline-flex items-center text-xs font-bold text-blue-700 hover:text-blue-900 group-hover:translate-x-1 transition-all"
                    >
                      <span>Read Article</span>
                      <span className="ml-1">&rarr;</span>
                    </Link>
                  </div>
                </SpotlightGlassCard>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
