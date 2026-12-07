import { Metadata } from "next";
import Link from "next/link";
import { COMPANY_CONTACT } from "@/data/company";
import {
  AnimatedGridBackdrop,
  BlurTextReveal,
  FadeSlideIn,
  ScrollProgressBar,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy | WebNote Technologies",
  description: "WebNote Technologies Private Limited Privacy Policy and Data Protection Standards.",
};

const SECTIONS = [
  { id: "intro", title: "1. Introduction" },
  { id: "collect", title: "2. Information We Collect" },
  { id: "usage", title: "3. How We Use Collected Information" },
  { id: "security", title: "4. Information Sharing & Security" },
  { id: "contact", title: "5. Contact Information" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="noomo-canvas text-[#181520] min-h-[85vh]">
      <ScrollProgressBar />
      <section className="relative py-12 sm:py-16 overflow-hidden border-b border-[#181520]/10">
        <AnimatedGridBackdrop variant="indigo" />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <FadeSlideIn trigger="mount" y={8}>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#5d606e] mb-4">
              <Link href="/" className="hover:text-[#2563eb] transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#181520] font-bold">Privacy Policy</span>
            </div>
          </FadeSlideIn>
          <BlurTextReveal
            text="Privacy Policy"
            as="h1"
            className="font-display text-3xl sm:text-5xl font-bold text-[#181520] mb-3 tracking-[-0.03em]"
          />
          <p className="text-xs sm:text-sm font-semibold text-[#5d606e]">
            Effective Date: January 1, 2026 | Last Updated: November 2026
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 relative bg-white/45 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="hidden lg:block lg:col-span-3 sticky top-24">
              <SpotlightGlassCard hoverLift={false} className="p-5 rounded-2xl noomo-glass">
                <div className="text-2xs font-bold uppercase tracking-[0.14em] text-[#5d606e] mb-3">
                  Sections
                </div>
                <nav className="space-y-1.5">
                  {SECTIONS.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block px-3 py-2 rounded-xl text-xs font-semibold text-[#5d606e] hover:text-[#2563eb] hover:bg-white/80 transition-colors"
                    >
                      {s.title}
                    </a>
                  ))}
                </nav>
              </SpotlightGlassCard>
            </aside>

            <div className="lg:col-span-9">
              <FadeSlideIn trigger="mount" delay={0.05}>
                <SpotlightGlassCard shimmerBorder hoverLift={false} className="p-6 sm:p-10 lg:p-12 rounded-3xl noomo-glass">
                  <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
                    <section id="intro" className="scroll-mt-24">
                      <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">1. Introduction</h2>
                      <p>
                        WebNote Technologies Private Limited (&quot;WebNote Technologies&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates this website and provides global software engineering, digital marketing, AI automation, and consulting services. We are dedicated to safeguarding client confidentiality and data security in compliance with international privacy frameworks including GDPR, CCPA/CPRA, and applicable regulations.
                      </p>
                    </section>

                    <section id="collect" className="scroll-mt-24">
                      <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">2. Information We Collect</h2>
                      <p>We collect information voluntarily submitted during technical inquiries, proposal requests, or job applications:</p>
                      <ul className="list-disc pl-6 space-y-2 mt-3 text-slate-600 font-normal">
                        <li>Contact Information: Full name, business email address, and direct phone number.</li>
                        <li>Project Specifications: Company name, technical scope, budget ranges, and architecture constraints.</li>
                        <li>Career Submissions: Portfolios, resume links, and project samples.</li>
                        <li>Anonymous Technical Metrics: Anonymized browser headers and performance telemetry to guarantee uptime.</li>
                      </ul>
                    </section>

                    <section id="usage" className="scroll-mt-24">
                      <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">3. How We Use Collected Information</h2>
                      <p>We process collected data exclusively for:</p>
                      <ul className="list-disc pl-6 space-y-2 mt-3 text-slate-600 font-normal">
                        <li>Preparing architectural proposals and scheduling technical scoping meetings.</li>
                        <li>Executing client project deliverables under mutual non-disclosure and confidentiality agreements.</li>
                        <li>Operating, protecting, and optimizing our web platforms and cloud infrastructure.</li>
                      </ul>
                    </section>

                    <section id="security" className="scroll-mt-24">
                      <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">4. Information Sharing &amp; Security</h2>
                      <p>
                        We do not sell, rent, or trade your personal or business data. All data shared with WebNote Technologies is stored within encrypted cloud databases behind SOC2-compliant firewalls.
                      </p>
                    </section>

                    <section id="contact" className="scroll-mt-24">
                      <h2 className="text-lg sm:text-2xl font-extrabold text-slate-900 mb-3 tracking-tight">5. Contact Information</h2>
                      <p>
                        For inquiries regarding data privacy or to exercise your data subject rights, please contact our data protection team:
                      </p>
                      <div className="mt-4 p-5 sm:p-6 rounded-2xl bg-slate-50/90 border border-slate-200/80 text-sm space-y-1.5 shadow-2xs">
                        <div className="font-bold text-slate-900">WebNote Technologies Private Limited</div>
                        <div>Email: <a href={`mailto:${COMPANY_CONTACT.email}`} className="text-blue-700 font-semibold hover:underline break-all">{COMPANY_CONTACT.email}</a></div>
                        <div>International Phone: {COMPANY_CONTACT.usPhoneDisplay} | IN Phone: {COMPANY_CONTACT.indiaPhone1Display}</div>
                        <div>Office: {COMPANY_CONTACT.address.full}</div>
                      </div>
                    </section>
                  </div>
                </SpotlightGlassCard>
              </FadeSlideIn>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
