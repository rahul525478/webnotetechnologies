"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { NavLogo } from "./NavLogo";
import { WhatWeDoMegaMenu } from "./WhatWeDoMegaMenu";
import { TechnicalsMegaMenu } from "./TechnicalsMegaMenu";
import { MobileMenu } from "./MobileMenu";
import { ChevronDownIcon, MenuIcon, PhoneCallIcon, ArrowUpRightIcon } from "./Icons";

export function Navbar() {
  const [activeMenu, setActiveMenu] = useState<"services" | "tech" | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  const navRef = useRef<HTMLElement>(null);
  const megaMenuContainerRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const hoverOpenTimestampRef = useRef<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (activeMenu && megaMenuContainerRef.current) {
      gsap.fromTo(
        megaMenuContainerRef.current,
        {
          opacity: 0,
          y: 8,
          scale: 0.99,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.22,
          ease: "power2.out",
        }
      );
    }
  }, [activeMenu]);

  const handleMouseEnter = (menu: "services" | "tech") => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    if (activeMenu !== menu) {
      hoverOpenTimestampRef.current = Date.now();
    }
    setActiveMenu(menu);
  };

  const handleTriggerClick = (menu: "services" | "tech") => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    if (activeMenu === menu && Date.now() - hoverOpenTimestampRef.current > 350) {
      setActiveMenu(null);
    } else {
      setActiveMenu(menu);
    }
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 180);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setActiveMenu(null);
    setIsMobileOpen(false);
  }

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "py-2 bg-[#f5f7fc]/90 backdrop-blur-xl border-b border-[#181520]/10 shadow-[0_6px_28px_-6px_rgba(24,21,32,0.06)]"
            : "py-3 bg-[#eef2fa]/75 backdrop-blur-md border-b border-[#181520]/8"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-13 sm:h-14">
            <div className="flex-shrink-0 flex items-center">
              <NavLogo />
            </div>

            <nav
              className="hidden lg:flex items-center gap-1 xl:gap-2"
              aria-label="Main Navigation"
            >
              <Link
                href="/"
                className={`noomo-underline-link px-3.5 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                  pathname === "/"
                    ? "text-[#181520] font-semibold bg-white/80 shadow-2xs"
                    : "text-[#181520]/75 hover:text-[#2563eb]"
                }`}
              >
                <span>Home</span>
              </Link>

              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("services")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  aria-expanded={activeMenu === "services"}
                  aria-haspopup="true"
                  onClick={() => handleTriggerClick("services")}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-semibold rounded-full transition-colors duration-200 cursor-pointer ${
                    pathname.startsWith("/what-we-do") || activeMenu === "services"
                      ? "text-[#181520] bg-white/85 shadow-2xs"
                      : "text-[#181520]/75 hover:text-[#2563eb]"
                  }`}
                >
                  <span>What We Do</span>
                  <ChevronDownIcon
                    size={14}
                    className={`transition-transform duration-200 ${
                      activeMenu === "services" ? "rotate-180 text-[#2563eb]" : "text-[#5d606e]"
                    }`}
                  />
                </button>
              </div>

              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("tech")}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  aria-expanded={activeMenu === "tech"}
                  aria-haspopup="true"
                  onClick={() => handleTriggerClick("tech")}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 text-sm font-semibold rounded-full transition-colors duration-200 cursor-pointer ${
                    pathname.startsWith("/technicals") || activeMenu === "tech"
                      ? "text-[#181520] bg-white/85 shadow-2xs"
                      : "text-[#181520]/75 hover:text-[#2563eb]"
                  }`}
                >
                  <span>Technologies</span>
                  <ChevronDownIcon
                    size={14}
                    className={`transition-transform duration-200 ${
                      activeMenu === "tech" ? "rotate-180 text-[#2563eb]" : "text-[#5d606e]"
                    }`}
                  />
                </button>
              </div>

              <Link
                href="/portfolio"
                className={`noomo-underline-link px-3.5 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                  pathname.startsWith("/portfolio")
                    ? "text-[#181520] font-semibold bg-white/80 shadow-2xs"
                    : "text-[#181520]/75 hover:text-[#2563eb]"
                }`}
              >
                <span>Portfolio</span>
              </Link>

              <Link
                href="/blogs"
                className={`noomo-underline-link px-3.5 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                  pathname.startsWith("/blogs")
                    ? "text-[#181520] font-semibold bg-white/80 shadow-2xs"
                    : "text-[#181520]/75 hover:text-[#2563eb]"
                }`}
              >
                <span>Blogs</span>
              </Link>

              <Link
                href="/career"
                className={`noomo-underline-link px-3.5 py-1.5 text-sm font-medium rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                  pathname.startsWith("/career")
                    ? "text-[#181520] font-semibold bg-white/80 shadow-2xs"
                    : "text-[#181520]/75 hover:text-[#2563eb]"
                }`}
              >
                <span>Career</span>
                <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-emerald-50/90 text-emerald-700 border border-emerald-200/70">
                  Hiring
                </span>
              </Link>

              <div className="ml-2 pl-3 border-l border-[#181520]/10">
                <Link
                  href="/contact"
                  className="group relative inline-flex items-center gap-2 px-5 py-2 rounded-full font-semibold text-sm text-white bg-[#181520] hover:bg-[#2563eb] shadow-xs transition-all duration-300 hover:shadow-md hover:shadow-blue-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <PhoneCallIcon size={14} className="relative z-10" />
                  <span className="relative z-10">Contact</span>
                  <ArrowUpRightIcon size={12} className="relative z-10 opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              </div>
            </nav>

            <div className="flex items-center gap-3 lg:hidden">
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#181520] hover:bg-[#2563eb] text-white transition-colors"
              >
                <span>Contact</span>
                <ArrowUpRightIcon size={12} />
              </Link>
              <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMobileOpen}
                className="p-2 rounded-full bg-white/85 border border-[#181520]/12 text-[#181520] hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <MenuIcon size={20} />
              </button>
            </div>
          </div>
        </div>

        {activeMenu && (
          <div
            className="hidden lg:block absolute top-full left-0 right-0 pt-2 px-4 sm:px-6 lg:px-8"
            onMouseEnter={() => {
              if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
            }}
            onMouseLeave={handleMouseLeave}
          >
            <div ref={megaMenuContainerRef}>
              {activeMenu === "services" && (
                <WhatWeDoMegaMenu onItemClick={() => setActiveMenu(null)} />
              )}
              {activeMenu === "tech" && (
                <TechnicalsMegaMenu onItemClick={() => setActiveMenu(null)} />
              )}
            </div>
          </div>
        )}
      </header>

      <MobileMenu
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />
    </>
  );
}
