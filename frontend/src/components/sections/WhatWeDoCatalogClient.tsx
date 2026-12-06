"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import type { SERVICES_CATALOG } from "@/data/company";

type ServiceItem = (typeof SERVICES_CATALOG)[number];
import AnimatedTabs from "@/components/ui/AnimatedTabs";
import { SpotlightGlassCard } from "@/components/motion/LightMotionPrimitives";

export function WhatWeDoCatalogClient({
  services,
}: {
  services: ServiceItem[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const tabs = useMemo(() => {
    const uniqueCats = Array.from(new Set(services.map((s) => s.category)));
    return [
      { id: "All", label: `All (${services.length})` },
      ...uniqueCats.map((cat) => ({ id: cat, label: cat })),
    ];
  }, [services]);

  const filteredServices = useMemo(() => {
    if (selectedCategory === "All") return services;
    return services.filter((s) => s.category === selectedCategory);
  }, [services, selectedCategory]);

  return (
    <div className="space-y-10">
      {/* Interactive 21st.dev AnimatedTabs Filter Bar */}
      <div className="flex justify-center">
        <AnimatedTabs
          tabs={tabs}
          activeTab={selectedCategory}
          onChange={setSelectedCategory}
          variant="pill"
          layoutId="what-we-do-filter"
          className="shadow-xs"
        />
      </div>

      {/* Asymmetric Bento Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service, idx) => {
            const isFeatured =
              selectedCategory === "All" && idx === 0 && filteredServices.length > 2;
            return (
              <motion.div
                key={service.slug}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28, delay: idx * 0.03 }}
                className={isFeatured ? "md:col-span-2" : ""}
              >
                <SpotlightGlassCard
                  shimmerBorder={isFeatured}
                  className={`group h-full p-6 sm:p-8 noomo-glass rounded-2xl ${
                    isFeatured
                      ? "bg-white/75"
                      : ""
                  }`}
                >
                  <div
                    className={
                      isFeatured
                        ? "grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
                        : ""
                    }
                  >
                    <div className={isFeatured ? "lg:col-span-7" : ""}>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#2563eb] bg-white/85 px-3 py-1 rounded-full border border-[#181520]/10 shadow-2xs">
                          {service.category}
                        </span>
                        <span className="text-[#5d606e] group-hover:text-[#2563eb] group-hover:translate-x-1 transition-all font-bold">
                          &rarr;
                        </span>
                      </div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#181520] mb-3 tracking-tight group-hover:text-[#2563eb] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#5d606e] mb-6 leading-relaxed font-normal">
                        {service.fullDesc}
                      </p>
                    </div>

                    <div
                      className={
                        isFeatured
                          ? "lg:col-span-5 bg-white/75 rounded-2xl p-5 border border-[#181520]/10 space-y-5"
                          : "space-y-5 mb-6"
                      }
                    >
                      <div>
                        <div className="text-xs font-bold uppercase tracking-[0.1em] text-[#5d606e] mb-2.5">
                          Key Deliverables
                        </div>
                        <div className="space-y-1.5">
                          {service.deliverables.map((d, i) => (
                            <div
                              key={i}
                              className="flex items-center text-xs text-[#181520]/85 font-medium"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mr-2 shrink-0" />
                              <span>{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-bold uppercase tracking-[0.1em] text-[#5d606e] mb-2.5">
                          Included Specialties
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {service.subServices.map((sub, i) => (
                            <span
                              key={i}
                              className="text-xs bg-white/85 border border-[#181520]/10 text-[#181520] px-2.5 py-1 rounded-full font-medium"
                            >
                              {sub}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 mt-5 border-t border-[#181520]/10">
                    <Link
                      href={`/what-we-do/${service.slug}`}
                      className="w-full inline-flex items-center justify-center py-3 px-5 rounded-full text-xs font-bold text-[#181520] hover:text-white bg-white/85 hover:bg-[#181520] border border-[#181520]/15 hover:border-[#181520] transition-all"
                    >
                      <span>View Specifications &amp; Process</span>
                      <span className="ml-1.5">&rarr;</span>
                    </Link>
                  </div>
                </SpotlightGlassCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
