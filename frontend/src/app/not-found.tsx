import React from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center py-20 relative overflow-hidden noomo-canvas text-[#181520]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-xl mx-auto px-4 text-center relative z-10">
        <div className="p-8 sm:p-12 rounded-3xl noomo-glass">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] bg-white/85 text-[#2563eb] border border-[#181520]/10 mb-6 backdrop-blur-sm">
            404 &bull; Page Not Found
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#181520] mb-4 tracking-[-0.03em]">
            Page Not Found
          </h1>
          <p className="text-[#5d606e] text-base mb-8 max-w-md mx-auto leading-relaxed font-normal">
            The requested page could not be located. It may have been relocated during our system upgrade.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="px-7 py-3.5 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all hover:scale-[1.02]"
            >
              Return to Homepage
            </Link>
            <Link
              href="/what-we-do"
              className="px-7 py-3.5 rounded-full bg-white/85 border border-[#181520]/12 hover:bg-white text-[#181520] font-bold text-sm shadow-2xs backdrop-blur-sm transition-all hover:scale-[1.02]"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
