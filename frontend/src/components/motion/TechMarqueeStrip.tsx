import React from "react";

export interface MarqueeTechItem {
  name: string;
  icon?: string;
  badge?: string;
}

interface TechMarqueeStripProps {
  eyebrow?: string;
  title?: string;
  row1: MarqueeTechItem[];
  row2?: MarqueeTechItem[];
}

/**
 * Seamless right-to-left scrolling marquee strip for Devicon technology icons
 * or domain-specific capability badges.
 */
export function TechMarqueeStrip({
  eyebrow = "Technology Stack",
  title = "Production-Tested Frameworks & Tooling",
  row1,
  row2,
}: TechMarqueeStripProps) {
  const repeatedRow1 = [...row1, ...row1, ...row1, ...row1];
  const repeatedRow2 = row2 ? [...row2, ...row2, ...row2, ...row2] : null;

  return (
    <section className="py-10 sm:py-12 relative z-10 overflow-hidden bg-white/55 backdrop-blur-xl border-b border-[#181520]/10">
      <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-28 bg-gradient-to-r from-[#e8eef9] to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-28 bg-gradient-to-l from-[#e8eef9] to-transparent z-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 mb-6 text-center">
        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-3.5 py-1 rounded-full border border-[#181520]/10 shadow-2xs">
          {eyebrow}
        </span>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#181520] mt-2.5 tracking-tight">
          {title}
        </h2>
      </div>

      <div className="relative w-full overflow-hidden space-y-3.5">
        <div className="animate-marquee-infinite flex items-center gap-3.5 sm:gap-5 py-1">
          {repeatedRow1.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 border border-[#181520]/10 shadow-2xs backdrop-blur-sm hover:border-[#2563eb]/40 hover:bg-white transition-all duration-200 select-none whitespace-nowrap shrink-0"
            >
              {item.icon ? (
                <i className={`${item.icon} text-lg`} aria-hidden="true" />
              ) : (
                <span className="w-2 h-2 rounded-full bg-[#2563eb] shrink-0" />
              )}
              <span className="text-xs font-bold text-[#181520] tracking-tight">
                {item.name}
              </span>
            </div>
          ))}
        </div>

        {repeatedRow2 && (
          <div className="animate-marquee-slow flex items-center gap-3.5 sm:gap-5 py-1">
            {repeatedRow2.map((item, idx) => (
              <div
                key={`${item.name}-r2-${idx}`}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 border border-[#181520]/10 shadow-2xs backdrop-blur-sm hover:border-[#2563eb]/40 hover:bg-white transition-all duration-200 select-none whitespace-nowrap shrink-0"
              >
                {item.icon ? (
                  <i className={`${item.icon} text-lg`} aria-hidden="true" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-emerald-600 shrink-0" />
                )}
                <span className="text-xs font-bold text-[#181520] tracking-tight">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
