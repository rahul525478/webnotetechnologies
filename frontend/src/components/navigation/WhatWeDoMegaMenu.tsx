"use client";

import React, { forwardRef } from "react";
import Link from "next/link";
import { SERVICES_CATALOG } from "@/data/company";
import {
  GlobeIcon,
  SmartphoneIcon,
  CodeIcon,
  LayersIcon,
  TrendingUpIcon,
  SparklesIcon,
  ServerIcon,
  ArrowUpRightIcon,
} from "./Icons";

interface WhatWeDoMegaMenuProps {
  onItemClick?: () => void;
}

const getServiceIcon = (slug: string) => {
  switch (slug) {
    case "web-development":
      return <GlobeIcon className="text-stone-700 group-hover:text-blue-600 transition-colors" size={18} />;
    case "mobile-app-development":
      return <SmartphoneIcon className="text-stone-700 group-hover:text-blue-600 transition-colors" size={18} />;
    case "digital-marketing":
    case "seo-services":
      return <TrendingUpIcon className="text-stone-700 group-hover:text-blue-600 transition-colors" size={18} />;
    case "ai-automation":
      return <SparklesIcon className="text-stone-700 group-hover:text-blue-600 transition-colors" size={18} />;
    case "custom-software-saas":
      return <LayersIcon className="text-stone-700 group-hover:text-blue-600 transition-colors" size={18} />;
    case "cloud-hosting-maintenance":
      return <ServerIcon className="text-stone-700 group-hover:text-blue-600 transition-colors" size={18} />;
    default:
      return <CodeIcon className="text-stone-700 group-hover:text-blue-600 transition-colors" size={18} />;
  }
};

export const WhatWeDoMegaMenu = forwardRef<HTMLDivElement, WhatWeDoMegaMenuProps>(
  ({ onItemClick }, ref) => {
    return (
      <div
        ref={ref}
        role="region"
        aria-label="What We Do Mega Menu"
        className="w-full max-w-7xl mx-auto rounded-3xl bg-[#f5f7fc]/96 backdrop-blur-2xl border border-[#181520]/10 shadow-[0_24px_60px_-12px_rgba(24,21,32,0.12)] p-6 lg:p-8 text-[#181520]"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-5 mb-6 border-b border-[#181520]/10 gap-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="px-3 py-0.5 text-[10px] uppercase font-bold tracking-[0.14em] rounded-full bg-white text-[#2563eb] border border-[#181520]/10 shadow-2xs">
                Services Directory
              </span>
              <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#5d606e]">
                Enterprise Capabilities &amp; Global Solutions
              </h3>
            </div>
            <p className="text-sm text-[#5d606e] mt-1.5">
              Scalable digital engineering, autonomous AI workflows, and ROI-driven US market growth
            </p>
          </div>
          <Link
            href="/what-we-do"
            onClick={onItemClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#181520] hover:bg-[#2563eb] text-xs font-bold text-white transition-all duration-200 group/link shrink-0"
          >
            <span>Explore all services</span>
            <ArrowUpRightIcon size={14} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SERVICES_CATALOG.map((service, idx) => (
            <Link
              key={service.slug}
              href={`/what-we-do/${service.slug}`}
              onClick={onItemClick}
              className="group flex items-start gap-3.5 p-3.5 rounded-2xl bg-white/60 hover:bg-white border border-transparent hover:border-[#2563eb]/25 hover:shadow-[0_10px_24px_-8px_rgba(37,99,235,0.12)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="flex-shrink-0 mt-0.5 p-2.5 rounded-xl bg-white border border-[#181520]/10 group-hover:border-[#2563eb]/40 group-hover:bg-blue-50/60 group-hover:scale-105 transition-all duration-200">
                {getServiceIcon(service.slug)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="font-display text-sm font-bold text-[#181520] group-hover:text-[#2563eb] transition-colors truncate">
                      {service.title}
                    </span>
                    {service.marketFocus && (
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/70 shrink-0">
                        US Focus
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#5d606e]/70 group-hover:text-[#2563eb] shrink-0">
                    0{idx + 1}
                  </span>
                </div>
                <p className="text-xs text-[#5d606e] line-clamp-2 mt-1 leading-relaxed group-hover:text-[#181520]/80 transition-colors">
                  {service.shortDesc}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-[#181520]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#5d606e] gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>All enterprise engagements backed by dedicated SLAs and ISO-grade security</span>
          </div>
          <Link
            href="/contact"
            onClick={onItemClick}
            className="text-[#181520] hover:text-[#2563eb] font-bold transition-colors"
          >
            Schedule a scope consultation &rarr;
          </Link>
        </div>
      </div>
    );
  }
);

WhatWeDoMegaMenu.displayName = "WhatWeDoMegaMenu";
