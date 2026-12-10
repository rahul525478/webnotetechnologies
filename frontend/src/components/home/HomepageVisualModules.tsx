"use client";

import React, { useState } from "react";

const ARCH_NODES = [
  {
    id: "edge",
    label: "Edge Frontend",
    sub: "Next.js 16 · React 19",
    badge: "01",
    color: "text-[#2563eb] bg-blue-50 border-blue-200/80",
  },
  {
    id: "api",
    label: "API & Auth Mesh",
    sub: "Node.js · GraphQL · REST",
    badge: "02",
    color: "text-[#0d9488] bg-teal-50 border-teal-200/80",
  },
  {
    id: "ai",
    label: "AI & Automation",
    sub: "LLM Agents · Vector RAG",
    badge: "03",
    color: "text-[#2563eb] bg-sky-50 border-sky-200/80",
  },
  {
    id: "cloud",
    label: "Cloud & Data",
    sub: "AWS · Docker · PostgreSQL",
    badge: "04",
    color: "text-[#0d9488] bg-emerald-50 border-emerald-200/80",
  },
];

export function EngineeringArchitectureVisual() {
  const [activeNode, setActiveNode] = useState("edge");

  return (
    <div className="rounded-3xl bg-white/95 border border-[#141820]/10 p-6 sm:p-8 shadow-[0_20px_50px_-18px_rgba(37,99,235,0.14)] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-teal-300/15 blur-3xl"
      />

      <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-[#141820]/10">
        <div>
          <span className="font-ibm-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0d9488]">
            System Topology
          </span>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#141820] mt-0.5">
            Connected Full-Stack Pipeline
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eef4fb] border border-[#2563eb]/20 font-ibm-mono text-[11px] font-semibold text-[#141820]">
          <span className="w-2 h-2 rounded-full bg-[#84cc16]" />
          <span>Active Mesh</span>
        </span>
      </div>

      {/* Connected Node Diagram */}
      <div className="relative">
        <svg
          className="hidden sm:block w-full h-10 mb-1"
          viewBox="0 0 600 40"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M75 36 V16 H525 V36"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <path
            d="M225 16 V36 M375 16 V36"
            stroke="#cbd5e1"
            strokeWidth="1.5"
          />
          <path
            d="M75 36 V16 H525 V36"
            stroke="#2563eb"
            strokeWidth="2"
            strokeDasharray="8 10"
            className="animate-[dashFlow_6s_linear_infinite]"
          />
        </svg>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {ARCH_NODES.map((node) => {
            const selected = activeNode === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveNode(node.id)}
                onFocus={() => setActiveNode(node.id)}
                onClick={() => setActiveNode(node.id)}
                className={`text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  selected
                    ? "bg-[#eef4fb] border-[#2563eb]/45 shadow-sm -translate-y-0.5"
                    : "bg-[#faf8f5]/80 border-[#141820]/10 hover:border-[#0d9488]/40"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`font-ibm-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${node.color}`}
                  >
                    NODE {node.badge}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full transition-colors ${
                      selected ? "bg-[#2563eb]" : "bg-[#0d9488]/50"
                    }`}
                  />
                </div>
                <div className="font-display text-base font-bold text-[#141820]">
                  {node.label}
                </div>
                <div className="font-ibm-mono text-xs text-[#525866] mt-1">
                  {node.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-[#141820]/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#525866]">
        <span className="font-ibm-mono">
          Protocol: TLS 1.3 · Edge Cache · Automated CI/CD
        </span>
        <span className="font-semibold text-[#2563eb]">
          Zero-Downtime Architecture
        </span>
      </div>
    </div>
  );
}

export function MarketingGeoAnalyticsVisual() {
  return (
    <div className="rounded-3xl bg-white/95 border border-[#141820]/10 p-6 sm:p-8 shadow-[0_24px_60px_-18px_rgba(37,99,235,0.14)] relative overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <span className="font-ibm-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2563eb]">
            Search &amp; GEO Visibility
          </span>
          <h3 className="font-display text-lg sm:text-xl font-bold text-[#141820] mt-0.5">
            Multi-Channel Acquisition Funnel
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 border border-teal-200/80 font-ibm-mono text-[11px] font-semibold text-[#0d9488]">
          <span className="w-2 h-2 rounded-full bg-[#84cc16]" />
          <span>SEO + GEO Ready</span>
        </span>
      </div>

      {/* Light Animated SVG Line Chart */}
      <div className="rounded-2xl bg-[#eef4fb]/75 border border-[#2563eb]/15 p-4 mb-5">
        <div className="flex items-center justify-between text-[11px] font-ibm-mono text-[#525866] mb-2">
          <span>Organic &amp; AI Citation Momentum</span>
          <span className="text-[#0d9488] font-semibold">Indexed Trajectory</span>
        </div>
        <svg
          viewBox="0 0 420 120"
          className="w-full h-28 overflow-visible"
          aria-label="Search visibility and conversion trajectory chart"
        >
          <defs>
            <linearGradient id="geoAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          <line x1="0" y1="30" x2="420" y2="30" stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1" />
          <line x1="0" y1="65" x2="420" y2="65" stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1" />
          <line x1="0" y1="100" x2="420" y2="100" stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1" />

          <path
            d="M0 98 C65 92, 105 74, 160 66 C220 56, 265 42, 320 26 C360 15, 390 12, 420 8 L420 112 L0 112 Z"
            fill="url(#geoAreaGrad)"
          />
          <path
            data-chart-line
            d="M0 98 C65 92, 105 74, 160 66 C220 56, 265 42, 320 26 C360 15, 390 12, 420 8"
            fill="none"
            stroke="#2563eb"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="160" cy="66" r="4.5" fill="#0d9488" stroke="#ffffff" strokeWidth="2" />
          <circle cx="320" cy="26" r="4.5" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
          <circle cx="420" cy="8" r="5" fill="#84cc16" stroke="#ffffff" strokeWidth="2" />
        </svg>
      </div>

      {/* Funnel Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-xl bg-[#faf8f5] border border-[#141820]/10">
          <div className="font-ibm-mono text-[11px] font-bold text-[#2563eb]">
            01 · DISCOVERY
          </div>
          <div className="text-sm font-bold text-[#141820] mt-1">
            Technical SEO
          </div>
          <div className="text-xs text-[#525866] mt-0.5">
            Schema &amp; Core Vitals
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#faf8f5] border border-[#141820]/10">
          <div className="font-ibm-mono text-[11px] font-bold text-[#0d9488]">
            02 · AUTHORITY
          </div>
          <div className="text-sm font-bold text-[#141820] mt-1">
            GEO Citations
          </div>
          <div className="text-xs text-[#525866] mt-0.5">
            ChatGPT &amp; Gemini Ready
          </div>
        </div>
        <div className="p-3.5 rounded-xl bg-[#faf8f5] border border-[#141820]/10">
          <div className="font-ibm-mono text-[11px] font-bold text-[#2563eb]">
            03 · CONVERSION
          </div>
          <div className="text-sm font-bold text-[#141820] mt-1">
            CRO &amp; Paid Ads
          </div>
          <div className="text-xs text-[#525866] mt-0.5">
            High-Intent Lead Capture
          </div>
        </div>
      </div>
    </div>
  );
}
