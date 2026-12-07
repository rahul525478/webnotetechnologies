"use client";

import React, { useState } from "react";
import { COMPANY_CONTACT } from "@/data/company";
import { Contact3DCanvas } from "@/components/canvas3d/Contact3DCanvas";
import { PhoneCallIcon, MailIcon, MapPinIcon } from "@/components/navigation/Icons";
import {
  AnimatedGridBackdrop,
  BlurTextReveal,
  FadeSlideIn,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";
import {
  NoomoParallaxFrame,
  NoomoReveal,
} from "@/components/motion/NoomoMotion";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    serviceInterest: "Enterprise Web Development",
    budgetRange: "$10,000 - $25,000",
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
        companyName: "",
        serviceInterest: "Enterprise Web Development",
        budgetRange: "$10,000 - $25,000",
        message: "",
      });
    }, 800);
  };

  return (
    <div className="noomo-canvas text-[#181520] selection:bg-blue-600/15 selection:text-blue-900">
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#181520]/10">
        <AnimatedGridBackdrop variant="cyan" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <FadeSlideIn trigger="mount" y={10}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] text-[#181520] bg-white/85 border border-[#181520]/10 mb-6 shadow-2xs backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                  <span>Start a Project</span>
                </div>
              </FadeSlideIn>

              <BlurTextReveal
                text="Let's Build Something Extraordinary Together"
                as="h1"
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06] mb-6"
              />

              <FadeSlideIn trigger="mount" delay={0.14}>
                <p className="text-base sm:text-lg text-[#5d606e] leading-relaxed mb-8 font-normal">
                  Connect directly with our solutions architects to discuss your technical specifications, project timeline, and growth objectives. We support clients globally across all timezones.
                </p>

                <div className="space-y-4 pt-2">
                  <NoomoReveal immediate delay={0.05}>
                    <SpotlightGlassCard className="p-5 noomo-glass rounded-2xl">
                    <div className="flex items-start space-x-3.5">
                      <div className="p-2.5 rounded-xl bg-white/90 text-[#2563eb] border border-[#181520]/10 shrink-0">
                        <PhoneCallIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e]">
                          Telephone Support
                        </div>
                        <a
                          href={`tel:${COMPANY_CONTACT.usPhone}`}
                          className="text-sm sm:text-base font-bold text-[#181520] hover:text-[#2563eb] block transition-colors mt-0.5"
                        >
                          International: {COMPANY_CONTACT.usPhoneDisplay}
                        </a>
                        <div className="text-xs text-[#5d606e] mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-medium">
                          <a href={`tel:${COMPANY_CONTACT.indiaPhone1}`} className="hover:text-[#2563eb] transition-colors">
                            IN: {COMPANY_CONTACT.indiaPhone1Display}
                          </a>
                          <span>&bull;</span>
                          <a href={`tel:${COMPANY_CONTACT.indiaPhone2}`} className="hover:text-[#2563eb] transition-colors">
                            {COMPANY_CONTACT.indiaPhone2Display}
                          </a>
                        </div>
                      </div>
                    </div>
                  </SpotlightGlassCard>
                  </NoomoReveal>

                  <NoomoReveal immediate delay={0.12}>
                    <SpotlightGlassCard className="p-5 noomo-glass rounded-2xl">
                    <div className="flex items-start space-x-3.5">
                      <div className="p-2.5 rounded-xl bg-white/90 text-indigo-700 border border-[#181520]/10 shrink-0">
                        <MailIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e]">
                          Direct Email
                        </div>
                        <a
                          href={`mailto:${COMPANY_CONTACT.email}`}
                          className="text-sm sm:text-base font-bold text-[#2563eb] hover:underline block mt-0.5 break-all"
                        >
                          {COMPANY_CONTACT.email}
                        </a>
                        <div className="text-xs text-[#5d606e] font-medium mt-0.5">Average response time: &lt; 2 hours</div>
                      </div>
                    </div>
                  </SpotlightGlassCard>
                  </NoomoReveal>

                  <NoomoReveal immediate delay={0.18}>
                    <SpotlightGlassCard className="p-5 noomo-glass rounded-2xl">
                    <div className="flex items-start space-x-3.5">
                      <div className="p-2.5 rounded-xl bg-white/90 text-emerald-700 border border-[#181520]/10 shrink-0">
                        <MapPinIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e]">
                          Corporate Office
                        </div>
                        <p className="text-xs text-[#181520]/80 leading-relaxed max-w-md font-normal mt-0.5">
                          {COMPANY_CONTACT.address.full}
                        </p>
                      </div>
                    </div>
                  </SpotlightGlassCard>
                  </NoomoReveal>
                </div>
              </FadeSlideIn>
            </div>

            <NoomoParallaxFrame speed={3}>
              <div className="h-[400px] sm:h-[500px] lg:h-[600px] relative flex items-center justify-center">
                <Contact3DCanvas className="w-full h-full" />
              </div>
            </NoomoParallaxFrame>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 relative overflow-hidden bg-white/45 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <FadeSlideIn>
            <SpotlightGlassCard shimmerBorder hoverLift={false} className="p-6 sm:p-10 lg:p-14 rounded-3xl noomo-glass">
              <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                  Detailed Inquiry
                </span>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#181520] mt-4 mb-3 tracking-[-0.03em]">
                  Project Discovery Questionnaire
                </h2>
                <p className="text-sm sm:text-base text-[#5d606e] font-normal">
                  Fill out the form below to receive a customized architectural proposal and milestone estimate.
                </p>
              </div>

              {isSubmitted ? (
                <div className="p-6 sm:p-8 rounded-2xl bg-emerald-50/90 border border-emerald-200 text-center space-y-4 backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-full bg-emerald-600 text-white mx-auto flex items-center justify-center text-xl font-bold shadow-xs">
                    ✓
                  </div>
                  <h3 className="font-display text-xl font-bold text-emerald-900 tracking-tight">
                    Inquiry Dispatched Successfully
                  </h3>
                  <p className="text-sm text-emerald-800 max-w-md mx-auto font-normal">
                    Thank you for reaching out to WebNote Technologies. One of our lead architects will contact you shortly to schedule an initial discovery call.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-4 px-6 py-2.5 rounded-full bg-emerald-700 text-white font-bold text-xs hover:bg-emerald-800 shadow-xs transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="David Sterling"
                        value={formData.fullName}
                        onChange={(e) =>
                          setFormData({ ...formData, fullName: e.target.value })
                        }
                        className="noomo-hairline-input text-sm font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-1">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="david@company.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="noomo-hairline-input text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (936) 000-0000"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="noomo-hairline-input text-sm font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-1">
                        Company / Organization Name
                      </label>
                      <input
                        type="text"
                        placeholder="Acme Enterprises"
                        value={formData.companyName}
                        onChange={(e) =>
                          setFormData({ ...formData, companyName: e.target.value })
                        }
                        className="noomo-hairline-input text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-1">
                        Primary Service Interest
                      </label>
                      <select
                        value={formData.serviceInterest}
                        onChange={(e) =>
                          setFormData({ ...formData, serviceInterest: e.target.value })
                        }
                        className="noomo-hairline-input text-sm font-bold cursor-pointer"
                      >
                        <option value="Enterprise Web Development">Enterprise Web Development</option>
                        <option value="Mobile App Development">Mobile App Development</option>
                        <option value="Digital Marketing & Performance">Digital Marketing &amp; Performance</option>
                        <option value="Technical SEO & GEO">Technical SEO &amp; GEO</option>
                        <option value="Autonomous AI Automation">Autonomous AI Automation</option>
                        <option value="Custom SaaS / Cloud Architecture">Custom SaaS / Cloud Architecture</option>
                        <option value="UI/UX & 3D Interactive Design">UI/UX &amp; 3D Interactive Design</option>
                        <option value="General Architecture Consultation">General Architecture Consultation</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-2.5">
                        Estimated Investment Range
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          { value: "< $10,000", label: "< $10K (MVP)" },
                          { value: "$10,000 - $25,000", label: "$10K - $25K" },
                          { value: "$25,000 - $50,000", label: "$25K - $50K" },
                          { value: "$50,000+", label: "$50K+" },
                        ].map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              setFormData({ ...formData, budgetRange: opt.value })
                            }
                            className={`px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                              formData.budgetRange === opt.value
                                ? "bg-[#181520] text-white border-[#181520] shadow-xs"
                                : "bg-white/80 text-[#181520] border-[#181520]/12 hover:border-[#2563eb]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-1">
                      Project Overview &amp; Timeline Constraints
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Describe your current tech stack, target goals, key dates, or any specific constraints..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="noomo-hairline-input text-sm font-medium resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-full bg-[#181520] hover:bg-[#2563eb] text-white font-bold text-sm shadow-md transition-all hover:scale-[1.01] flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    {submitting ? (
                      <span>Submitting Technical Proposal Request...</span>
                    ) : (
                      <span>Request Proposal &amp; Milestone Estimate</span>
                    )}
                  </button>
                </form>
              )}

              <div className="mt-8 pt-6 border-t border-[#181520]/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#5d606e] font-medium gap-2 text-center">
                <span>Protected by mutual non-disclosure policy.</span>
                <a href={`mailto:${COMPANY_CONTACT.email}`} className="text-[#2563eb] font-bold hover:underline">
                  Direct Email: {COMPANY_CONTACT.email}
                </a>
              </div>
            </SpotlightGlassCard>
          </FadeSlideIn>
        </div>
      </section>
    </div>
  );
}
