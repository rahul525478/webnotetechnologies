"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import type { PortfolioProject } from "@/data/company";
import { getTechDeviconClass } from "@/lib/devicon";
import AnimatedTabs from "@/components/ui/AnimatedTabs";
import { SpotlightGlassCard } from "@/components/motion/LightMotionPrimitives";

export function PortfolioCatalogClient({
  projects,
}: {
  projects: PortfolioProject[];
}) {
  const [selectedType, setSelectedType] = useState<string>("All");

  const tabs = useMemo(() => {
    const uniqueTypes = Array.from(
      new Set(projects.map((p) => p.deliverableType))
    );
    return [
      { id: "All", label: `All (${projects.length})` },
      ...uniqueTypes.map((t) => ({ id: t, label: t })),
    ];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedType === "All") return projects;
    return projects.filter((p) => p.deliverableType === selectedType);
  }, [projects, selectedType]);

  return (
    <div className="space-y-10">
      <div className="flex justify-center">
        <AnimatedTabs
          tabs={tabs}
          activeTab={selectedType}
          onChange={setSelectedType}
          variant="pill"
          layoutId="portfolio-filter"
          className="shadow-xs"
        />
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((item, idx) => (
            <motion.div
              key={item.slug}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, delay: idx * 0.04 }}
            >
              <SpotlightGlassCard
                shimmerBorder={idx === 0}
                className="group h-full overflow-hidden"
              >
                {/* Top Benchmark Strip */}
                <div className="bg-gradient-to-r from-blue-50/85 via-white to-indigo-50/85 px-5 sm:px-8 py-4 border-b border-slate-200/70">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-blue-700 bg-white px-3 py-1 rounded-full border border-blue-200/80 shadow-2xs">
                      {item.deliverableType}
                    </span>
                    <span className="text-xs text-slate-600 font-semibold bg-white/90 border border-slate-200/80 px-2.5 py-1 rounded-md shadow-2xs">
                      {item.clientCategory}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {item.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="text-center p-2.5 rounded-xl bg-white/95 border border-slate-200/70 shadow-2xs"
                      >
                        <div className="text-sm sm:text-base font-extrabold text-emerald-600 tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-3xs sm:text-xs text-slate-500 font-medium truncate mt-0.5">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-8 flex-1">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2 tracking-tight group-hover:text-blue-600 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-sm font-bold text-blue-700 mb-4 tracking-tight">
                    {item.tagline}
                  </p>

                  <p className="text-sm text-slate-600 mb-6 leading-relaxed font-normal">
                    {item.summary}
                  </p>

                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                      Key Highlights
                    </div>
                    <ul className="space-y-1.5 mb-6">
                      {item.features.map((feat, i) => (
                        <li
                          key={i}
                          className="text-xs text-slate-700 font-medium flex items-center"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 shrink-0 shadow-xs" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 text-xs bg-slate-50/90 border border-slate-200/80 text-slate-700 px-2.5 py-1 rounded-md font-medium shadow-2xs"
                      >
                        <i className={`${getTechDeviconClass(tech)} text-xs`} />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-5 sm:p-6 bg-slate-50/70 border-t border-slate-200/70">
                  <Link
                    href={`/portfolio/${item.slug}`}
                    className="w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl text-xs font-bold text-blue-700 hover:text-white bg-blue-50/90 hover:bg-blue-600 border border-blue-200/60 hover:border-blue-600 transition-all shadow-xs"
                  >
                    <span>Read Architecture Review</span>
                    <span className="ml-1.5">&rarr;</span>
                  </Link>
                </div>
              </SpotlightGlassCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
