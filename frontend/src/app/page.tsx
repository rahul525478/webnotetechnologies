import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { SculptureHero } from "@/components/canvas3d/SculptureHero";
import { GlobalGlobe3DCanvas } from "@/components/canvas3d/GlobalGlobe3DCanvas";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import { slugs as techSlugs } from "@/components/ui/demo";
import { TechIcon } from "@/components/ui/TechIcon";
import {
  FadeSlideIn,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";
import {
  NoomoReveal,
  NoomoParallaxFrame,
  NoomoSectionHeader,
} from "@/components/motion/NoomoMotion";
import {
  COMPANY_CONTACT,
  SERVICES_CATALOG,
  ENTERPRISE_SHOWCASE_PROJECTS,
  CUSTOMER_REVIEWS,
} from "@/data/company";

export const metadata: Metadata = {
  title: "WebNote Technologies | Enterprise Digital Engineering & AI Growth Agency",
  description:
    "We build digital experiences that drive growth. Enterprise web development, scalable mobile applications, AI automation, and high-ROI digital marketing.",
};

const WORLDWIDE_TECH_SHOWCASE = [
  // Frontend
  { name: "React", icon: "devicon-react-original colored" },
  { name: "Next.js 16", icon: "devicon-nextjs-plain" },
  { name: "Vue.js", icon: "devicon-vuejs-plain colored" },
  { name: "Angular", icon: "devicon-angular-plain colored" },
  { name: "Svelte", icon: "devicon-svelte-plain colored" },
  { name: "TypeScript", icon: "devicon-typescript-plain colored" },
  { name: "JavaScript", icon: "devicon-javascript-plain colored" },
  { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
  { name: "HTML5 & CSS3", icon: "devicon-html5-plain colored" },

  // Backend & Languages
  { name: "Node.js", icon: "devicon-nodejs-plain colored" },
  { name: "Python", icon: "devicon-python-plain colored" },
  { name: "Java", icon: "devicon-java-plain colored" },
  { name: "Go", icon: "devicon-go-line colored" },
  { name: "Rust", icon: "devicon-rust-line colored" },
  { name: "PHP", icon: "devicon-php-plain colored" },
  { name: "Laravel", icon: "devicon-laravel-line colored" },
  { name: "Spring Boot", icon: "devicon-spring-original colored" },
  { name: "FastAPI", icon: "devicon-fastapi-plain colored" },
  { name: "Django", icon: "devicon-django-plain colored" },
  { name: "C# .NET", icon: "devicon-dotnetcore-plain colored" },

  // Databases
  { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
  { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
  { name: "Redis", icon: "devicon-redis-plain colored" },
  { name: "MySQL", icon: "devicon-mysql-original colored" },
  { name: "Supabase", icon: "devicon-supabase-plain colored" },
  { name: "SQLite", icon: "devicon-sqlite-plain colored" },

  // Mobile
  { name: "Flutter", icon: "devicon-flutter-plain colored" },
  { name: "React Native", icon: "devicon-react-original colored" },
  { name: "Swift", icon: "devicon-swift-plain colored" },
  { name: "Kotlin", icon: "devicon-kotlin-plain colored" },

  // AI & Machine Learning
  { name: "PyTorch", icon: "devicon-pytorch-original colored" },
  { name: "TensorFlow", icon: "devicon-tensorflow-line colored" },
  { name: "Hugging Face", icon: "devicon-huggingface-plain colored" },

  // Cloud & DevOps
  { name: "AWS Cloud", icon: "devicon-amazonwebservices-plain-wordmark colored" },
  { name: "Google Cloud", icon: "devicon-googlecloud-plain colored" },
  { name: "Docker", icon: "devicon-docker-plain colored" },
  { name: "Kubernetes", icon: "devicon-kubernetes-line colored" },
  { name: "Cloudflare", icon: "devicon-cloudflare-plain colored" },
  { name: "GraphQL", icon: "devicon-graphql-plain colored" },
];

const MARQUEE_TECHS = [
  ...WORLDWIDE_TECH_SHOWCASE,
  ...WORLDWIDE_TECH_SHOWCASE,
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const REVIEWER_COLORS = [
  "from-blue-600 to-indigo-700",
  "from-indigo-600 to-purple-700",
  "from-sky-600 to-blue-700",
  "from-emerald-600 to-teal-700",
  "from-amber-600 to-orange-700",
  "from-rose-600 to-pink-700",
  "from-violet-600 to-indigo-800",
  "from-teal-600 to-emerald-800",
];

const DUPLICATED_REVIEWS = [
  ...CUSTOMER_REVIEWS,
  ...CUSTOMER_REVIEWS,
];

export default function HomePage() {
  const featuredServices = SERVICES_CATALOG.slice(0, 6);

  return (
    <div className="text-[#181520] selection:bg-blue-600/15 selection:text-blue-900">
      <SculptureHero
        src="/images/sculpture.webp"
        mobileSrc="/images/sculpture-mobile.webp"
        imageBackground="#dae2f2"
        background="#e3eaf7"
        textColor="#181520"
        accentColor="#2563eb"
        sculptureScale={1.15}
        mobileSculptureScale={1.05}
        sculptureX={0}
        sculptureY={-6}
        interactive={true}
        strength={1}
        radius={220}
        particleDensity={1}
        dotSize={1}
        particleSpread={1}
        turbulence={1}
        liquid={1}
        streaks={true}
        restStyle="image"
        returnSpeed={1}
        ambient={true}
        ambientIntensity={1}
        speed={1}
        intro={false}
      >
        <div className="pt-4 pb-12">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] text-[#181520] bg-white/80 border border-[#181520]/10 mb-8 shadow-2xs backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
              <span>International Technology &amp; Growth Agency</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[5.25rem] font-bold text-[#181520] tracking-[-0.035em] leading-[1.02] mb-6">
              We Build Digital<br />
              Experiences<br />
              <span className="text-[#2563eb]">
                That Drive Growth
              </span>
            </h1>

            <p className="text-base sm:text-xl text-[#5d606e] max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
              WebNote Technologies is a leading global digital engineering agency. We specialize in enterprise-grade web development, scalable mobile applications, and strategic digital marketing solutions designed to accelerate business growth and drive measurable results for industry leaders.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
              <Link
                href="/contact"
                className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-sm sm:text-base font-semibold text-white bg-[#181520] hover:bg-[#2563eb] shadow-lg shadow-[#181520]/10 hover:shadow-blue-500/25 transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Schedule Consultation</span>
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
              <Link
                href="/what-we-do"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-sm sm:text-base font-semibold text-[#181520] bg-white/80 hover:bg-white border border-[#181520]/12 shadow-xs backdrop-blur-md transition-all duration-300 hover:scale-[1.02] hover:border-[#2563eb]"
              >
                <span>Explore Capabilities</span>
              </Link>
            </div>

            <div className="pt-8 border-t border-[#181520]/12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 text-left">
              <div className="p-4 sm:p-5 noomo-glass rounded-2xl">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#181520] tabular-nums">99.98%</div>
                <div className="text-2xs sm:text-xs text-[#5d606e] font-medium mt-0.5">Production SLA Guarantee</div>
              </div>
              <div className="p-4 sm:p-5 noomo-glass rounded-2xl">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#2563eb] tabular-nums">120+</div>
                <div className="text-2xs sm:text-xs text-[#5d606e] font-medium mt-0.5">Global Enterprise Deployments</div>
              </div>
              <div className="p-4 sm:p-5 noomo-glass rounded-2xl">
                <div className="font-display text-xl sm:text-2xl font-bold text-[#181520] tabular-nums">&lt; 0.8s</div>
                <div className="text-2xs sm:text-xs text-[#5d606e] font-medium mt-0.5">Core Web Vitals Benchmark</div>
              </div>
              <div className="p-4 sm:p-5 noomo-glass rounded-2xl">
                <div className="font-display text-xl sm:text-2xl font-bold text-emerald-600">24/7</div>
                <div className="text-2xs sm:text-xs text-[#5d606e] font-medium mt-0.5">Enterprise Support &amp; Uptime</div>
              </div>
            </div>
          </div>
        </div>
      </SculptureHero>

      <section className="py-8 relative overflow-hidden bg-white/60 backdrop-blur-md border-y border-[#181520]/10">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#e8eef9] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#e8eef9] to-transparent z-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 mb-5">
          <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-[#5d606e]">
            Powering Modern Digital Architectures Across High-Growth Enterprises
          </p>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee-infinite flex items-center gap-5 sm:gap-7 py-2">
            {MARQUEE_TECHS.map((tech, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/85 border border-[#181520]/10 shadow-2xs backdrop-blur-sm hover:border-[#2563eb]/40 hover:bg-white transition-all duration-200 select-none whitespace-nowrap shrink-0"
              >
                <i className={`${tech.icon} text-lg`} />
                <span className="text-xs font-bold text-[#181520] tracking-tight">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 relative overflow-hidden noomo-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <NoomoSectionHeader
            indexLabel="01"
            eyebrow="Core Capabilities"
            title="Engineered for High-Stakes Performance"
            rightSlot={
              <Link
                href="/what-we-do"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/85 border border-[#181520]/12 text-sm font-bold text-[#181520] hover:text-[#2563eb] hover:border-[#2563eb] shadow-2xs transition-all group"
              >
                <span>View All Services</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            }
          />

          <div className="border-t border-[#181520]/12">
            {featuredServices.map((service, idx) => (
              <NoomoReveal key={service.slug} delay={(idx % 3) * 0.05}>
                <Link
                  href={`/what-we-do/${service.slug}`}
                  className="noomo-row group block py-7 sm:py-9 px-3 sm:px-6 rounded-xl transition-all duration-300"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
                    <div className="lg:col-span-5 flex items-baseline gap-4 sm:gap-6">
                      <span className="text-xs font-mono font-bold text-[#5d606e] group-hover:text-[#2563eb] transition-colors shrink-0">
                        0{idx + 1}
                      </span>
                      <div>
                        <span className="inline-block text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563eb] mb-1.5">
                          {service.category}
                        </span>
                        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] tracking-[-0.02em] group-hover:text-[#2563eb] transition-colors">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <div className="lg:col-span-5">
                      <p className="text-sm sm:text-base text-[#5d606e] leading-relaxed font-normal mb-3">
                        {service.shortDesc}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.deliverables.slice(0, 3).map((d, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center text-xs text-[#181520]/80 bg-white/75 border border-[#181520]/10 px-2.5 py-0.5 rounded-full font-medium"
                          >
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="lg:col-span-2 flex items-center justify-start lg:justify-end">
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#181520] group-hover:text-[#2563eb] px-4 py-2 rounded-full border border-[#181520]/15 group-hover:border-[#2563eb] bg-white/70 transition-all">
                        <span>Explore</span>
                        <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                      </span>
                    </div>
                  </div>
                </Link>
              </NoomoReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32 relative overflow-hidden bg-white/45 backdrop-blur-sm border-t border-[#181520]/10">
        <div className="absolute top-12 left-10 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl pointer-events-none animate-ambient-glow" />
        <div className="absolute bottom-10 right-10 w-[520px] h-[520px] bg-indigo-300/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.08] mb-5">
              Modern Full-Stack Architecture Built on Tested Standards
            </h2>
            <p className="text-base sm:text-lg text-[#5d606e] leading-relaxed font-normal max-w-2xl mx-auto">
              We design and engineer resilient platforms that eliminate technical debt. Every technology in our stack is evaluated for memory efficiency, security compliance, and long-term maintenance cost.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <NoomoParallaxFrame speed={3} className="lg:col-span-6 flex items-center justify-center relative">
              <div className="relative w-full max-w-[460px] sm:max-w-[500px] lg:max-w-none flex flex-col items-center">
                <div className="relative w-full">
                  <Image
                    src="/images/smiling-professional-laptop.png"
                    alt="WebNote Technologies Solutions Architect"
                    width={1239}
                    height={1269}
                    priority
                    className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-2xl"
                  />
                  <div className="w-3/4 h-6 bg-blue-950/15 rounded-full blur-xl mx-auto -mt-3 pointer-events-none" />
                </div>
              </div>
            </NoomoParallaxFrame>

            <NoomoReveal delay={0.1} className="lg:col-span-6 flex items-center justify-center relative">
              <div className="relative flex w-full items-center justify-center">
                <React.Suspense fallback={<div className="h-[350px] w-full" />}>
                  <IconCloud iconSlugs={techSlugs} />
                </React.Suspense>
              </div>
            </NoomoReveal>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 relative overflow-hidden px-4 sm:px-8 noomo-canvas">
        <FadeSlideIn className="max-w-7xl mx-auto">
          <SpotlightGlassCard
            shimmerBorder
            hoverLift={false}
            className="rounded-3xl noomo-glass p-8 sm:p-14 lg:p-20 border border-white/85"
          >
            <div className="max-w-4xl mx-auto text-center relative z-10">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-emerald-700 bg-emerald-50/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-emerald-200/80">
                Enterprise Growth &amp; GEO
              </span>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-[#181520] mt-5 mb-6 tracking-[-0.03em] leading-[1.08]">
                Digital Marketing &amp; GEO Built for Measurable Revenue
              </h2>
              <p className="text-sm sm:text-lg text-[#5d606e] max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
                From technical SEO and Google Ads management to Generative Engine Optimization (GEO) for ChatGPT and Gemini, our multi-channel marketing campaigns drive high-intent customer acquisition across North America and global markets.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                <Link
                  href="/what-we-do/digital-marketing"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all hover:scale-[1.02]"
                >
                  Explore Digital Marketing
                </Link>
                <Link
                  href="/what-we-do/seo-services"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/85 hover:bg-white text-[#181520] font-bold text-sm border border-[#181520]/15 shadow-xs backdrop-blur-sm transition-all hover:scale-[1.02]"
                >
                  SEO &amp; GEO Solutions
                </Link>
              </div>
            </div>
          </SpotlightGlassCard>
        </FadeSlideIn>
      </section>

      <section className="py-24 sm:py-32 relative overflow-hidden bg-white/45 backdrop-blur-sm border-t border-[#181520]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <NoomoSectionHeader
            indexLabel="03"
            eyebrow="Selected Work"
            title="Digital Solutions That Deliver Enterprise Value"
            description="Explore our proven track record of delivering enterprise-grade web and mobile applications that drive measurable business growth and digital transformation for global industry leaders."
            rightSlot={
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/85 border border-[#181520]/12 text-sm font-bold text-[#181520] hover:text-[#2563eb] hover:border-[#2563eb] shadow-2xs transition-all group shrink-0"
              >
                <span>Consult on Custom Solutions</span>
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-9">
            {ENTERPRISE_SHOWCASE_PROJECTS.map((project, idx) => (
              <NoomoReveal key={project.id} delay={(idx % 3) * 0.06} className="h-full">
                <div className="group h-full flex flex-col justify-between">
                  <div>
                    <div className="relative w-full h-56 bg-[#dae2f2] overflow-hidden rounded-2xl border border-[#181520]/10 mb-5">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={800}
                        height={450}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#181520] bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#181520]/10 shadow-2xs">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <div className="px-1">
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-[#181520] mb-2.5 tracking-tight group-hover:text-[#2563eb] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#5d606e] mb-5 leading-relaxed font-normal">
                        {project.description}
                      </p>

                      <div className="space-y-2 mb-5">
                        <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5d606e]">
                          Integrated Toolchain
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1.5 text-xs bg-white/80 border border-[#181520]/10 text-[#181520] px-2.5 py-1 rounded-full font-medium"
                            >
                              <TechIcon name={tech} className="text-sm" />
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#181520]/10 flex items-center justify-between px-1">
                    <span className="text-2xs font-semibold text-[#5d606e]">
                      Enterprise Reference Architecture
                    </span>
                    <Link
                      href="/contact"
                      className="text-xs font-bold text-[#181520] group-hover:text-[#2563eb] flex items-center transition-colors"
                    >
                      <span>Discuss Similar System &rarr;</span>
                    </Link>
                  </div>
                </div>
              </NoomoReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-28 relative overflow-hidden noomo-canvas border-t border-[#181520]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 mb-12 sm:mb-16 text-center">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs">
            Client Feedback
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181520] mt-4 tracking-[-0.03em]">
            Trusted by Technical Leaders
          </h2>
          <p className="text-[#5d606e] mt-3 sm:mt-4 leading-relaxed font-normal text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
            Genuine verified customer reviews and experiences working with WebNote Technologies.
          </p>
        </div>

        <div className="relative w-full overflow-hidden select-none">
          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-20 md:w-32 bg-gradient-to-r from-[#e8eef9] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-20 md:w-32 bg-gradient-to-l from-[#e8eef9] to-transparent z-20 pointer-events-none" />

          <div className="animate-marquee-slow flex items-stretch gap-5 sm:gap-7 py-3 hover:[animation-play-state:paused] active:[animation-play-state:paused]">
            {DUPLICATED_REVIEWS.map((r, idx) => {
              const colorClass = REVIEWER_COLORS[idx % REVIEWER_COLORS.length];
              return (
                <div
                  key={idx}
                  className="w-[280px] xs:w-[310px] sm:w-[350px] md:w-[380px] p-6 sm:p-7 rounded-xl noomo-glass flex flex-col justify-between shrink-0 min-h-[230px] sm:min-h-[250px]"
                >
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 sm:gap-1" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, starIdx) => (
                          <svg
                            key={starIdx}
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400 shrink-0"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-3xs font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/80 shrink-0">
                        5.0 ★
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#181520]/85 italic leading-relaxed font-normal">
                      &ldquo;{r.review}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 mt-4 sm:mt-5 border-t border-[#181520]/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br ${colorClass} text-white font-extrabold text-2xs sm:text-xs flex items-center justify-center shadow-xs ring-2 ring-white shrink-0`}
                        aria-hidden="true"
                      >
                        {getInitials(r.reviewer)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-[#181520] text-xs sm:text-sm tracking-tight truncate uppercase">
                          {r.reviewer}
                        </div>
                        <div className="text-3xs text-emerald-700 flex items-center gap-1 font-semibold">
                          <svg className="w-3 h-3 text-emerald-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="truncate">Verified Client</span>
                        </div>
                      </div>
                    </div>

                    <span className="text-3xs font-bold text-[#5d606e] bg-white/80 px-2 py-0.5 rounded-full border border-[#181520]/10 shrink-0">
                      Google Review
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-28 relative overflow-hidden bg-white/45 backdrop-blur-sm border-t border-[#181520]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs">
                Global Network
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181520] mt-4 mb-6 tracking-[-0.03em] leading-[1.08]">
                Ready to Accelerate Your Digital Roadmap?
              </h2>
              <p className="text-[#5d606e] leading-relaxed mb-8 font-normal text-base">
                Speak directly with our solutions architects. We provide comprehensive technical scoping, transparent delivery timelines, and dedicated engineering pods for enterprise clients globally.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3 text-sm text-[#181520]/80">
                  <span className="font-bold text-[#181520]">International Desk:</span>
                  <a href={`tel:${COMPANY_CONTACT.usPhone}`} className="text-[#2563eb] hover:underline font-semibold">
                    {COMPANY_CONTACT.usPhoneDisplay}
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-sm text-[#181520]/80">
                  <span className="font-bold text-[#181520]">India Desk:</span>
                  <a href={`tel:${COMPANY_CONTACT.indiaPhone1}`} className="text-[#2563eb] hover:underline font-semibold">
                    {COMPANY_CONTACT.indiaPhone1Display}
                  </a>
                  <span>/</span>
                  <a href={`tel:${COMPANY_CONTACT.indiaPhone2}`} className="text-[#2563eb] hover:underline font-semibold">
                    {COMPANY_CONTACT.indiaPhone2Display}
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-sm text-[#181520]/80">
                  <span className="font-bold text-[#181520]">Official Email:</span>
                  <a href={`mailto:${COMPANY_CONTACT.email}`} className="text-[#2563eb] hover:underline font-semibold">
                    {COMPANY_CONTACT.email}
                  </a>
                </div>
              </div>

              <Link
                href="/contact"
                className="group w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold text-white bg-[#181520] hover:bg-[#2563eb] shadow-lg shadow-[#181520]/10 hover:shadow-blue-500/25 transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Initiate Technical Consultation</span>
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>

            <NoomoParallaxFrame speed={3} className="h-[280px] sm:h-[380px] lg:h-[460px] rounded-3xl noomo-glass p-3 relative overflow-hidden flex items-center justify-center">
              <GlobalGlobe3DCanvas className="w-full h-full" />
            </NoomoParallaxFrame>
          </div>
        </div>
      </section>
    </div>
  );
}
