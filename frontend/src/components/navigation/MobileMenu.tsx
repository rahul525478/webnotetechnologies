"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { COMPANY_CONTACT } from "@/data/company";
import {
  WHAT_WE_DO_MENU_CONFIG,
  TECHNOLOGIES_MENU_CONFIG,
  MegaMenuConfig,
} from "@/data/navigationMenus";
import { NavLogo } from "./NavLogo";
import { ChevronDownIcon, CloseIcon, PhoneCallIcon, ArrowUpRightIcon } from "./Icons";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MobileAccordionSectionProps {
  config: MegaMenuConfig;
  isExpanded: boolean;
  isRouteActive: boolean;
  onToggleSection: () => void;
  activeCategoryId: string | null;
  onToggleCategory: (id: string) => void;
  onNavigate: () => void;
}

function MobileAccordionSection({
  config,
  isExpanded,
  isRouteActive,
  onToggleSection,
  activeCategoryId,
  onToggleCategory,
  onNavigate,
}: MobileAccordionSectionProps) {
  return (
    <div className="rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={onToggleSection}
        aria-expanded={isExpanded}
        className={`w-full flex items-center justify-between min-h-[46px] px-4 py-3 rounded-xl text-base font-semibold transition-colors cursor-pointer ${
          isRouteActive || isExpanded
            ? "bg-blue-50 text-blue-600 font-bold"
            : "text-slate-800 hover:bg-slate-50"
        }`}
      >
        <span>{config.title}</span>
        <ChevronDownIcon
          className={`w-5 h-5 transition-transform duration-200 ${
            isExpanded ? "rotate-180 text-blue-600" : "text-slate-500"
          }`}
        />
      </button>

      {isExpanded && (
        <div className="mt-1.5 p-2.5 bg-slate-50/95 rounded-xl border border-slate-200/80 space-y-1.5">
          {config.categories.map((cat) => {
            const isCatOpen = activeCategoryId === cat.id;
            return (
              <div
                key={cat.id}
                className="rounded-xl bg-white border border-slate-200/70 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => onToggleCategory(cat.id)}
                  aria-expanded={isCatOpen}
                  className={`w-full flex items-center justify-between min-h-[44px] px-3.5 py-2.5 text-sm font-semibold transition-colors cursor-pointer text-left ${
                    isCatOpen
                      ? "text-blue-600 bg-blue-50/50"
                      : "text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  <span>{cat.label}</span>
                  <ChevronDownIcon
                    className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                      isCatOpen ? "rotate-180 text-blue-600" : "text-slate-400"
                    }`}
                  />
                </button>

                {isCatOpen && (
                  <div className="px-2.5 pb-2.5 pt-1 space-y-1 border-t border-slate-100 bg-slate-50/40">
                    {cat.items.map((item) => (
                      <Link
                        key={`${cat.id}-${item.label}`}
                        href={item.href}
                        onClick={onNavigate}
                        className="flex items-center gap-2.5 min-h-[42px] px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-blue-600 hover:bg-white transition-colors"
                      >
                        {item.devicon ? (
                          <i className={`${item.devicon} text-base shrink-0`} aria-hidden="true" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                        )}
                        <span className="truncate">{item.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <Link
            href={config.viewAllHref}
            onClick={onNavigate}
            className="flex items-center justify-between min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-bold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200/70 transition-colors"
          >
            <span>{config.viewAllLabel}</span>
            <span>&rarr;</span>
          </Link>
        </div>
      )}
    </div>
  );
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [openSubmenu, setOpenSubmenu] = useState<"services" | "tech" | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleSection = (section: "services" | "tech") => {
    setOpenSubmenu((prev) => {
      const next = prev === section ? null : section;
      setActiveCategoryId(null);
      return next;
    });
  };

  const toggleCategory = (catId: string) => {
    setActiveCategoryId((prev) => (prev === catId ? null : catId));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 lg:hidden flex flex-col bg-white overflow-y-auto overflow-x-hidden animate-in fade-in duration-200"
    >
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3.5 flex items-center justify-between border-b border-slate-200/90 shadow-2xs">
        <div onClick={onClose}>
          <NavLogo />
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="min-h-[44px] min-w-[44px] p-2.5 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <CloseIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 px-4 sm:px-6 py-6 space-y-6">
        <nav className="space-y-2" aria-label="Mobile Navigation Links">
          <Link
            href="/"
            onClick={onClose}
            className={`flex items-center min-h-[46px] px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              pathname === "/"
                ? "bg-blue-50 text-blue-600 font-bold"
                : "text-slate-800 hover:bg-slate-50"
            }`}
          >
            Home
          </Link>

          <MobileAccordionSection
            config={WHAT_WE_DO_MENU_CONFIG}
            isExpanded={openSubmenu === "services"}
            isRouteActive={pathname.startsWith("/what-we-do")}
            onToggleSection={() => toggleSection("services")}
            activeCategoryId={activeCategoryId}
            onToggleCategory={toggleCategory}
            onNavigate={onClose}
          />

          <MobileAccordionSection
            config={TECHNOLOGIES_MENU_CONFIG}
            isExpanded={openSubmenu === "tech"}
            isRouteActive={pathname.startsWith("/technicals")}
            onToggleSection={() => toggleSection("tech")}
            activeCategoryId={activeCategoryId}
            onToggleCategory={toggleCategory}
            onNavigate={onClose}
          />

          <Link
            href="/portfolio"
            onClick={onClose}
            className={`flex items-center min-h-[46px] px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              pathname.startsWith("/portfolio")
                ? "bg-blue-50 text-blue-600 font-bold"
                : "text-slate-800 hover:bg-slate-50"
            }`}
          >
            Portfolio
          </Link>

          <Link
            href="/blogs"
            onClick={onClose}
            className={`flex items-center min-h-[46px] px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              pathname.startsWith("/blogs")
                ? "bg-blue-50 text-blue-600 font-bold"
                : "text-slate-800 hover:bg-slate-50"
            }`}
          >
            Blogs
          </Link>

          <Link
            href="/career"
            onClick={onClose}
            className={`flex items-center justify-between min-h-[46px] px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              pathname.startsWith("/career")
                ? "bg-blue-50 text-blue-600 font-bold"
                : "text-slate-800 hover:bg-slate-50"
            }`}
          >
            <span>Career</span>
            <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/60">
              Hiring
            </span>
          </Link>

          <Link
            href="/contact"
            onClick={onClose}
            className={`flex items-center min-h-[46px] px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
              pathname === "/contact"
                ? "bg-blue-50 text-blue-600 font-bold"
                : "text-slate-800 hover:bg-slate-50"
            }`}
          >
            Contact
          </Link>
        </nav>

        <div className="pt-6 border-t border-slate-200/80 space-y-4">
          <div className="bg-slate-50/90 p-4 rounded-2xl border border-slate-200/80 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Immediate Inquiries
            </div>
            <a
              href={`tel:${COMPANY_CONTACT.usPhone}`}
              className="flex items-center text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors py-1"
            >
              <PhoneCallIcon className="w-4 h-4 mr-2 text-blue-600 shrink-0" />
              <span>US: {COMPANY_CONTACT.usPhoneDisplay}</span>
            </a>
            <div className="flex flex-col space-y-1.5 pl-6 text-xs text-slate-600">
              <a href={`tel:${COMPANY_CONTACT.indiaPhone1}`} className="hover:text-blue-600">
                IN: {COMPANY_CONTACT.indiaPhone1Display}
              </a>
              <a href={`tel:${COMPANY_CONTACT.indiaPhone2}`} className="hover:text-blue-600">
                IN: {COMPANY_CONTACT.indiaPhone2Display}
              </a>
            </div>
            <a
              href={`mailto:${COMPANY_CONTACT.email}`}
              className="block pt-1 text-xs font-medium text-blue-600 hover:underline"
            >
              {COMPANY_CONTACT.email}
            </a>
          </div>

          <Link
            href="/contact"
            onClick={onClose}
            className="w-full min-h-[48px] flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-lg shadow-blue-600/20 transition-all"
          >
            <span>Start a Project</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
