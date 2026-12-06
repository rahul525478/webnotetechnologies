"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CAREER_OPENINGS, COMPANY_CONTACT } from "@/data/company";
import { Hero3DCanvas } from "@/components/canvas3d/Hero3DCanvas";
import AnimatedTabs from "@/components/ui/AnimatedTabs";
import {
  AnimatedGridBackdrop,
  BlurTextReveal,
  FadeSlideIn,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";
import { NoomoParallaxFrame } from "@/components/motion/NoomoMotion";

export default function CareerPage() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All");
  const [selectedRole, setSelectedRole] = useState(CAREER_OPENINGS[0].title);

  const departmentTabs = useMemo(() => {
    const uniqueDepts = Array.from(
      new Set(CAREER_OPENINGS.map((r) => r.department))
    );
    return [
      { id: "All", label: `All (${CAREER_OPENINGS.length})` },
      ...uniqueDepts.map((dept) => ({ id: dept, label: dept })),
    ];
  }, []);

  const filteredOpenings = useMemo(() => {
    if (selectedDepartment === "All") return CAREER_OPENINGS;
    return CAREER_OPENINGS.filter((r) => r.department === selectedDepartment);
  }, [selectedDepartment]);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    portfolioUrl: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        portfolioUrl: "",
        message: "",
      });
    }, 900);
  };

  return (
    <div className="bg-[#FAF9F6] text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <section className="relative py-16 sm:py-20 overflow-hidden bg-gradient-to-b from-white via-[#F5F8FF] to-[#FAF9F6] border-b border-slate-200/80">
        <AnimatedGridBackdrop variant="indigo" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <FadeSlideIn trigger="mount" y={10}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-700 bg-white/90 border border-blue-200/70 mb-6 shadow-xs backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  <span>Careers &amp; Culture</span>
                </div>
              </FadeSlideIn>

              <BlurTextReveal
                text="Build the Future of Digital Engineering With Us"
                as="h1"
                className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6"
              />

              <FadeSlideIn trigger="mount" delay={0.16}>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 font-normal">
                  Join an international collective of software architects, UI/UX engineers, and digital growth specialists solving complex challenges for high-growth enterprises worldwide.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <a
                    href="#openings"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#151514] text-white font-bold text-sm hover:bg-blue-600 shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    View Active Openings ({CAREER_OPENINGS.length})
                  </a>
                  <a
                    href="#apply"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/95 border border-slate-200/90 text-slate-700 font-bold text-sm hover:bg-white hover:border-blue-300 shadow-xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  >
                    Direct Application Form
                  </a>
                </div>
              </FadeSlideIn>
            </div>

            <NoomoParallaxFrame speed={3}>
              <div className="h-[280px] sm:h-[360px] lg:h-[420px] rounded-3xl glass-surface p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <Hero3DCanvas className="w-full h-full" />
              </div>
            </NoomoParallaxFrame>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 relative overflow-hidden gradient-mesh-cyan border-b border-slate-200/70">
        <div className="absolute top-1/4 -right-32 w-[420px] sm:w-[500px] h-[420px] sm:h-[500px] bg-cyan-300/25 rounded-full blur-3xl pointer-events-none animate-ambient-glow" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeSlideIn className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-white/90 px-3.5 py-1.5 rounded-full border border-blue-200/70 shadow-xs backdrop-blur-md">
              Why WebNote
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Engineering Excellence Without Bureaucracy
            </h2>
          </FadeSlideIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <FadeSlideIn delay={0.04} className="h-full">
              <SpotlightGlassCard className="p-6 sm:p-8 h-full">
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 border border-blue-200/80 font-extrabold flex items-center justify-center text-sm tabular-nums shadow-2xs">
                    01
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">High-Impact Global Projects</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    Work directly with global enterprise clients building mission-critical platforms, not disposable maintenance tickets.
                  </p>
                </div>
              </SpotlightGlassCard>
            </FadeSlideIn>

            <FadeSlideIn delay={0.1} className="h-full">
              <SpotlightGlassCard className="p-6 sm:p-8 h-full">
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/80 font-extrabold flex items-center justify-center text-sm tabular-nums shadow-2xs">
                    02
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Continuous Mastery &amp; Budget</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    Dedicated annual budgets for books, conferences, certifications, and high-spec workstation equipment.
                  </p>
                </div>
              </SpotlightGlassCard>
            </FadeSlideIn>

            <FadeSlideIn delay={0.16} className="h-full">
              <SpotlightGlassCard className="p-6 sm:p-8 h-full">
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-200/80 font-extrabold flex items-center justify-center text-sm tabular-nums shadow-2xs">
                    03
                  </div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">Modern Engineering Culture</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    Zero legacy baggage. Strictly typed TypeScript, modern Next.js 16, automated testing, and thoughtful code reviews.
                  </p>
                </div>
              </SpotlightGlassCard>
            </FadeSlideIn>
          </div>
        </div>
      </section>

      <section id="openings" className="py-20 sm:py-24 relative overflow-hidden gradient-mesh-blue">
        <div className="absolute top-1/4 -right-32 w-[420px] sm:w-[500px] h-[420px] sm:h-[500px] bg-blue-300/25 rounded-full blur-3xl pointer-events-none animate-ambient-glow" />
        <div className="absolute bottom-1/4 -left-32 w-[420px] sm:w-[500px] h-[420px] sm:h-[500px] bg-indigo-300/25 rounded-full blur-3xl pointer-events-none animate-ambient-pulse" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeSlideIn className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-white/90 px-3.5 py-1.5 rounded-full border border-blue-200/70 shadow-xs backdrop-blur-md">
              Active Roles
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Open Opportunities
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed font-normal text-base sm:text-lg">
              We review applications on a rolling basis. All positions offer competitive compensation and clear growth ladders.
            </p>
          </FadeSlideIn>

          <div className="flex justify-center mb-10">
            <AnimatedTabs
              tabs={departmentTabs}
              activeTab={selectedDepartment}
              onChange={setSelectedDepartment}
              variant="pill"
              layoutId="career-dept-filter"
              className="shadow-xs"
            />
          </div>

          <motion.div layout className="space-y-5 sm:space-y-6">
            <AnimatePresence mode="popLayout">
              {filteredOpenings.map((role, idx) => (
                <motion.div
                  key={role.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                >
                  <SpotlightGlassCard className="p-6 sm:p-8 rounded-3xl">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="space-y-3.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-bold text-blue-700 bg-blue-50/90 px-3 py-1 rounded-md border border-blue-200/70 shadow-2xs">
                            {role.department}
                          </span>
                          <span className="text-xs text-slate-700 bg-white/85 border border-slate-200/80 px-2.5 py-1 rounded-md font-semibold shadow-2xs">
                            {role.type}
                          </span>
                          <span className="text-xs text-slate-700 bg-white/85 border border-slate-200/80 px-2.5 py-1 rounded-md font-semibold shadow-2xs">
                            {role.location}
                          </span>
                          <span className="text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-md font-bold border border-emerald-200/60 shadow-2xs">
                            {role.experience}
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                          {role.title}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl font-normal">
                          {role.description}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-2">
                          {role.requirements.map((req, i) => (
                            <span key={i} className="text-xs text-slate-700 bg-white/80 border border-slate-200/80 px-3 py-1 rounded-lg font-medium shadow-2xs">
                              &bull; {req}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedRole(role.title);
                            const el = document.getElementById("apply");
                            if (el) el.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="w-full md:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition-all hover:scale-[1.01] cursor-pointer"
                        >
                          <span>Apply for Role</span>
                          <span className="ml-1.5">&rarr;</span>
                        </button>
                      </div>
                    </div>
                  </SpotlightGlassCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section id="apply" className="py-20 sm:py-24 relative overflow-hidden gradient-mesh-warm border-t border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeSlideIn>
            <SpotlightGlassCard hoverLift={false} className="p-6 sm:p-10 lg:p-14 rounded-3xl shadow-xl">
              <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-white/90 px-3.5 py-1.5 rounded-full border border-blue-200/70 shadow-xs backdrop-blur-md">
                  Direct Submission
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3 tracking-tight">
                  Submit Your Application
                </h2>
                <p className="text-sm sm:text-base text-slate-600 font-normal">
                  Apply directly to our engineering leadership team. We typically respond within 48 hours.
                </p>
              </div>

              {isSubmitted ? (
                <div className="p-6 sm:p-8 rounded-2xl bg-emerald-50/90 border border-emerald-200 text-center space-y-4 backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white mx-auto flex items-center justify-center text-xl font-bold shadow-xs">
                    ✓
                  </div>
                  <h3 className="text-xl font-extrabold text-emerald-900 tracking-tight">
                    Application Received Successfully
                  </h3>
                  <p className="text-sm text-emerald-800 max-w-md mx-auto font-normal">
                    Thank you for applying. Our talent lead will review your profile against the {selectedRole} requirements and get back to you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-xl bg-emerald-700 text-white font-bold text-xs hover:bg-emerald-800 shadow-xs transition-colors cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Target Role
                    </label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/95 border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 font-bold shadow-2xs"
                    >
                      {CAREER_OPENINGS.map((r) => (
                        <option key={r.id} value={r.title}>
                          {r.title} ({r.department})
                        </option>
                      ))}
                      <option value="General Engineering Consideration">
                        General Engineering Consideration / Other
                      </option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Jane Doe"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white/95 border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-2xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white/95 border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-2xs font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210 / +1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white/95 border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-2xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                        Portfolio / GitHub / LinkedIn URL *
                      </label>
                      <input
                        type="url"
                        required
                        placeholder="https://github.com/janedoe"
                        value={formData.portfolioUrl}
                        onChange={(e) =>
                          setFormData({ ...formData, portfolioUrl: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white/95 border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-2xs font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                      Why WebNote? Tell Us About Your Work &amp; Highlights
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Briefly describe your most challenging engineering or design project..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl bg-white/95 border border-slate-300 text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 shadow-2xs font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition-all hover:scale-[1.01] flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    {submitting ? (
                      <span>Submitting Application...</span>
                    ) : (
                      <span>Submit Application for {selectedRole}</span>
                    )}
                  </button>
                </form>
              )}

              <div className="mt-8 pt-6 border-t border-slate-200/80 text-center text-xs text-slate-500 font-medium">
                Prefer direct email? Send your resume and portfolio to{" "}
                <a href={`mailto:${COMPANY_CONTACT.email}`} className="text-blue-700 font-bold hover:underline">
                  {COMPANY_CONTACT.email}
                </a>
              </div>
            </SpotlightGlassCard>
          </FadeSlideIn>
        </div>
      </section>
    </div>
  );
}
