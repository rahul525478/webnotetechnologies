"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MegaMenuConfig, MegaMenuSubItem } from "@/data/navigationMenus";
import {
  GlobeIcon,
  LayersIcon,
  SmartphoneIcon,
  CodeIcon,
  ServerIcon,
  SparklesIcon,
  TrendingUpIcon,
  VideoIcon,
  CheckCircleIcon,
  PhoneCallIcon,
} from "./Icons";

interface SplitMegaMenuProps {
  config: MegaMenuConfig;
  onItemClick: () => void;
}

function renderSubItemIcon(item: MegaMenuSubItem) {
  if (item.devicon) {
    return <i className={`${item.devicon} text-lg leading-none`} aria-hidden="true" />;
  }

  const cls = "w-4 h-4 text-[#2563eb] group-hover:scale-110 transition-transform";
  switch (item.iconKey) {
    case "globe":
      return <GlobeIcon className={cls} />;
    case "layers":
    case "palette":
      return <LayersIcon className={cls} />;
    case "smartphone":
      return <SmartphoneIcon className={cls} />;
    case "code":
    case "cpu":
      return <CodeIcon className={cls} />;
    case "cloud":
      return <ServerIcon className={cls} />;
    case "sparkles":
      return <SparklesIcon className={cls} />;
    case "megaphone":
    case "search":
    case "cart":
      return <TrendingUpIcon className={cls} />;
    case "video":
      return <VideoIcon className={cls} />;
    case "wrench":
    case "file":
    default:
      return <CheckCircleIcon className={cls} />;
  }
}

export function SplitMegaMenu({ config, onItemClick }: SplitMegaMenuProps) {
  const [activeCatId, setActiveCatId] = useState<string>(
    config.categories[0]?.id ?? ""
  );

  const activeCategory =
    config.categories.find((c) => c.id === activeCatId) ?? config.categories[0];

  return (
    <div
      role="region"
      aria-label={`${config.title} Menu`}
      className="w-full max-w-6xl mx-auto rounded-3xl bg-[#f8faff]/98 backdrop-blur-2xl border border-[#181520]/10 shadow-[0_24px_60px_-14px_rgba(24,21,32,0.16)] overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Sidebar: Main Categories */}
        <div className="lg:col-span-4 bg-[#eff4fc]/85 border-r border-[#181520]/8 p-6 flex flex-col justify-between">
          <div>
            <div className="pb-3.5 mb-3.5 border-b border-[#181520]/15 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#181520] tracking-tight">
                {config.title}
              </h2>
            </div>

            <div className="space-y-1" role="tablist" aria-orientation="vertical">
              {config.categories.map((cat) => {
                const isActive = cat.id === activeCategory?.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveCatId(cat.id)}
                    onClick={() => setActiveCatId(cat.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors duration-150 cursor-pointer text-left ${
                      isActive
                        ? "bg-white text-[#2563eb] shadow-2xs border border-[#2563eb]/15"
                        : "text-[#181520]/80 hover:bg-white/70 hover:text-[#2563eb] border border-transparent"
                    }`}
                  >
                    <span className="truncate">{cat.label}</span>
                    <span
                      aria-hidden="true"
                      className={`text-xs font-bold tracking-tighter ml-2 transition-transform duration-150 ${
                        isActive
                          ? "text-[#2563eb] translate-x-0.5"
                          : "text-[#5d606e]/60"
                      }`}
                    >
                      &raquo;
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-[#181520]/10">
            <Link
              href={config.viewAllHref}
              onClick={onItemClick}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563eb] hover:text-[#1d4ed8] transition-colors"
            >
              <span>{config.viewAllLabel}</span>
              <span>&rarr;</span>
            </Link>
          </div>
        </div>

        {/* Middle / Right Section: Subcategories + Bottom Promotional Cards */}
        <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-6 bg-white/75">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-4">
              {activeCategory?.label}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {activeCategory?.items.map((item) => (
                <Link
                  key={`${activeCategory.id}-${item.label}`}
                  href={item.href}
                  onClick={onItemClick}
                  className="group flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#eff4fc]/90 border border-transparent hover:border-[#2563eb]/15 transition-all duration-150"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#eef2fa] border border-[#181520]/8 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:border-[#2563eb]/25 shadow-2xs transition-colors">
                    {renderSubItemIcon(item)}
                  </div>
                  <span className="text-sm font-semibold text-[#181520] group-hover:text-[#2563eb] transition-colors">
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom Promotional Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {config.promoCards.map((card, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl overflow-hidden min-h-[146px] p-5 flex flex-col justify-between group border border-[#181520]/10 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <Image
                  src={card.image}
                  alt={card.heading}
                  fill
                  sizes="360px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-br from-[#0f172a]/90 via-[#181520]/80 to-[#1e293b]/75"
                />
                <h3 className="relative z-10 font-display text-base font-bold text-white leading-snug max-w-[92%]">
                  {card.heading}
                </h3>
                <Link
                  href={card.ctaHref}
                  onClick={onItemClick}
                  className="relative z-10 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#dc2626] hover:bg-[#b91c1c] text-white text-xs font-bold w-fit shadow-sm transition-all duration-200 group-hover:translate-x-0.5"
                >
                  <PhoneCallIcon size={13} />
                  <span>{card.ctaLabel}</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
