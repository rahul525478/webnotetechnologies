import { Metadata } from "next";
import Link from "next/link";
import { COMPANY_CONTACT } from "@/data/company";
import {
  BlurTextReveal,
  FadeSlideIn,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";

export const metadata: Metadata = {
  title: "Cookie Policy | WebNote Technologies",
  description: "WebNote Technologies Private Limited Cookie Usage and Session Transparency Policy.",
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-[#FAF9F6] py-14 sm:py-20 relative overflow-hidden gradient-mesh-cyan text-[#0f172a] min-h-[85vh]">
      <div className="absolute top-0 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-blue-200/30 rounded-full blur-3xl pointer-events-none animate-ambient-glow" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeSlideIn trigger="mount" y={8}>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-5">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-blue-700 font-bold">Cookie Policy</span>
          </div>
        </FadeSlideIn>

        <FadeSlideIn trigger="mount" delay={0.05}>
          <SpotlightGlassCard hoverLift={false} className="p-6 sm:p-10 lg:p-14 rounded-3xl shadow-xl">
            <BlurTextReveal
              text="Cookie Policy"
              as="h1"
              className="text-3xl sm:text-5xl font-extrabold text-slate-900 mb-3 tracking-tight"
            />
            <p className="text-xs sm:text-sm font-semibold text-slate-500 mb-10 sm:mb-12">
              Effective Date: January 1, 2026 | Last Updated: November 2026
            </p>

            <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
              <section>
                <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">1. How We Use Cookies</h2>
                <p>
                  WebNote Technologies Private Limited uses strictly essential cookies and anonymized analytics to deliver secure, responsive web experiences. We do not use intrusive cross-site tracking cookies.
                </p>
              </section>

              <section>
                <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">2. Essential &amp; Performance Cookies</h2>
                <ul className="list-disc pl-6 space-y-2 mt-3 text-slate-600 font-normal">
                  <li>Essential Session Cookies: Required for navigation, security token validation, and form submission resilience.</li>
                  <li>Anonymized Telemetry: Performance cookies that aggregate page render times and edge cache hit ratios without identifying individuals.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">3. Managing Preferences</h2>
                <p>
                  You can instruct your browser to refuse all cookies or notify you when a cookie is being set. Essential platform functions will remain accessible even with third-party cookies disabled.
                </p>
              </section>

              <section>
                <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">4. Contact Information</h2>
                <div className="mt-4 p-5 sm:p-6 rounded-2xl bg-white/90 border border-slate-200/80 text-sm space-y-1.5 shadow-2xs">
                  <div className="font-bold text-slate-900">WebNote Technologies Private Limited</div>
                  <div>Email: <a href={`mailto:${COMPANY_CONTACT.email}`} className="text-blue-700 font-semibold hover:underline break-all">{COMPANY_CONTACT.email}</a></div>
                  <div>Office: {COMPANY_CONTACT.address.full}</div>
                </div>
              </section>
            </div>
          </SpotlightGlassCard>
        </FadeSlideIn>
      </div>
    </div>
  );
}
