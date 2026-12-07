import { SERVICES_CATALOG, TECHNICALS_CATALOG } from "./company";
import { SERVICE_EXTENDED_CONTENT } from "./serviceExtended";
import type { MarqueeTechItem } from "@/components/motion/TechMarqueeStrip";

export interface WorkflowPhase {
  phase: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface UnifiedPageData {
  slug: string;
  kind: "service" | "technology";
  title: string;
  category: string;
  tagline: string;
  heroSummary: string;
  isTechnical: boolean;
  deviconClass?: string;
  marqueeEyebrow?: string;
  marqueeTitle?: string;
  marqueeRow1?: MarqueeTechItem[];
  marqueeRow2?: MarqueeTechItem[];
  nonTechCapabilities?: string[];
  showcaseImage: string;
  showcaseAlt: string;
  showcaseCaption: string;
  understandingTitle: string;
  understandingBody: string;
  whyWeUseTitle: string;
  whyWeUseBody: string;
  whyWeUsePoints: string[];
  workflowTitle: string;
  workflowSubtitle: string;
  stages: WorkflowPhase[];
  deliveryTitle: string;
  deliveryBody: string;
  managementTitle: string;
  managementBody: string;
  benefits: string[];
  expectedResults: string[];
  qualityStandards: { title: string; detail: string }[];
  relatedSlugs: { slug: string; title: string; category: string; shortDesc: string }[];
  themeSlug: string;
}

const WEB_MARQUEE_1: MarqueeTechItem[] = [
  { name: "HTML5", icon: "devicon-html5-plain colored" },
  { name: "CSS3", icon: "devicon-css3-plain colored" },
  { name: "TypeScript", icon: "devicon-typescript-plain colored" },
  { name: "React", icon: "devicon-react-original colored" },
  { name: "Next.js", icon: "devicon-nextjs-plain" },
  { name: "Vue.js", icon: "devicon-vuejs-plain colored" },
  { name: "Angular", icon: "devicon-angularjs-plain colored" },
  { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
];

const WEB_MARQUEE_2: MarqueeTechItem[] = [
  { name: "Node.js", icon: "devicon-nodejs-plain colored" },
  { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
  { name: "GraphQL", icon: "devicon-graphql-plain colored" },
  { name: "Redis", icon: "devicon-redis-plain colored" },
  { name: "Docker", icon: "devicon-docker-plain colored" },
  { name: "Cloudflare", icon: "devicon-cloudflare-plain colored" },
  { name: "GitHub", icon: "devicon-github-original" },
];

const MOBILE_MARQUEE_1: MarqueeTechItem[] = [
  { name: "Swift", icon: "devicon-swift-plain colored" },
  { name: "Kotlin", icon: "devicon-kotlin-plain colored" },
  { name: "Flutter", icon: "devicon-flutter-plain colored" },
  { name: "React Native", icon: "devicon-react-original colored" },
  { name: "Dart", icon: "devicon-dart-plain colored" },
  { name: "Figma", icon: "devicon-figma-plain colored" },
  { name: "Firebase", icon: "devicon-firebase-plain colored" },
];

const CLOUD_BACKEND_MARQUEE: MarqueeTechItem[] = [
  { name: "Node.js", icon: "devicon-nodejs-plain colored" },
  { name: "Python", icon: "devicon-python-plain colored" },
  { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
  { name: "MongoDB", icon: "devicon-mongodb-plain colored" },
  { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark colored" },
  { name: "Docker", icon: "devicon-docker-plain colored" },
  { name: "Kubernetes", icon: "devicon-kubernetes-plain colored" },
  { name: "Cloudflare", icon: "devicon-cloudflare-plain colored" },
];

const DEFAULT_QUALITY_STANDARDS = [
  {
    title: "Clean & Maintainable Architecture",
    detail: "Modular TypeScript/domain boundaries, strict linting, and thorough documentation so your team can scale effortlessly.",
  },
  {
    title: "Sub-Second Performance",
    detail: "Engineered for Core Web Vitals, minimal bundle payloads, edge caching, and responsive 60fps interaction across mobile and desktop.",
  },
  {
    title: "Enterprise Security & Compliance",
    detail: "OWASP hardening, encrypted data transport, role-based access control, and automated dependency vulnerability audits.",
  },
  {
    title: "End-to-End Automated QA",
    detail: "Every release passes unit, integration, cross-browser, and real-device viewport verification before reaching production.",
  },
];

interface SubServiceSpec {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  heroSummary: string;
  isTechnical: boolean;
  themeSlug: string;
  showcaseImage: string;
  showcaseAlt: string;
  showcaseCaption: string;
  understandingBody: string;
  whyWeUseBody: string;
  whyWeUsePoints: string[];
  stages: WorkflowPhase[];
  managementBody: string;
  deliveryBody: string;
  benefits: string[];
  expectedResults: string[];
  marqueeRow1?: MarqueeTechItem[];
  marqueeRow2?: MarqueeTechItem[];
  nonTechCapabilities?: string[];
}

export const EXPANDED_SERVICE_SPECS: SubServiceSpec[] = [
  {
    slug: "custom-web-development",
    title: "Custom Web Development",
    category: "Web Development",
    tagline: "Bespoke High-Performance Web Applications Built Without Templates",
    heroSummary:
      "We architect and engineer custom web platforms, interactive customer portals, and enterprise web applications tailored to your exact business workflows and growth goals.",
    isTechnical: true,
    themeSlug: "web-development",
    showcaseImage: "/images/web-development.png",
    showcaseAlt: "Custom Web Development Architecture and Responsive Interfaces",
    showcaseCaption: "Bespoke Next.js, React, and TypeScript web applications engineered for speed and scale.",
    understandingBody:
      "Custom web development replaces rigid templates with purpose-built software tailored to your data models, customer journeys, and third-party integrations. Businesses need bespoke architecture when off-the-shelf themes create performance bottlenecks, security risks, or workflow friction.",
    whyWeUseBody:
      "We pair React, Next.js, and strict TypeScript with modular Tailwind CSS design tokens and edge-cached APIs. This stack delivers instant page transitions, clean search engine indexing, and long-term maintainability without technical debt.",
    whyWeUsePoints: [
      "Server-rendered React & Next.js for sub-second First Contentful Paint",
      "Strict TypeScript contracts preventing runtime regressions",
      "API-first backend integration with CRM, ERP, and payment gateways",
      "Responsive mobile-first layout verified from 320px to 4K displays",
    ],
    stages: [
      {
        phase: "01",
        title: "Requirements & System Blueprint",
        description: "We map user roles, database schemas, API contracts, and Core Web Vitals budgets before writing code.",
        highlights: ["Architecture Spec", "Schema Design", "Performance Budget"],
      },
      {
        phase: "02",
        title: "Figma UI & Component System",
        description: "Interactive wireframes and reusable component libraries ensure brand consistency across every breakpoint.",
        highlights: ["Design Tokens", "Responsive Grid", "Accessibility"],
      },
      {
        phase: "03",
        title: "Iterative Full-Stack Engineering",
        description: "Senior pods ship modular frontend views and secure backend endpoints in transparent weekly sprints.",
        highlights: ["Next.js / React", "TypeScript", "API Integration"],
      },
      {
        phase: "04",
        title: "Automated QA & Edge Launch",
        description: "Cross-browser testing, security scanning, and zero-downtime CI/CD deployment to global CDN infrastructure.",
        highlights: ["E2E Testing", "Security Audit", "Global CDN"],
      },
    ],
    managementBody:
      "Dedicated technical project managers run weekly staging demos, maintain live sprint boards, and keep communication transparent across every milestone.",
    deliveryBody:
      "You receive 100% source code ownership, clean Git repository history, automated CI/CD pipelines, and full technical documentation.",
    benefits: [
      "Sub-second page loads boosting organic SEO & user retention",
      "Zero plugin bloat or fragile third-party theme lock-in",
      "Scalable architecture ready for high-concurrency traffic",
      "100% intellectual property and repository ownership",
    ],
    expectedResults: [
      "Production-deployed custom web application with 95+ Lighthouse performance",
      "Reusable design system & component library",
      "Automated CI/CD pipeline & staging environment",
      "Complete documentation & post-launch handover",
    ],
    marqueeRow1: WEB_MARQUEE_1,
    marqueeRow2: WEB_MARQUEE_2,
  },
  {
    slug: "content-management-systems",
    title: "Content Management Systems",
    category: "Web Development",
    tagline: "Headless & Modular CMS Platforms Empowered for Rapid Publishing",
    heroSummary:
      "Empower your marketing and editorial teams to launch landing pages, manage rich media, and publish multi-channel content effortlessly without touching code.",
    isTechnical: true,
    themeSlug: "web-development",
    showcaseImage: "/images/services/cms-content-platform.jpg",
    showcaseAlt: "Modular Headless Content Management System Workspace",
    showcaseCaption: "Structured content blocks, instant previews, and multi-channel publishing pipelines.",
    understandingBody:
      "A modern Content Management System separates structured content from presentation so teams can publish updates in minutes across web, mobile, and partner portals without waiting on developer deployments.",
    whyWeUseBody:
      "We implement headless CMS architectures (Sanity, Strapi, Contentful) and custom Next.js editorial workflows with instant draft previews, role-based approvals, and global CDN caching.",
    whyWeUsePoints: [
      "Visual block-based page builders with strict brand guardrails",
      "Instant edge revalidation when editors hit Publish",
      "Role-based permissions and editorial approval workflows",
      "Clean structured JSON APIs for omnichannel delivery",
    ],
    stages: [
      {
        phase: "01",
        title: "Content Modeling & Taxonomy",
        description: "We define reusable content types, media schemas, SEO metadata fields, and localization rules.",
        highlights: ["Content Schemas", "SEO Fields", "Taxonomy"],
      },
      {
        phase: "02",
        title: "Editorial Studio Configuration",
        description: "Customizing intuitive authoring dashboards, drag-and-drop sections, and real-time draft previews.",
        highlights: ["Live Preview", "Media Library", "RBAC Roles"],
      },
      {
        phase: "03",
        title: "Frontend & Webhook Integration",
        description: "Connecting Next.js ISR/on-demand revalidation webhooks for instant publishing with static-site speed.",
        highlights: ["Webhooks", "Edge Cache", "GraphQL / REST"],
      },
      {
        phase: "04",
        title: "Team Training & Migration",
        description: "Migrating legacy content cleanly with 301 redirects and training your editors with recorded playbooks.",
        highlights: ["Content Migration", "301 Redirects", "Editor Guide"],
      },
    ],
    managementBody:
      "We collaborate directly with your marketing and content stakeholders to validate editorial ergonomics during every sprint.",
    deliveryBody:
      "Delivered with migrated content, configured publishing roles, automated backups, and hands-on team onboarding.",
    benefits: [
      "Publish new campaigns and pages in minutes without engineering tickets",
      "Built-in SEO controls, OpenGraph tags, and schema markup",
      "Eliminates legacy WordPress plugin vulnerabilities",
      "Scales effortlessly across multiple regions and languages",
    ],
    expectedResults: [
      "Custom CMS studio tailored to your brand blocks",
      "Sub-second public storefront/marketing site speed",
      "Zero-loss legacy content migration & URL redirect map",
      "Recorded video training & governance documentation",
    ],
    marqueeRow1: WEB_MARQUEE_1,
    marqueeRow2: WEB_MARQUEE_2,
  },
  {
    slug: "ecommerce-solutions",
    title: "E-commerce Solutions",
    category: "Web Development",
    tagline: "High-Conversion Online Storefronts, Checkout Flows & Inventory Engines",
    heroSummary:
      "We build fast, secure e-commerce platforms engineered to maximize checkout conversion, handle flash-sale traffic, and synchronize inventory, payments, and fulfillment.",
    isTechnical: true,
    themeSlug: "digital-marketing",
    showcaseImage: "/images/services/ecommerce-checkout-engine.jpg",
    showcaseAlt: "High-Conversion E-commerce Storefront and Checkout Analytics",
    showcaseCaption: "Frictionless product discovery, cart drawers, PCI-compliant checkout, and analytics.",
    understandingBody:
      "Every 100ms of checkout latency costs online retailers measurable revenue. Modern e-commerce solutions unify instant storefront browsing, personalized merchandising, secure multi-currency payments, and automated ERP/shipping sync.",
    whyWeUseBody:
      "We engineer headless Shopify Plus, WooCommerce, and custom Next.js + Stripe storefronts that pair flexible merchandising with instant page loads and rock-solid checkout reliability.",
    whyWeUsePoints: [
      "One-page & express wallet checkouts (Apple Pay, Google Pay, UPI, Stripe)",
      "Real-time inventory, tax, and shipping carrier synchronization",
      "Faceted search, filtering, and mobile-first product galleries",
      "PCI-DSS compliant payment tokenization and fraud protection",
    ],
    stages: [
      {
        phase: "01",
        title: "Catalog & Funnel Architecture",
        description: "Mapping SKU variants, pricing rules, shipping zones, and conversion funnel telemetry.",
        highlights: ["SKU Modeling", "Payment Gateways", "Analytics"],
      },
      {
        phase: "02",
        title: "High-Conversion Storefront UI",
        description: "Designing mobile-thumb-friendly product cards, quick-view drawers, and frictionless cart flows.",
        highlights: ["Mobile UX", "Cart Drawer", "Trust Signals"],
      },
      {
        phase: "03",
        title: "Checkout, ERP & Webhook Engineering",
        description: "Integrating payment gateways, order webhooks, invoice generation, and warehouse fulfillment APIs.",
        highlights: ["Stripe / Razorpay", "Order Sync", "Security"],
      },
      {
        phase: "04",
        title: "Load Testing & Conversion Launch",
        description: "Stress-testing checkout concurrency, verifying pixel tracking, and launching with 99.99% uptime monitoring.",
        highlights: ["Load Testing", "GA4 Ecommerce", "24/7 Monitoring"],
      },
    ],
    managementBody:
      "Our e-commerce pods coordinate tightly with your merchandising, finance, and logistics teams to validate every order state.",
    deliveryBody:
      "Launched with end-to-end test transactions verified, automated order notifications, and real-time revenue dashboards.",
    benefits: [
      "Higher checkout completion rates across mobile & desktop",
      "Automated inventory and order fulfillment synchronization",
      "Built-in upsells, promo codes, and subscription billing support",
      "Resilient infrastructure built for peak seasonal sales",
    ],
    expectedResults: [
      "Fast, mobile-optimized e-commerce storefront",
      "Verified multi-gateway payment & refund flows",
      "Admin dashboard for orders, SKUs, and customer analytics",
      "SEO-structured product pages for Google Shopping",
    ],
    marqueeRow1: WEB_MARQUEE_1,
    marqueeRow2: WEB_MARQUEE_2,
  },
  {
    slug: "website-content-development",
    title: "Website Content Development",
    category: "Web Development",
    tagline: "Conversion-Focused Copywriting, Technical Storytelling & SEO Content",
    heroSummary:
      "Clear, persuasive website content turns visitors into qualified leads. We craft structured service pages, brand messaging, and search-ready editorial copy aligned with your buyers.",
    isTechnical: false,
    themeSlug: "seo-services",
    showcaseImage: "/images/services/seo-aeo-geo-authority.jpg",
    showcaseAlt: "Website Content Strategy and Search Authority Architecture",
    showcaseCaption: "Research-backed messaging frameworks, scannable UX copy, and SEO content hubs.",
    nonTechCapabilities: [
      "Brand Messaging Architecture",
      "Conversion UX Copywriting",
      "Technical Service Pages",
      "Search Intent & Keyword Mapping",
      "Editorial Style Guides",
      "AEO / GEO Structured Answers",
    ],
    understandingBody:
      "Even the fastest website underperforms if visitors cannot immediately understand what you offer, why it matters, and what action to take. Website content development aligns product truth with buyer questions.",
    whyWeUseBody:
      "We combine customer-interview insights, search-intent research, and scannable UX hierarchy so every headline, subhead, and proof point builds trust and guides conversion.",
    whyWeUsePoints: [
      "Value-first headlines crafted for 5-second clarity",
      "Search-intent alignment for organic & AI answer engines",
      "Consistent tone-of-voice across landing pages and product UI",
      "Fact-checked technical explanations without buzzword fluff",
    ],
    stages: [
      {
        phase: "01",
        title: "Audience & Positioning Audit",
        description: "Analyzing buyer objections, competitor messaging gaps, and high-intent search queries.",
        highlights: ["Buyer Personas", "Keyword Map", "Voice Audit"],
      },
      {
        phase: "02",
        title: "Information Architecture & Wirecopy",
        description: "Structuring page sections, headline hierarchy, and proof points before visual layout.",
        highlights: ["Page Outline", "UX Microcopy", "CTAs"],
      },
      {
        phase: "03",
        title: "Drafting & Technical Review",
        description: "Writing clear, authoritative copy reviewed alongside your subject-matter experts.",
        highlights: ["Service Pages", "Case Studies", "FAQ Schema"],
      },
      {
        phase: "04",
        title: "On-Page SEO & Publication",
        description: "Polishing metadata, internal linking, and structured headings ready for live CMS publishing.",
        highlights: ["Meta Titles", "Internal Links", "Live QA"],
      },
    ],
    managementBody:
      "Structured editorial calendars and collaborative review cycles keep stakeholders aligned from outline to final sign-off.",
    deliveryBody:
      "Delivered formatted for your CMS, complete with metadata, alt-text guidelines, and internal linking recommendations.",
    benefits: [
      "Higher visitor engagement and lower bounce rates",
      "Stronger organic visibility across search and AI assistants",
      "Consistent, credible brand voice across every page",
      "Faster sales cycles with pre-answered buyer questions",
    ],
    expectedResults: [
      "Complete page-by-page website copy deck",
      "SEO metadata & structured heading hierarchy",
      "Brand voice & terminology style guide",
      "Ready-to-publish CMS content blocks",
    ],
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    category: "Web Development",
    tagline: "Proactive 24/7 Uptime Monitoring, Security Patching & Performance Care",
    heroSummary:
      "Keep your web platform fast, secure, and continuously updated with proactive dependency patching, automated backups, uptime monitoring, and rapid feature enhancements.",
    isTechnical: true,
    themeSlug: "cloud-hosting-maintenance",
    showcaseImage: "/images/services/cloud-hosting-maintenance.jpg",
    showcaseAlt: "24/7 Website Maintenance, Security Patching and Uptime Telemetry",
    showcaseCaption: "Continuous uptime telemetry, automated backups, and zero-downtime security updates.",
    understandingBody:
      "Websites are living software systems. Frameworks evolve, dependencies publish security patches, and traffic patterns shift. Proactive website maintenance prevents outages and protects customer trust.",
    whyWeUseBody:
      "We pair automated synthetic uptime probes, dependency vulnerability scanning, and staging-first update pipelines so patches never break production.",
    whyWeUsePoints: [
      "24/7 uptime & SSL certificate expiration monitoring",
      "Scheduled framework, CMS, and dependency security updates",
      "Daily encrypted off-site backups with verified restore drills",
      "Monthly Core Web Vitals & broken-link health audits",
    ],
    stages: [
      {
        phase: "01",
        title: "Infrastructure & Security Baseline",
        description: "Auditing hosting configs, SSL/TLS, dependencies, and backup recovery points.",
        highlights: ["Security Audit", "Backup Check", "Telemetry"],
      },
      {
        phase: "02",
        title: "Monitoring & Alert Automation",
        description: "Deploying 60-second uptime checks, error tracking, and Core Web Vitals alerts.",
        highlights: ["Uptime SLA", "Error Logs", "Vitals Alerts"],
      },
      {
        phase: "03",
        title: "Staging-First Patching & Updates",
        description: "Testing all code, plugin, and runtime updates in staging before production rollout.",
        highlights: ["Staging QA", "Zero Downtime", "Patching"],
      },
      {
        phase: "04",
        title: "Monthly Reporting & Optimization",
        description: "Delivering clear monthly health reports plus ongoing speed and UX enhancements.",
        highlights: ["Health Report", "Speed Tuning", "Priority Support"],
      },
    ],
    managementBody:
      "Dedicated support engineers track every ticket with clear SLA response times and monthly health summaries.",
    deliveryBody:
      "Ongoing peace of mind with documented change logs, verified backups, and 99.99% availability governance.",
    benefits: [
      "Eliminates unexpected downtime and security breaches",
      "Preserves fast page speeds as content and traffic grow",
      "Predictable monthly engineering support without hiring full-time",
      "Rapid turnaround on content, UI, and feature updates",
    ],
    expectedResults: [
      "24/7 active uptime & error alerting",
      "Verified daily automated backups",
      "Monthly security, speed & SEO health report",
      "Guaranteed SLA incident response",
    ],
    marqueeRow1: CLOUD_BACKEND_MARQUEE,
  },
  {
    slug: "ios-app-development",
    title: "iOS App Development",
    category: "Mobile Application Development",
    tagline: "Native Swift & SwiftUI Applications Crafted for iPhone & iPad",
    heroSummary:
      "We engineer fluid, native iOS applications using Swift, SwiftUI, and Apple Human Interface Guidelines—delivering 60fps animations, FaceID security, and seamless App Store approval.",
    isTechnical: true,
    themeSlug: "mobile-app-development",
    showcaseImage: "/images/services/mobile-figma-workflow.jpg",
    showcaseAlt: "iOS App Development with SwiftUI and Native iPhone Interfaces",
    showcaseCaption: "Native SwiftUI craftsmanship, Apple Human Interface precision, and TestFlight delivery.",
    understandingBody:
      "iOS users expect instantaneous gesture response, refined typography, strict privacy controls, and tight integration with Apple hardware like FaceID, CoreML, Push Notifications, and Apple Pay.",
    whyWeUseBody:
      "We build native iOS apps with Swift and SwiftUI backed by structured concurrency, CoreData/SwiftData offline caching, and automated XCTest suites for rock-solid App Store releases.",
    whyWeUsePoints: [
      "Native Swift & SwiftUI for 60–120fps ProMotion fluidity",
      "Apple Keychain, FaceID/TouchID, and App Transport Security",
      "Offline-first local persistence with background sync",
      "Automated TestFlight beta distribution & App Store Review compliance",
    ],
    stages: [
      {
        phase: "01",
        title: "iOS Architecture & HIG Planning",
        description: "Mapping iPhone/iPad screen flows, Apple entitlements, and offline data models.",
        highlights: ["Apple HIG", "SwiftData", "API Contracts"],
      },
      {
        phase: "02",
        title: "Figma to SwiftUI Design System",
        description: "Translating interactive Figma prototypes into adaptive Dark/Light Mode SwiftUI components.",
        highlights: ["SwiftUI", "Dynamic Type", "Haptics"],
      },
      {
        phase: "03",
        title: "Native Engineering & Device Lab",
        description: "Implementing features, Apple Pay, push notifications, and testing across physical iPhone models.",
        highlights: ["Swift Concurrency", "FaceID", "XCTest"],
      },
      {
        phase: "04",
        title: "TestFlight & App Store Launch",
        description: "Managing App Store Connect metadata, privacy nutrition labels, and smooth production rollout.",
        highlights: ["TestFlight", "App Review", "Crashlytics"],
      },
    ],
    managementBody:
      "Weekly TestFlight builds let your stakeholders test real iOS interactions on their own iPhones every sprint.",
    deliveryBody:
      "Delivered with clean Xcode workspaces, automated Fastlane CI/CD, and full Apple Developer account handover.",
    benefits: [
      "Unmatched native speed, battery efficiency, and gesture polish",
      "Full access to latest iOS SDKs, widgets, and biometric security",
      "Smooth App Store review compliance without rejection delays",
      "High user retention and App Store rating potential",
    ],
    expectedResults: [
      "Production-ready iOS application live on the App Store",
      "Complete Swift source code & Xcode project",
      "Automated TestFlight & Fastlane release pipeline",
      "Real-time crash telemetry & analytics",
    ],
    marqueeRow1: MOBILE_MARQUEE_1,
  },
  {
    slug: "android-app-development",
    title: "Android App Development",
    category: "Mobile Application Development",
    tagline: "Native Kotlin & Jetpack Compose Apps Built for the Global Android Ecosystem",
    heroSummary:
      "Reach billions of users with resilient, native Android applications engineered in Kotlin and Jetpack Compose—tested across diverse screen sizes, chipsets, and Android OS versions.",
    isTechnical: true,
    themeSlug: "seo-services",
    showcaseImage: "/images/services/mobile-figma-workflow.jpg",
    showcaseAlt: "Android App Development with Kotlin and Material 3 Design",
    showcaseCaption: "Material 3 adaptive layouts, Kotlin Coroutines, and Google Play release engineering.",
    understandingBody:
      "Android powers the majority of global mobile devices across phones, tablets, and enterprise handhelds. Building a reliable Android app requires disciplined state management and broad device compatibility.",
    whyWeUseBody:
      "We use modern Kotlin, Jetpack Compose, Hilt dependency injection, and Room offline databases to craft responsive Material 3 interfaces that perform smoothly even on mid-tier hardware.",
    whyWeUsePoints: [
      "Kotlin Coroutines & Flow for responsive, non-blocking UI",
      "Material 3 adaptive layouts for phones, foldables, and tablets",
      "Room local caching & WorkManager reliable background sync",
      "Google Play Console staged rollouts & Play Integrity security",
    ],
    stages: [
      {
        phase: "01",
        title: "Device Matrix & Architecture",
        description: "Defining supported Android API levels, offline sync rules, and modular MVVM/Clean Architecture.",
        highlights: ["Kotlin MVVM", "Room DB", "API Sync"],
      },
      {
        phase: "02",
        title: "Material 3 UI & Adaptive Grids",
        description: "Crafting responsive Jetpack Compose screens with smooth motion and accessibility support.",
        highlights: ["Jetpack Compose", "Material 3", "Responsive"],
      },
      {
        phase: "03",
        title: "Engineering & Multi-Device QA",
        description: "Building integrations (Google Pay, FCM, Biometrics) and testing across real Samsung/Pixel devices.",
        highlights: ["BiometricPrompt", "FCM Push", "Espresso QA"],
      },
      {
        phase: "04",
        title: "Play Store Bundle & Staged Rollout",
        description: "Generating signed AAB bundles, Data Safety compliance, and monitored Google Play releases.",
        highlights: ["Signed AAB", "Play Store", "Crash Telemetry"],
      },
    ],
    managementBody:
      "Internal Play Console test tracks and Firebase App Distribution deliver testable APKs/AABs every sprint.",
    deliveryBody:
      "Full Kotlin codebase, Gradle build scripts, keystore governance, and Google Play launch management.",
    benefits: [
      "Consistent 60fps performance across wide Android hardware tiers",
      "Reliable background sync and push notification delivery",
      "Strict Play Store security and Data Safety compliance",
      "Future-proof Jetpack Compose codebase",
    ],
    expectedResults: [
      "Published Android application on Google Play Store",
      "Clean, modular Kotlin & Jetpack Compose repository",
      "Automated build & staged rollout pipeline",
      "Real-time ANR/crash monitoring dashboard",
    ],
    marqueeRow1: MOBILE_MARQUEE_1,
  },
  {
    slug: "flutter-react-native",
    title: "Cross-Platform App Development",
    category: "Mobile Application Development",
    tagline: "Single-Codebase Flutter & React Native Apps for iOS and Android",
    heroSummary:
      "Launch on both the Apple App Store and Google Play Store simultaneously from a unified codebase—cutting time-to-market while preserving native-grade speed and polish.",
    isTechnical: true,
    themeSlug: "ai-automation",
    showcaseImage: "/images/services/mobile-figma-workflow.jpg",
    showcaseAlt: "Cross-Platform Flutter and React Native Mobile Engineering",
    showcaseCaption: "Unified Flutter & React Native engineering shipping simultaneously to iPhone and Android.",
    understandingBody:
      "Startups and growing enterprises often need iOS and Android parity without maintaining two separate engineering teams. Cross-platform frameworks deliver shared business logic with native hardware bridges.",
    whyWeUseBody:
      "We specialize in both Flutter (Dart/Impeller) and React Native (TypeScript/New Architecture), choosing the ideal fit based on your team's stack, animation needs, and native module requirements.",
    whyWeUsePoints: [
      "Up to 85–95% shared business logic across iOS and Android",
      "Native platform channels for camera, Bluetooth, biometrics, and maps",
      "60fps–120fps hardware-accelerated rendering",
      "Simultaneous App Store and Play Store feature releases",
    ],
    stages: [
      {
        phase: "01",
        title: "Framework & Bridge Assessment",
        description: "Selecting Flutter or React Native and auditing any custom native Swift/Kotlin hardware bridges.",
        highlights: ["Flutter / RN", "Native Bridges", "State Store"],
      },
      {
        phase: "02",
        title: "Platform-Adaptive UI System",
        description: "Designing shared components that respect both iOS Cupertino and Android Material conventions.",
        highlights: ["Adaptive UI", "Figma Tokens", "Gestures"],
      },
      {
        phase: "03",
        title: "Unified Sprint Engineering",
        description: "Building shared state, offline storage, push notifications, and automated integration tests.",
        highlights: ["Shared Logic", "Offline Cache", "CI Builds"],
      },
      {
        phase: "04",
        title: "Dual-Store Release & OTA",
        description: "Shipping simultaneously to TestFlight/App Store and Google Play with real-time monitoring.",
        highlights: ["Dual Launch", "Fastlane", "Analytics"],
      },
    ],
    managementBody:
      "One unified roadmap, one codebase, and weekly dual-platform builds for iOS and Android stakeholders.",
    deliveryBody:
      "Clean single repository with iOS/Android build configurations, store release pipelines, and full documentation.",
    benefits: [
      "35–45% faster time-to-market compared to dual native teams",
      "Consistent feature parity across iOS and Android",
      "Lower long-term maintenance and feature iteration cost",
      "Native-grade UI smoothness and hardware access",
    ],
    expectedResults: [
      "Live iOS & Android apps from a unified codebase",
      "Automated dual-platform CI/CD release pipeline",
      "Modular TypeScript or Dart architecture",
      "Full App Store & Play Store compliance",
    ],
    marqueeRow1: MOBILE_MARQUEE_1,
  },
  {
    slug: "figma-mobile-prototyping",
    title: "Figma to Mobile App Prototyping",
    category: "Mobile Application Development",
    tagline: "Interactive Figma Design Systems & Clickable Prototypes Ready for Engineering",
    heroSummary:
      "Validate your mobile product before writing a single line of code. We craft pixel-accurate Figma design systems, interactive device prototypes, and developer-ready handoff specs.",
    isTechnical: false,
    themeSlug: "ui-ux-design-qa",
    showcaseImage: "/images/services/mobile-figma-workflow.jpg",
    showcaseAlt: "Figma to Mobile App Prototyping for iPhone and Android",
    showcaseCaption: "End-to-end Figma component libraries, interactive user flows, and native handoff tokens.",
    nonTechCapabilities: [
      "Figma Variables & Design Tokens",
      "Interactive Clickable Prototypes",
      "iOS HIG & Material 3 Parity",
      "User Flow & Journey Mapping",
      "Usability Testing Sessions",
      "Developer Dev-Mode Specs",
    ],
    understandingBody:
      "Building software before validating user flows is the #1 cause of costly rework. Figma mobile prototyping lets founders, stakeholders, and real users test every screen and gesture early.",
    whyWeUseBody:
      "We structure Figma files with Auto Layout, component variants, semantic color/spacing tokens, and realistic micro-interactions so designs translate 1:1 into SwiftUI, Kotlin, or Flutter.",
    whyWeUsePoints: [
      "Testable on real iPhone and Android screens via Figma Mirror",
      "Strict 8pt spacing grids and WCAG-compliant contrast ratios",
      "Tokenized light/dark themes and reusable UI kits",
      "Zero ambiguity during engineering handoff",
    ],
    stages: [
      {
        phase: "01",
        title: "User Flows & Information Architecture",
        description: "Mapping onboarding, core tasks, edge cases, and empty/error states across every screen.",
        highlights: ["User Journeys", "Edge Cases", "Screen Map"],
      },
      {
        phase: "02",
        title: "Low-Fidelity Wireframing",
        description: "Rapidly iterating screen layouts and navigation patterns before committing to visual polish.",
        highlights: ["Wireframes", "Navigation", "Rapid Iteration"],
      },
      {
        phase: "03",
        title: "High-Fidelity Figma Design System",
        description: "Crafting polished iOS & Android screens with reusable components, icons, and typography tokens.",
        highlights: ["Design System", "Components", "Tokens"],
      },
      {
        phase: "04",
        title: "Interactive Prototype & Handoff",
        description: "Wiring clickable transitions for stakeholder sign-off and organizing Dev Mode specs for engineers.",
        highlights: ["Clickable Flow", "Dev Mode", "Asset Export"],
      },
    ],
    managementBody:
      "Async Figma comment reviews and live walkthroughs keep product owners in full control of every screen.",
    deliveryBody:
      "You receive full ownership of the organized Figma workspace, interactive prototype links, and exported asset kit.",
    benefits: [
      "Catch usability friction before expensive engineering begins",
      "Accelerates investor pitches and stakeholder alignment",
      "Cuts frontend development time with tokenized specs",
      "Guarantees cohesive iOS and Android visual quality",
    ],
    expectedResults: [
      "Complete, organized Figma workspace with full ownership",
      "Interactive clickable prototype for iPhone & Android",
      "Tokenized UI kit & icon library",
      "Engineering-ready Dev Mode specifications",
    ],
  },
  {
    slug: "full-stack-development",
    title: "Full Stack Development",
    category: "Full Stack & SaaS",
    tagline: "Unified Frontend, Backend, Database & Cloud Architecture Under One Pod",
    heroSummary:
      "We engineer complete end-to-end web and software systems—uniting responsive React/Next.js interfaces, scalable Node.js/Python APIs, relational/NoSQL databases, and cloud infrastructure.",
    isTechnical: true,
    themeSlug: "custom-software-saas",
    showcaseImage: "/images/services/custom-software-saas.jpg",
    showcaseAlt: "Full Stack Development Architecture and Unified Engineering",
    showcaseCaption: "Cohesive frontend, API, database, and cloud layers engineered by one senior pod.",
    understandingBody:
      "Splitting frontend and backend across disconnected vendors creates API mismatches and slow delivery. Full stack engineering unifies the entire request lifecycle from UI click to database commit.",
    whyWeUseBody:
      "We standardize on TypeScript across Next.js frontends and Node.js/Python microservices backed by PostgreSQL, Redis, and Dockerized cloud deployments.",
    whyWeUsePoints: [
      "End-to-end type safety from database schema to React UI",
      "Clean REST & GraphQL API contracts with OpenAPI docs",
      "Horizontal scaling with Redis caching and read replicas",
      "Zero handoff friction between UI, API, and DevOps engineers",
    ],
    stages: [
      {
        phase: "01",
        title: "Domain & Data Architecture",
        description: "Designing normalized database schemas, auth models, and API boundaries.",
        highlights: ["PostgreSQL", "Auth / RBAC", "API Spec"],
      },
      {
        phase: "02",
        title: "API & Core Business Logic",
        description: "Building secure server endpoints, background queues, and third-party webhook handlers.",
        highlights: ["Node / Python", "Queues", "Validation"],
      },
      {
        phase: "03",
        title: "Responsive Frontend & State",
        description: "Crafting fast React/Next.js dashboards with optimistic updates and error boundaries.",
        highlights: ["Next.js 16", "TypeScript", "Tailwind UI"],
      },
      {
        phase: "04",
        title: "Integration QA & Cloud Rollout",
        description: "Automated API + UI E2E testing and containerized cloud deployment with telemetry.",
        highlights: ["Playwright E2E", "Docker", "AWS / Cloud"],
      },
    ],
    managementBody:
      "Single-pod accountability with bi-weekly feature demos and transparent GitHub/Linear tracking.",
    deliveryBody:
      "Full source repository, infrastructure-as-code scripts, API documentation, and production monitoring.",
    benefits: [
      "Faster feature velocity with zero cross-team silos",
      "Consistent security and validation across client and server",
      "Predictable scaling from MVP to enterprise load",
      "Clean, well-documented codebase ready for internal hiring",
    ],
    expectedResults: [
      "Complete production full-stack application",
      "Documented API & database schema migrations",
      "Automated test suite & CI/CD pipeline",
      "Cloud deployment with uptime & error monitoring",
    ],
    marqueeRow1: WEB_MARQUEE_1,
    marqueeRow2: CLOUD_BACKEND_MARQUEE,
  },
  {
    slug: "enterprise-api-crm",
    title: "Enterprise API & CRM Engineering",
    category: "Full Stack & SaaS",
    tagline: "Secure API Gateways, Custom CRMs & Multi-System Data Synchronization",
    heroSummary:
      "Connect fragmented business tools and legacy databases with custom enterprise APIs, tailored CRM workflows, and real-time event pipelines built for reliability and auditability.",
    isTechnical: true,
    themeSlug: "custom-software-saas",
    showcaseImage: "/images/services/backend-api-architecture.jpg",
    showcaseAlt: "Enterprise API Gateway and CRM Data Architecture",
    showcaseCaption: "Resilient REST/GraphQL gateways, webhook orchestration, and custom CRM pipelines.",
    understandingBody:
      "Growing enterprises often lose hours every day copying data between CRMs, billing systems, ERPs, and customer portals. Custom API & CRM engineering automates those bridges securely.",
    whyWeUseBody:
      "We build idempotent webhook processors, rate-limited API gateways, and custom CRM modules with OAuth2/JWT security, audit logs, and dead-letter retry queues.",
    whyWeUsePoints: [
      "Idempotent event queues preventing duplicate records",
      "OAuth 2.0, JWT, and HMAC webhook signature verification",
      "Bi-directional sync with Salesforce, HubSpot, Stripe, and ERPs",
      "Full request audit trails and latency monitoring",
    ],
    stages: [
      {
        phase: "01",
        title: "Systems & Data Mapping",
        description: "Auditing existing CRM, billing, and ERP schemas to define canonical data models.",
        highlights: ["Data Mapping", "Auth Audit", "Rate Limits"],
      },
      {
        phase: "02",
        title: "API Gateway & Queue Design",
        description: "Architecting REST/GraphQL endpoints and resilient background retry queues.",
        highlights: ["REST / GraphQL", "Retry Queues", "Security"],
      },
      {
        phase: "03",
        title: "Custom CRM Workflows & UI",
        description: "Building tailored pipeline views, role permissions, and automated reporting triggers.",
        highlights: ["CRM Modules", "RBAC", "Automation"],
      },
      {
        phase: "04",
        title: "Load Testing & Production Cutover",
        description: "Verifying payload integrity under load and deploying with real-time alerting.",
        highlights: ["Load QA", "Audit Logs", "Zero Data Loss"],
      },
    ],
    managementBody:
      "Phased rollout plans ensure zero disruption to active sales and operations teams.",
    deliveryBody:
      "Delivered with OpenAPI/Swagger specs, Postman collections, monitoring dashboards, and runbooks.",
    benefits: [
      "Eliminates manual data entry and spreadsheet reconciliation",
      "Single source of truth across sales, finance, and support",
      "Enterprise-grade encryption and compliance auditability",
      "Scales cleanly as transaction volume grows",
    ],
    expectedResults: [
      "Production REST/GraphQL API & webhook engine",
      "Custom CRM interface or bidirectional ERP sync",
      "OpenAPI documentation & security test report",
      "Real-time failure alerting & retry dashboard",
    ],
    marqueeRow1: CLOUD_BACKEND_MARQUEE,
  },
  {
    slug: "paid-social-cro",
    title: "Paid Social & Conversion CRO",
    category: "Digital Marketing & SEO",
    tagline: "Data-Driven Ad Campaigns & Landing Page Optimization That Lower CAC",
    heroSummary:
      "Turn ad spend into predictable pipeline. We pair precision audience targeting across Meta, LinkedIn, and Google Ads with conversion-rate optimization (CRO) on dedicated landing pages.",
    isTechnical: false,
    themeSlug: "digital-marketing",
    showcaseImage: "/images/services/digital-marketing-growth.jpg",
    showcaseAlt: "Paid Advertising Campaigns and Conversion Rate Optimization",
    showcaseCaption: "Multi-channel ad attribution, A/B funnel experiments, and ROI growth telemetry.",
    nonTechCapabilities: [
      "Google & LinkedIn Search/Display Ads",
      "Meta & Retargeting Funnels",
      "Landing Page A/B Testing",
      "Server-Side Conversion Tracking",
      "Audience & Lookalike Segmentation",
      "Weekly ROAS & CAC Reporting",
    ],
    understandingBody:
      "Running ads to a generic homepage wastes budget. High-performing acquisition pairs granular audience intent with tailored landing pages and accurate conversion attribution.",
    whyWeUseBody:
      "We combine creative split-testing, server-side conversion APIs (CAPI/GA4), and landing page heatmaps to continuously lower cost-per-qualified-lead.",
    whyWeUsePoints: [
      "Full-funnel attribution from ad click to closed deal",
      "Dedicated high-speed landing pages matched to ad intent",
      "Disciplined negative-keyword and audience exclusions",
      "Transparent weekly ROAS, CPL, and pipeline reporting",
    ],
    stages: [
      {
        phase: "01",
        title: "ICP, Offer & Tracking Audit",
        description: "Defining ideal buyer segments, unit economics, and server-side conversion pixels.",
        highlights: ["ICP Research", "GA4 / CAPI", "Unit Economics"],
      },
      {
        phase: "02",
        title: "Creative & Landing Page Sprint",
        description: "Producing ad variations and conversion-focused landing pages with clear social proof.",
        highlights: ["Ad Creatives", "Landing Pages", "Copywriting"],
      },
      {
        phase: "03",
        title: "Campaign Launch & Bid Calibration",
        description: "Launching structured campaigns across Search, LinkedIn, and Meta with tight budget controls.",
        highlights: ["Bid Strategy", "A/B Splits", "Retargeting"],
      },
      {
        phase: "04",
        title: "CRO & Scaling Winners",
        description: "Cutting underperforming segments, optimizing form conversion, and scaling winning ad sets.",
        highlights: ["CRO Tests", "ROAS Growth", "Live Reports"],
      },
    ],
    managementBody:
      "Weekly performance reviews break down spend, cost-per-lead, and next-week optimization experiments.",
    deliveryBody:
      "You retain 100% ownership of all ad accounts, pixels, creative assets, and live Looker/GA4 dashboards.",
    benefits: [
      "Lower cost per acquisition and higher lead quality",
      "Eliminates wasted spend on non-converting keywords",
      "Clear visibility into campaign ROI and payback period",
      "Compounding landing page conversion improvements",
    ],
    expectedResults: [
      "Structured multi-channel ad campaigns in your own accounts",
      "High-converting campaign landing pages",
      "Verified server-side conversion & CRM tracking",
      "Weekly ROAS & lead-quality scorecard",
    ],
  },
  {
    slug: "aeo-geo-authority",
    title: "AEO & GEO Search Authority",
    category: "Digital Marketing & SEO",
    tagline: "Optimize Your Brand for AI Answer Engines, ChatGPT, Perplexity & Google SGE",
    heroSummary:
      "Search has evolved beyond 10 blue links. We structure your technical schema, authoritative citations, and semantic content so AI engines and Google Overviews recommend your brand first.",
    isTechnical: false,
    themeSlug: "seo-services",
    showcaseImage: "/images/services/seo-aeo-geo-authority.jpg",
    showcaseAlt: "Answer Engine Optimization and Generative Engine Authority",
    showcaseCaption: "Structured JSON-LD entities, citation authority, and AI search visibility.",
    nonTechCapabilities: [
      "Answer Engine Optimization (AEO)",
      "Generative Engine Optimization (GEO)",
      "JSON-LD Entity & Schema Graphs",
      "Topical Authority Clustering",
      "Zero-Click Snippet Capture",
      "AI Citation Share Tracking",
    ],
    understandingBody:
      "Buyers increasingly ask ChatGPT, Gemini, Perplexity, and Google AI Overviews for vendor recommendations. AEO & GEO ensure your brand is accurately understood, trusted, and cited in those answers.",
    whyWeUseBody:
      "We combine clean semantic HTML, deep JSON-LD schema graphs, verifiable data points, and authoritative topic clusters that both traditional crawlers and LLM retrieval pipelines reward.",
    whyWeUsePoints: [
      "Machine-readable Organization, Service, and FAQPage JSON-LD",
      "Direct, evidence-backed answers structured for AI extraction",
      "Topical authority hubs covering full buyer questions",
      "Ongoing monitoring of brand citations across AI engines",
    ],
    stages: [
      {
        phase: "01",
        title: "AI Visibility & Entity Audit",
        description: "Benchmarking how Google, ChatGPT, and Perplexity currently describe and rank your brand.",
        highlights: ["Entity Audit", "AI Share", "Competitor Gap"],
      },
      {
        phase: "02",
        title: "Schema & Semantic Architecture",
        description: "Implementing rich JSON-LD structured data and clean semantic heading hierarchies.",
        highlights: ["JSON-LD", "Entity Graph", "Clean HTML"],
      },
      {
        phase: "03",
        title: "Authoritative Content Clusters",
        description: "Publishing original benchmarks, comparison guides, and structured FAQ hubs.",
        highlights: ["Topic Clusters", "Original Data", "E-E-A-T"],
      },
      {
        phase: "04",
        title: "Citation Growth & Tracking",
        description: "Building third-party authority mentions and tracking AI answer share monthly.",
        highlights: ["Digital PR", "AI Citations", "Monthly Audit"],
      },
    ],
    managementBody:
      "Monthly authority sprints track keyword rankings alongside AI overview and LLM citation share.",
    deliveryBody:
      "Delivered with deployed schema markup, published topic hubs, and ongoing citation analytics.",
    benefits: [
      "Future-proofs organic acquisition for AI-first search",
      "Captures featured snippets and AI Overview citations",
      "Establishes undeniable category credibility with buyers",
      "Drives high-intent inbound leads with zero ad click cost",
    ],
    expectedResults: [
      "Validated JSON-LD entity & FAQ schema across key pages",
      "Published topical authority content cluster",
      "Measurable lift in organic & AI-referred traffic",
      "Monthly search + AI citation benchmark report",
    ],
  },
  {
    slug: "wireframing-prototyping",
    title: "Wireframing & Prototyping",
    category: "UI/UX Design & QA",
    tagline: "User-Tested Information Architecture, Wireframes & Interactive Flows",
    heroSummary:
      "Transform complex product ideas into clear, intuitive user journeys. We map workflows, craft structured wireframes, and validate interactive prototypes before development begins.",
    isTechnical: false,
    themeSlug: "ui-ux-design-qa",
    showcaseImage: "/images/services/ui-ux-design-qa.jpg",
    showcaseAlt: "UI/UX Wireframing, User Journey Mapping and Interactive Prototyping",
    showcaseCaption: "Structured wireframes, Figma component libraries, and usability-tested prototypes.",
    nonTechCapabilities: [
      "User Research & Journey Mapping",
      "Information Architecture",
      "Low & High-Fidelity Wireframes",
      "Interactive Figma Prototypes",
      "WCAG Accessibility Audits",
      "Usability Testing",
    ],
    understandingBody:
      "Rushing straight into visual design or coding leads to confusing navigation and expensive pivots. Wireframing isolates layout, hierarchy, and user flow so every screen works logically first.",
    whyWeUseBody:
      "We use collaborative Figma workshops, user-flow diagrams, and task-based usability tests to eliminate friction before engineering starts.",
    whyWeUsePoints: [
      "Validates complex multi-step workflows early",
      "Aligns founders, product managers, and engineers visually",
      "Ensures mobile and desktop responsiveness from day one",
      "Reduces mid-sprint scope changes and rework",
    ],
    stages: [
      {
        phase: "01",
        title: "User Research & Flow Mapping",
        description: "Documenting user personas, core tasks, and end-to-end journey diagrams.",
        highlights: ["Personas", "Flowcharts", "Competitor UX"],
      },
      {
        phase: "02",
        title: "Structural Wireframing",
        description: "Sketching clean low-fidelity layouts focused on hierarchy, copy, and primary actions.",
        highlights: ["Wireframes", "Grid Logic", "IA Hierarchy"],
      },
      {
        phase: "03",
        title: "Interactive Prototyping",
        description: "Connecting screens into clickable Figma prototypes for realistic task walkthroughs.",
        highlights: ["Clickable Flow", "Micro-States", "Mobile & Web"],
      },
      {
        phase: "04",
        title: "Usability Validation & Handoff",
        description: "Refining friction points from stakeholder/user feedback and locking specs for UI & dev.",
        highlights: ["Usability QA", "Sign-Off", "Spec Handoff"],
      },
    ],
    managementBody:
      "Fast 48-hour iteration loops with live Figma walkthroughs keep momentum high.",
    deliveryBody:
      "Complete Figma wireframe & prototype workspace ready for visual styling or direct engineering.",
    benefits: [
      "De-risks product launches by validating UX early",
      "Improves task completion rates and user onboarding",
      "Saves 30%+ engineering hours by preventing rework",
      "Creates crystal-clear scope alignment",
    ],
    expectedResults: [
      "End-to-end user journey & IA map",
      "Responsive desktop & mobile wireframes",
      "Interactive clickable prototype",
      "Validated UX specification for engineering",
    ],
  },
  {
    slug: "automated-qa-testing",
    title: "Automated QA & E2E Testing",
    category: "UI/UX Design & QA",
    tagline: "Playwright E2E Suites, Cross-Browser Audits & Zero-Regression CI/CD Gates",
    heroSummary:
      "Ship with total confidence. We build automated Playwright & Jest test suites paired with manual exploratory QA across real mobile devices and browsers to catch bugs before users ever see them.",
    isTechnical: true,
    themeSlug: "ui-ux-design-qa",
    showcaseImage: "/images/services/ui-ux-design-qa.jpg",
    showcaseAlt: "Automated QA Testing, Cross-Browser Verification and E2E Pipelines",
    showcaseCaption: "Automated Playwright E2E regression suites, mobile viewport audits, and CI gates.",
    understandingBody:
      "Manual spot-checking misses subtle regressions on mobile viewports, checkout edge cases, and API timeouts. Automated QA embeds continuous verification directly into every pull request.",
    whyWeUseBody:
      "We combine Playwright cross-browser E2E testing, Vitest/Jest unit coverage, and Lighthouse CI performance budgets so broken builds never reach production.",
    whyWeUsePoints: [
      "Cross-browser testing on Chromium, WebKit (Safari), and Firefox",
      "Responsive viewport matrix verification (320px to 1440px+)",
      "Automated form, auth, and checkout flow assertions",
      "Accessibility (WCAG 2.1 AA) and console-error zero-tolerance gates",
    ],
    stages: [
      {
        phase: "01",
        title: "Test Plan & Risk Matrix",
        description: "Identifying critical revenue flows, auth boundaries, and target device/browser matrices.",
        highlights: ["Risk Matrix", "Device Lab", "Coverage Plan"],
      },
      {
        phase: "02",
        title: "Automated E2E & API Suite",
        description: "Writing deterministic Playwright & API tests covering happy paths and edge cases.",
        highlights: ["Playwright", "API Tests", "Assertions"],
      },
      {
        phase: "03",
        title: "Manual Exploratory & Mobile QA",
        description: "Testing touch gestures, network throttling, and visual polish on real smartphones.",
        highlights: ["Touch QA", "Visual Audit", "Bug Reports"],
      },
      {
        phase: "04",
        title: "CI/CD Gate Integration",
        description: "Wiring automated test runs into GitHub Actions so every deploy is verified automatically.",
        highlights: ["GitHub Actions", "Zero Regression", "Test Reports"],
      },
    ],
    managementBody:
      "Clear bug triage boards with video recordings, console traces, and reproduction steps speed up fixes.",
    deliveryBody:
      "Delivered with maintainable test suites inside your repository and automated CI execution reports.",
    benefits: [
      "Virtually eliminates production hotfixes and broken releases",
      "Protects conversion-critical checkout and signup funnels",
      "Enforces responsive, accessible quality on every commit",
      "Frees senior engineers from repetitive manual regression checks",
    ],
    expectedResults: [
      "Automated Playwright E2E regression suite",
      "Cross-browser & mobile responsiveness audit report",
      "CI/CD automated quality gates",
      "Verified bug resolution & stability sign-off",
    ],
    marqueeRow1: [
      { name: "Playwright", icon: "devicon-playwright-plain colored" },
      { name: "Jest", icon: "devicon-jest-plain colored" },
      { name: "TypeScript", icon: "devicon-typescript-plain colored" },
      { name: "GitHub Actions", icon: "devicon-github-original" },
      { name: "Chrome DevTools", icon: "devicon-chrome-plain colored" },
    ],
  },
  {
    slug: "graphic-design-branding",
    title: "Graphic Design & Brand Identity",
    category: "Graphics & Videos",
    tagline: "Cohesive Visual Identities, Brand Systems & High-Impact Marketing Creatives",
    heroSummary:
      "Stand out in crowded markets with memorable brand identity systems, custom vector illustrations, pitch decks, and conversion-ready social and campaign creatives.",
    isTechnical: false,
    themeSlug: "creative-media",
    showcaseImage: "/images/services/creative-media-studio.jpg",
    showcaseAlt: "Graphic Design, Brand Identity Systems and Marketing Creatives",
    showcaseCaption: "Distinctive typography, color systems, brand guidelines, and multi-channel creative kits.",
    nonTechCapabilities: [
      "Logo & Visual Identity Systems",
      "Comprehensive Brand Guidelines",
      "Marketing & Social Media Kits",
      "Investor & Sales Pitch Decks",
      "Custom Vector Illustrations",
      "Print & Packaging Design",
    ],
    understandingBody:
      "Fragmented visuals erode buyer trust. A cohesive graphic design and brand identity system ensures every touchpoint—from your website hero to LinkedIn ads and pitch decks—looks unmistakably yours.",
    whyWeUseBody:
      "Our senior brand designers combine strategic positioning with crisp vector craft, balanced typography scales, and reusable Figma/Adobe creative templates.",
    whyWeUsePoints: [
      "Original vector logos and scalable brand marks",
      "Accessible color palettes tailored for digital and print",
      "Reusable social and ad templates for rapid campaign launches",
      "Print-ready CMYK and crisp web-ready SVG/PNG exports",
    ],
    stages: [
      {
        phase: "01",
        title: "Brand Discovery & Moodboarding",
        description: "Defining visual territory, competitor differentiation, and emotional brand tone.",
        highlights: ["Moodboards", "Positioning", "Color Theory"],
      },
      {
        phase: "02",
        title: "Identity Concepts & Typography",
        description: "Exploring primary marks, secondary lockups, type pairings, and graphic motifs.",
        highlights: ["Logo Concepts", "Typography", "Palette"],
      },
      {
        phase: "03",
        title: "Campaign & Social Collateral",
        description: "Designing pitch decks, ad banners, social templates, and custom UI illustrations.",
        highlights: ["Ad Creatives", "Pitch Decks", "Illustrations"],
      },
      {
        phase: "04",
        title: "Brand Book & Asset Handover",
        description: "Delivering comprehensive brand guidelines and organized source files for your team.",
        highlights: ["Brand Book", "SVG / Vector", "Figma Kits"],
      },
    ],
    managementBody:
      "Curated concept presentations with clear rationale and two structured revision rounds keep sign-offs smooth.",
    deliveryBody:
      "Delivered with full vector source files (AI/Figma/SVG), font licenses guide, and ready-to-use social templates.",
    benefits: [
      "Builds instant visual authority and brand recall",
      "Speeds up marketing launches with reusable creative systems",
      "Unifies product UI, web, and offline collateral",
      "Full commercial rights to all custom artwork",
    ],
    expectedResults: [
      "Complete brand identity & guidelines PDF/Figma book",
      "Logo suite in vector SVG, PNG, and print formats",
      "Social media & paid-ad creative templates",
      "Organized source files with full IP ownership",
    ],
  },
  {
    slug: "motion-video-editing",
    title: "2D/3D Motion & Video Editing",
    category: "Graphics & Videos",
    tagline: "Commercial Video Editing, 3D Product Animations & Storytelling",
    heroSummary:
      "Capture attention in the first three seconds. We produce crisp SaaS explainer videos, 3D product reveals, commercial edits, and short-form social reels with studio-grade color and sound.",
    isTechnical: false,
    themeSlug: "creative-media",
    showcaseImage: "/images/services/creative-media-studio.jpg",
    showcaseAlt: "2D and 3D Motion Graphics and Commercial Video Editing Studio",
    showcaseCaption: "4K multi-track editing, kinetic typography, 3D product motion, and sound mastering.",
    nonTechCapabilities: [
      "SaaS Product Demo & Explainer Videos",
      "3D Product & UI Motion Graphics",
      "Commercial & Corporate Video Editing",
      "Short-Form Reels & YouTube Shorts",
      "Color Grading & Sound Design",
      "Kinetic Typography & VFX",
    ],
    understandingBody:
      "Video is the highest-converting medium for explaining complex software and building emotional trust. Crisp pacing, clean motion graphics, and clear audio turn viewers into qualified prospects.",
    whyWeUseBody:
      "We combine After Effects, Blender/Cinema 4D, and DaVinci Resolve workflows to deliver sharp 4K masters alongside lightweight web-ready MP4/Lottie exports.",
    whyWeUsePoints: [
      "Story-first scripting and storyboarded pacing",
      "Clean 2D/3D UI callouts that highlight product value clearly",
      "Broadcast-standard color grading and audio mastering",
      "Multi-aspect exports (16:9 web/YouTube, 9:16 Reels, 1:1 feeds)",
    ],
    stages: [
      {
        phase: "01",
        title: "Script, Hook & Storyboard",
        description: "Crafting punchy opening hooks, voiceover scripts, and visual scene-by-scene storyboards.",
        highlights: ["Scriptwriting", "Storyboard", "Pacing"],
      },
      {
        phase: "02",
        title: "Styleframes & 2D/3D Asset Prep",
        description: "Designing brand-matched styleframes, 3D product rigs, and UI screen captures.",
        highlights: ["Styleframes", "3D Modeling", "UI Prep"],
      },
      {
        phase: "03",
        title: "Animation, Editing & Sound Mix",
        description: "Animating smooth motion curves, cutting narrative pacing, and layering music & SFX.",
        highlights: ["Motion Curves", "Color Grade", "Audio Mix"],
      },
      {
        phase: "04",
        title: "Multi-Format Mastering",
        description: "Delivering 4K masters, web-compressed MP4s, captions, and vertical social cuts.",
        highlights: ["4K Masters", "Web MP4", "Subtitles"],
      },
    ],
    managementBody:
      "Timecoded frame-by-frame review links make feedback effortless and revisions rapid.",
    deliveryBody:
      "Delivered with master 4K files, social aspect ratios, clean caption SRTs, and organized project files.",
    benefits: [
      "Boosts landing page conversion and time-on-site",
      "Explains complex SaaS or technical workflows in under 60 seconds",
      "Increases ad click-through rates across LinkedIn, Meta, and YouTube",
      "Consistent studio-grade polish across every video",
    ],
    expectedResults: [
      "Final 4K master video + lightweight web-optimized MP4",
      "16:9, 9:16, and 1:1 multi-platform cuts",
      "Burned-in & SRT caption files",
      "Licensed music & clean project archive",
    ],
  },
];

interface ExpandedTechSpec {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  heroSummary: string;
  devicon: string;
  themeSlug: string;
  showcaseImage: string;
  showcaseAlt: string;
  showcaseCaption: string;
  understandingBody: string;
  whyWeUseBody: string;
  whyWeUsePoints: string[];
  stages: WorkflowPhase[];
  managementBody: string;
  deliveryBody: string;
  benefits: string[];
  expectedResults: string[];
  marqueeRow1: MarqueeTechItem[];
  marqueeRow2?: MarqueeTechItem[];
}

export const EXPANDED_TECH_SPECS: ExpandedTechSpec[] = [
  {
    slug: "html5",
    name: "HTML5",
    category: "Frontend Development",
    tagline: "Semantic Document Structure, Native Accessibility & Multimedia Foundation",
    heroSummary:
      "HTML5 is the structural backbone of every modern web application. We author clean, semantic, W3C-valid HTML5 markup engineered for instant browser parsing, screen-reader accessibility, and top search engine indexing.",
    devicon: "devicon-html5-plain colored",
    themeSlug: "web-development",
    showcaseImage: "/images/web-development.png",
    showcaseAlt: "HTML5 Semantic Architecture and Web Standards",
    showcaseCaption: "Semantic landmarks, native form validation, and SEO-ready DOM structure.",
    understandingBody:
      "HTML5 defines the meaningful structure of web pages—headings, landmarks, forms, media, and metadata. Clean HTML5 ensures browsers, assistive technologies, and search engine crawlers understand your content effortlessly.",
    whyWeUseBody:
      "Poor div-soup markup hurts accessibility, Core Web Vitals, and SEO. We enforce strict semantic HTML5 elements (<main>, <article>, <nav>, native controls) across every component.",
    whyWeUsePoints: [
      "Semantic landmarks for WCAG 2.1 AA screen-reader navigation",
      "Lean DOM depth for faster browser style & layout calculation",
      "Native lazy-loading, responsive <picture>, and accessible forms",
      "Clean heading hierarchy that strengthens SEO crawlability",
    ],
    stages: [
      { phase: "01", title: "Semantic IA Mapping", description: "Structuring landmarks, heading levels, and schema hooks.", highlights: ["Landmarks", "H1-H3 Tree", "ARIA"] },
      { phase: "02", title: "Component Markup Authoring", description: "Building clean JSX/HTML5 templates with accessible interactive controls.", highlights: ["Native Controls", "Forms", "Media"] },
      { phase: "03", title: "Accessibility & DOM Audit", description: "Verifying keyboard focus order, contrast, and zero HTML validation errors.", highlights: ["WCAG 2.1", "Keyboard Nav", "Lighthouse"] },
      { phase: "04", title: "Production SSR & Hydration", description: "Streaming clean server-rendered HTML5 from edge nodes.", highlights: ["Fast TTFB", "SEO Ready", "Zero Shift"] },
    ],
    managementBody: "Every pull request undergoes automated accessibility and semantic HTML linting before review.",
    deliveryBody: "Clean, readable component markup documented with clear accessibility attributes and zero bloat.",
    benefits: [
      "Higher Google Lighthouse Accessibility & SEO scores",
      "Faster initial page paint on mobile networks",
      "Inclusive experience for keyboard and assistive-tech users",
      "Lower CSS complexity thanks to clean DOM structure",
    ],
    expectedResults: [
      "95–100 Lighthouse Accessibility & Best Practices scores",
      "Clean semantic component templates",
      "Validated structured metadata & OpenGraph tags",
      "Cross-browser rendering consistency",
    ],
    marqueeRow1: WEB_MARQUEE_1,
  },
  {
    slug: "css3",
    name: "CSS3",
    category: "Frontend Development",
    tagline: "Modern Layout Systems, Fluid Typography & GPU-Accelerated Motion",
    heroSummary:
      "CSS3 powers responsive visual precision across every screen size. We use CSS Grid, Flexbox, Custom Properties, and hardware-accelerated transforms to craft fluid, zero-overflow interfaces.",
    devicon: "devicon-css3-plain colored",
    themeSlug: "web-development",
    showcaseImage: "/images/services/ui-ux-design-qa.jpg",
    showcaseAlt: "CSS3 Grid, Flexbox and Responsive Design Systems",
    showcaseCaption: "Fluid CSS Grid & Flexbox layouts, design tokens, and 60fps GPU transitions.",
    understandingBody:
      "CSS3 controls visual layout, typography, spacing, and motion on the web. Modern CSS features like Grid, Flexbox, clamp(), and CSS variables eliminate fragile JavaScript layout hacks.",
    whyWeUseBody:
      "We author token-driven CSS3 with GPU-composited animations (transform/opacity) so pages stay silky smooth on mobile devices with zero layout thrashing or horizontal overflow.",
    whyWeUsePoints: [
      "CSS Grid & Flexbox for responsive 320px-to-4K layouts",
      "CSS Custom Properties for instant theming & design tokens",
      "Fluid clamp() typography that scales smoothly across screens",
      "GPU-composited animations respecting prefers-reduced-motion",
    ],
    stages: [
      { phase: "01", title: "Design Token Definition", description: "Encoding color, spacing, radius, and type scales as CSS variables.", highlights: ["Tokens", "Type Scale", "Contrast"] },
      { phase: "02", title: "Fluid Grid Engineering", description: "Building mobile-first Grid & Flexbox templates with zero overflow.", highlights: ["CSS Grid", "Flexbox", "320px+"] },
      { phase: "03", title: "Motion & Micro-Interactions", description: "Adding subtle GPU transitions that respect reduced-motion preferences.", highlights: ["60fps", "GPU Layer", "A11y Motion"] },
      { phase: "04", title: "Cross-Browser Polish", description: "Verifying Safari, Chrome, Firefox, and mobile rendering parity.", highlights: ["WebKit", "Chromium", "PurgeCSS"] },
    ],
    managementBody: "Visual regression checks verify every breakpoint from 320px mobile to 1440px+ desktop.",
    deliveryBody: "Minimal, purged production stylesheets with clear token documentation and zero unused CSS.",
    benefits: [
      "Zero horizontal scroll issues across all mobile devices",
      "Consistent visual rhythm and brand polish",
      "Tiny CSS bundle sizes for instant first paint",
      "Smooth 60fps transitions without battery drain",
    ],
    expectedResults: [
      "100% responsive stylesheets across 9+ viewport sizes",
      "Reusable CSS token architecture",
      "Sub-0.05 Cumulative Layout Shift (CLS)",
      "Cross-browser verified visual polish",
    ],
    marqueeRow1: WEB_MARQUEE_1,
  },
  {
    slug: "angular",
    name: "Angular",
    category: "Frontend Development",
    tagline: "Enterprise TypeScript Framework for Complex, Long-Lived Web Applications",
    heroSummary:
      "Angular provides a batteries-included, opinionated TypeScript architecture ideal for large enterprise portals, financial dashboards, and multi-team internal platforms.",
    devicon: "devicon-angularjs-plain colored",
    themeSlug: "custom-software-saas",
    showcaseImage: "/images/services/custom-software-saas.jpg",
    showcaseAlt: "Angular Enterprise Web Application Architecture",
    showcaseCaption: "Standalone components, RxJS reactive streams, and strict enterprise TypeScript.",
    understandingBody:
      "Large organizations need standardized conventions so multiple engineering teams can work in parallel. Angular includes routing, forms, HTTP, dependency injection, and testing out of the box.",
    whyWeUseBody:
      "We leverage modern Angular standalone components, Signals, and RxJS reactive patterns to build predictable, strongly typed enterprise applications with minimal third-party churn.",
    whyWeUsePoints: [
      "Built-in Dependency Injection and modular feature boundaries",
      "Signals & RxJS for complex real-time data streams",
      "Strict Reactive Forms with enterprise validation rules",
      "Long-term Google-backed LTS release cadence",
    ],
    stages: [
      { phase: "01", title: "Workspace & Module Architecture", description: "Structuring standalone features, shared UI libraries, and strict TypeScript.", highlights: ["Standalone", "Nx / CLI", "Strict TS"] },
      { phase: "02", title: "State & Reactive Data Layer", description: "Implementing Signals, NgRx/RxJS services, and typed HTTP interceptors.", highlights: ["Signals", "RxJS", "Interceptors"] },
      { phase: "03", title: "Enterprise Forms & RBAC UI", description: "Building multi-step validated workflows and role-gated routes.", highlights: ["Reactive Forms", "Route Guards", "A11y"] },
      { phase: "04", title: "Bundle Optimization & Testing", description: "Lazy-loading feature chunks and running Karma/Playwright test suites.", highlights: ["Lazy Routes", "E2E QA", "SSR / Hydration"] },
    ],
    managementBody: "Standardized Angular schematics and strict lint rules keep multi-developer codebases uniform.",
    deliveryBody: "Delivered with clean workspace configs, automated unit/E2E tests, and production SSR/CDN builds.",
    benefits: [
      "High maintainability across large engineering teams",
      "Predictable state and form handling for complex workflows",
      "Strong compile-time safety reducing production bugs",
      "Long-term stability for multi-year enterprise roadmaps",
    ],
    expectedResults: [
      "Production Angular application with lazy-loaded bundles",
      "Strongly typed API & state management layer",
      "Automated unit & E2E test suite",
      "Architecture & onboarding documentation",
    ],
    marqueeRow1: WEB_MARQUEE_1,
  },
  {
    slug: "react-js",
    name: "React.js",
    category: "Frontend Development",
    tagline: "Component-Driven UI Engineering for Fast, Interactive Web Products",
    heroSummary:
      "React.js is the world's leading UI library for building responsive, stateful web interfaces. We engineer clean, composable React 19 components that power SaaS dashboards, marketplaces, and consumer apps.",
    devicon: "devicon-react-original colored",
    themeSlug: "web-development",
    showcaseImage: "/images/web-development.png",
    showcaseAlt: "React.js Component Architecture and Interactive UI",
    showcaseCaption: "Composable React components, concurrent rendering, and zero-jank state management.",
    understandingBody:
      "React lets engineering teams break complex interfaces into isolated, reusable components that manage their own state and update efficiently via declarative rendering.",
    whyWeUseBody:
      "We pair React 19 with strict TypeScript, React Compiler/memoization best practices, and accessible headless primitives (Radix/shadcn) to deliver snappy, bug-free user experiences.",
    whyWeUsePoints: [
      "Reusable, testable UI component libraries",
      "Concurrent rendering & Suspense for smooth loading states",
      "Rich ecosystem of accessible UI & data-grid primitives",
      "Seamless alignment with React Native for mobile expansion",
    ],
    stages: [
      { phase: "01", title: "Component & State Architecture", description: "Designing atomic UI primitives and server/client state boundaries.", highlights: ["UI Primitives", "State Design", "TypeScript"] },
      { phase: "02", title: "Interactive Feature Engineering", description: "Building responsive views, optimistic mutations, and clean error boundaries.", highlights: ["Hooks", "Optimistic UI", "Suspense"] },
      { phase: "03", title: "Performance & Render Profiling", description: "Eliminating unnecessary re-renders and code-splitting heavy modules.", highlights: ["Profiler", "Lazy Split", "Web Vitals"] },
      { phase: "04", title: "Testing & Production Release", description: "Verifying component behavior with React Testing Library and Playwright.", highlights: ["Unit QA", "E2E Tests", "CI/CD"] },
    ],
    managementBody: "Component-driven Storybook/staging previews let you inspect every interactive state early.",
    deliveryBody: "Modular React codebase with strict TypeScript types, reusable UI library, and full test coverage.",
    benefits: [
      "Faster feature iteration via reusable UI components",
      "Instant, app-like responsiveness in the browser",
      "Easy hiring and long-term ecosystem support",
      "Shared mental model with React Native mobile apps",
    ],
    expectedResults: [
      "Production React web application",
      "Documented, reusable TypeScript component library",
      "Optimized bundle splitting & 95+ Lighthouse speed",
      "Automated component & E2E tests",
    ],
    marqueeRow1: WEB_MARQUEE_1,
  },
  {
    slug: "next-js",
    name: "Next.js",
    category: "Frontend Development",
    tagline: "Full-Stack React Framework for Instant Page Loads, SSR & Global Edge Scale",
    heroSummary:
      "Next.js powers modern, high-speed web platforms with App Router, Server Components, Turbopack builds, and hybrid static/edge rendering—delivering unmatched SEO and Core Web Vitals.",
    devicon: "devicon-nextjs-plain",
    themeSlug: "ai-automation",
    showcaseImage: "/images/web-development.png",
    showcaseAlt: "Next.js App Router and Edge Rendering Architecture",
    showcaseCaption: "React Server Components, Turbopack performance, and instant edge caching.",
    understandingBody:
      "Client-only React apps ship heavy JavaScript before showing content. Next.js renders HTML on the server and edge, streaming instant content to users while keeping interactive client islands lean.",
    whyWeUseBody:
      "We build on Next.js App Router with Server Components, Cache Components, next/image optimization, and strict TypeScript so every route achieves sub-second load times and top search visibility.",
    whyWeUsePoints: [
      "React Server Components reducing client JavaScript payloads",
      "Automatic image optimization, font preloading, and code splitting",
      "Dynamic metadata, sitemaps, and JSON-LD for peak SEO",
      "Seamless deployment to Vercel, Cloudflare, or Dockerized AWS",
    ],
    stages: [
      { phase: "01", title: "Route & Caching Strategy", description: "Planning static, streaming, and dynamic App Router boundaries.", highlights: ["App Router", "ISR / Cache", "SEO Routes"] },
      { phase: "02", title: "Server & Client Component Split", description: "Keeping data fetching on the server and interactive islands lightweight.", highlights: ["RSC", "Server Actions", "TypeScript"] },
      { phase: "03", title: "Core Web Vitals Tuning", description: "Optimizing LCP images, font subsets, and streaming Suspense fallbacks.", highlights: ["<0.8s LCP", "Zero CLS", "next/image"] },
      { phase: "04", title: "Edge Deployment & Monitoring", description: "Launching with automated CI builds, sitemap indexing, and real-user telemetry.", highlights: ["Edge CDN", "Turbopack", "Telemetry"] },
    ],
    managementBody: "Preview deployments on every pull request let stakeholders test live URLs before merging.",
    deliveryBody: "Production Next.js repository with configured SEO routes, edge caching headers, and CI/CD pipelines.",
    benefits: [
      "Sub-second page loads that boost both SEO and conversions",
      "Unified frontend + API/Server Actions in one clean codebase",
      "Automatic image and font optimization out of the box",
      "Handles massive traffic spikes via static/edge caching",
    ],
    expectedResults: [
      "High-speed Next.js web platform",
      "95+ Core Web Vitals & Lighthouse SEO scores",
      "Automated sitemap, robots.txt, and OpenGraph metadata",
      "Zero-downtime deployment pipeline",
    ],
    marqueeRow1: WEB_MARQUEE_1,
    marqueeRow2: WEB_MARQUEE_2,
  },
  {
    slug: "vue-js",
    name: "Vue.js",
    category: "Frontend Development",
    tagline: "Progressive, Lightweight Reactive Framework for Fast Web Interfaces",
    heroSummary:
      "Vue.js combines approachable syntax with high-performance reactive state via Vue 3 Composition API and Nuxt—ideal for fast SaaS dashboards, interactive tools, and nimble web apps.",
    devicon: "devicon-vuejs-plain colored",
    themeSlug: "seo-services",
    showcaseImage: "/images/web-development.png",
    showcaseAlt: "Vue.js 3 Composition API and Nuxt Web Engineering",
    showcaseCaption: "Vue 3 Composition API, Pinia state management, and Nuxt SSR performance.",
    understandingBody:
      "Vue.js offers an exceptionally clean developer experience and tiny runtime footprint, making it easy to build reactive single-page apps or server-rendered Nuxt platforms rapidly.",
    whyWeUseBody:
      "We use Vue 3 with `<script setup>`, TypeScript, Pinia state stores, and Vite/Nuxt to deliver snappy, maintainable interfaces with minimal bundle overhead.",
    whyWeUsePoints: [
      "Fine-grained Vue 3 reactivity for fast DOM updates",
      "Clean single-file components (SFCs) with scoped styling",
      "Pinia typed state management & Nuxt 3 SSR support",
      "Ultra-fast Vite build tooling and hot reload",
    ],
    stages: [
      { phase: "01", title: "Architecture & Pinia Modeling", description: "Structuring Nuxt/Vue modules, composables, and typed stores.", highlights: ["Vue 3", "Pinia", "TypeScript"] },
      { phase: "02", title: "Reusable SFC Library", description: "Crafting accessible, responsive single-file components.", highlights: ["SFCs", "Tailwind", "A11y"] },
      { phase: "03", title: "API & SSR Integration", description: "Connecting REST/GraphQL endpoints with clean loading & error states.", highlights: ["Nuxt SSR", "Composables", "SEO"] },
      { phase: "04", title: "Vite Optimization & QA", description: "Tree-shaking bundles and verifying cross-browser responsiveness.", highlights: ["Vite", "Vitest", "E2E QA"] },
    ],
    managementBody: "Clear weekly milestones with live staging previews and modular composable architecture.",
    deliveryBody: "Clean Vue/Nuxt repository with Vitest unit coverage and production CI/CD scripts.",
    benefits: [
      "Rapid development velocity with low complexity",
      "Lightweight runtime for fast mobile performance",
      "Easy onboarding for future frontend hires",
      "Clean separation of logic via Vue composables",
    ],
    expectedResults: [
      "Fast, responsive Vue.js / Nuxt web application",
      "Typed Pinia stores & reusable composables",
      "Optimized Vite production bundles",
      "Automated tests & deployment guide",
    ],
    marqueeRow1: WEB_MARQUEE_1,
  },
  {
    slug: "typescript",
    name: "TypeScript",
    category: "Frontend Development",
    tagline: "End-to-End Static Type Safety Across Frontend, API & Database Layers",
    heroSummary:
      "TypeScript eliminates entire classes of runtime crashes before code ever ships. We enforce strict TypeScript across React, Next.js, Node.js, and shared SDKs for enterprise reliability.",
    devicon: "devicon-typescript-plain colored",
    themeSlug: "web-development",
    showcaseImage: "/images/services/custom-software-saas.jpg",
    showcaseAlt: "TypeScript Strict Type Safety and Full-Stack Contracts",
    showcaseCaption: "Zero-any strict TypeScript contracts shared across UI, APIs, and databases.",
    understandingBody:
      "Dynamic JavaScript errors—like undefined properties or mismatched API payloads—cause silent production failures. TypeScript catches contract mismatches at compile time inside the IDE.",
    whyWeUseBody:
      "We enforce `strict: true` TypeScript paired with runtime Zod schema validation at API boundaries so your frontend and backend stay permanently synchronized.",
    whyWeUsePoints: [
      "Catches null/undefined and payload bugs before deployment",
      "Self-documenting interfaces and autocomplete across the codebase",
      "Safe large-scale refactoring without breaking distant modules",
      "Shared request/response types between backend and frontend",
    ],
    stages: [
      { phase: "01", title: "Domain Type Modeling", description: "Defining canonical TypeScript interfaces and Zod validation schemas.", highlights: ["Strict Mode", "Zod", "Schemas"] },
      { phase: "02", title: "Shared Contract Generation", description: "Synchronizing database, API, and UI types cleanly.", highlights: ["End-to-End", "OpenAPI", "Type-Safe"] },
      { phase: "03", title: "Strict Lint & CI Enforcement", description: "Blocking type errors and unsafe casts automatically in CI.", highlights: ["tsc --noEmit", "ESLint", "CI Gate"] },
      { phase: "04", title: "Long-Term Maintainability", description: "Delivering documented, predictable code any senior engineer can extend.", highlights: ["Refactor Safe", "Docs", "Zero Tech Debt"] },
    ],
    managementBody: "Automated `tsc` type checks run on every commit so zero type regressions enter `main`.",
    deliveryBody: "100% strictly typed codebase with shared schema definitions and zero suppressed errors.",
    benefits: [
      "Dramatically fewer production runtime crashes",
      "Faster onboarding for new developers via self-documenting types",
      "Confident, low-risk feature refactoring as products evolve",
      "Higher overall software reliability and auditability",
    ],
    expectedResults: [
      "Zero-error strict TypeScript codebase",
      "Shared API/UI validation schemas",
      "Automated CI type-checking pipeline",
      "Clean, maintainable architecture",
    ],
    marqueeRow1: WEB_MARQUEE_1,
  },
  {
    slug: "sass",
    name: "Sass",
    category: "Frontend Development",
    tagline: "Structured SCSS Architecture, Mixins & Maintainable Style Systems",
    heroSummary:
      "Sass (SCSS) brings variables, mixins, modular partials, and clean nesting to complex enterprise stylesheets—ideal for custom design systems and legacy modernization.",
    devicon: "devicon-sass-original colored",
    themeSlug: "ui-ux-design-qa",
    showcaseImage: "/images/services/ui-ux-design-qa.jpg",
    showcaseAlt: "Sass SCSS Design System and Modular Stylesheet Architecture",
    showcaseCaption: "Modular @use/@forward SCSS architecture compiled into lean production CSS.",
    understandingBody:
      "For large multi-brand platforms or established codebases, plain CSS can become repetitive. Sass organizes styles into clean, reusable partials, functions, and mixins that compile down to fast CSS.",
    whyWeUseBody:
      "We structure Sass using modern `@use` / `@forward` modules (avoiding deprecated `@import`), clear ITCSS/7-1 folder architecture, and automated Dart Sass compilation.",
    whyWeUsePoints: [
      "Modern Dart Sass `@use` / `@forward` module scoping",
      "Reusable responsive breakpoint mixins and theme functions",
      "Zero runtime JavaScript styling overhead",
      "Clean compatibility with React, Angular, Vue, and Next.js",
    ],
    stages: [
      { phase: "01", title: "Token & Partial Architecture", description: "Structuring variables, mixins, base typography, and component partials.", highlights: ["@use / @forward", "Mixins", "Tokens"] },
      { phase: "02", title: "Responsive Component Styling", description: "Authoring modular SCSS with shallow specificity and clean BEM/module naming.", highlights: ["CSS Modules", "Mixins", "Mobile-First"] },
      { phase: "03", title: "Build & Minification", description: "Compiling, autoprefixing, and purging unused rules via Vite/Webpack.", highlights: ["Dart Sass", "Autoprefixer", "Minified"] },
      { phase: "04", title: "Cross-Device Visual QA", description: "Verifying pixel accuracy and zero layout overflow across all viewports.", highlights: ["Visual QA", "320px-4K", "Zero Bloat"] },
    ],
    managementBody: "Stylelint rules keep SCSS nesting shallow and specificity predictable across teams.",
    deliveryBody: "Clean, modular SCSS architecture compiled into tiny production CSS bundles.",
    benefits: [
      "Eliminates duplicate CSS rules across multi-page apps",
      "Easy multi-brand theming from centralized variable files",
      "Zero runtime performance penalty",
      "Seamless integration into existing enterprise stacks",
    ],
    expectedResults: [
      "Modular, documented SCSS stylesheet architecture",
      "Reusable responsive mixins & theme tokens",
      "Lean minified production CSS",
      "Cross-browser verified UI consistency",
    ],
    marqueeRow1: WEB_MARQUEE_1,
  },
  {
    slug: "bootstrap",
    name: "Bootstrap",
    category: "Frontend Development",
    tagline: "Battle-Tested 12-Column Responsive Grid & Accessible UI Component Framework",
    heroSummary:
      "Bootstrap 5 provides a mobile-first 12-column grid, modular utility API, and accessible UI components—ideal for rapid enterprise admin portals, internal dashboards, and standardized web platforms.",
    devicon: "devicon-bootstrap-plain colored",
    themeSlug: "mobile-app-development",
    showcaseImage: "/images/services/ui-ux-design-qa.jpg",
    showcaseAlt: "Bootstrap 5 Responsive Grid and Modular UI Component System",
    showcaseCaption: "Mobile-first 12-column grid, customized theme variables, and zero-jQuery Bootstrap 5.",
    understandingBody:
      "Bootstrap is the world's most widely adopted responsive CSS framework. Modern Bootstrap 5 removes jQuery dependencies, introduces CSS custom properties, and gives engineering teams a predictable grid and component foundation.",
    whyWeUseBody:
      "We customize Bootstrap 5 via modular SCSS theme overrides—importing only the exact grid, utilities, and interactive components needed so your site looks bespoke while keeping CSS payloads lean.",
    whyWeUsePoints: [
      "Zero-jQuery Bootstrap 5 native JavaScript & accessible ARIA components",
      "Custom SCSS variable theming so interfaces never look generic",
      "Tree-shaken component imports keeping production CSS compact",
      "Rock-solid 12-column responsive grid from 320px mobile to 4K",
    ],
    stages: [
      { phase: "01", title: "Theme & Variable Overrides", description: "Mapping brand colors, typography, and spacing into custom Bootstrap SCSS maps.", highlights: ["Theme Maps", "CSS Vars", "Brand UI"] },
      { phase: "02", title: "Responsive Grid & Components", description: "Building mobile-first layouts with modals, tabs, offcanvas drawers, and forms.", highlights: ["12-Col Grid", "Offcanvas", "Forms"] },
      { phase: "03", title: "Tree-Shaking & Optimization", description: "Importing only required Bootstrap modules and purging unused styles.", highlights: ["Modular CSS", "Zero jQuery", "Fast Load"] },
      { phase: "04", title: "Cross-Device Accessibility QA", description: "Verifying keyboard navigation, focus rings, and zero overflow across viewports.", highlights: ["WCAG 2.1", "Mobile QA", "Cross-Browser"] },
    ],
    managementBody: "Standardized Bootstrap grid conventions accelerate onboarding and keep multi-developer UI consistent.",
    deliveryBody: "Customized Bootstrap 5 theme setup, lean compiled CSS, and documented UI patterns.",
    benefits: [
      "Rapid UI delivery for admin dashboards and enterprise portals",
      "Consistent cross-browser layout behavior across devices",
      "Built-in accessible interactive components (modals, accordions, tooltips)",
      "Easy long-term maintenance by any frontend team",
    ],
    expectedResults: [
      "Custom-themed Bootstrap 5 web interface",
      "Lean, tree-shaken production stylesheet",
      "Responsive 320px-to-4K layout verification",
      "Reusable component & utility documentation",
    ],
    marqueeRow1: [
      { name: "Bootstrap", icon: "devicon-bootstrap-plain colored" },
      { name: "HTML5", icon: "devicon-html5-plain colored" },
      { name: "CSS3", icon: "devicon-css3-plain colored" },
      { name: "TypeScript", icon: "devicon-typescript-plain colored" },
      { name: "React", icon: "devicon-react-original colored" },
      { name: "Next.js", icon: "devicon-nextjs-plain" },
    ],
  },
  {
    slug: "tailwind-css",
    name: "Tailwind CSS",
    category: "Frontend Development",
    tagline: "Utility-First Design System Speed With Tiny Production CSS Bundles",
    heroSummary:
      "Tailwind CSS accelerates UI development by pairing design-system constraints directly with utility classes—producing ultra-small, consistent, mobile-first interfaces.",
    devicon: "devicon-tailwindcss-original colored",
    themeSlug: "ai-automation",
    showcaseImage: "/images/services/ui-ux-design-qa.jpg",
    showcaseAlt: "Tailwind CSS Utility-First Design System and Responsive UI",
    showcaseCaption: "Tokenized utility classes, responsive breakpoints, and tiny purged CSS output.",
    understandingBody:
      "Traditional stylesheets grow endlessly over time as developers add new classes afraid of breaking old pages. Tailwind CSS compiles only the exact utilities used, keeping CSS tiny forever.",
    whyWeUseBody:
      "We pair Tailwind CSS with accessible Radix/shadcn UI primitives and custom `@theme` tokens so every spacing, color, and typography decision matches your Figma system automatically.",
    whyWeUsePoints: [
      "Tiny production CSS bundles (often under 15KB gzipped)",
      "Consistent spacing, radius, and typography scales",
      "Built-in mobile-first responsive prefixes (`sm:`, `md:`, `lg:`)",
      "Zero dead CSS accumulation as features grow",
    ],
    stages: [
      { phase: "01", title: "Theme Token Alignment", description: "Mapping Figma colors, fonts, and shadows into Tailwind config/CSS tokens.", highlights: ["@theme", "Design Tokens", "Brand Colors"] },
      { phase: "02", title: "Accessible UI Primitives", description: "Building buttons, dialogs, cards, and forms with consistent utility variants.", highlights: ["Components", "Variants", "A11y Focus"] },
      { phase: "03", title: "Responsive Breakpoint Tuning", description: "Crafting fluid mobile, tablet, and desktop layouts with zero overflow.", highlights: ["Mobile-First", "Grid / Flex", "320px+"] },
      { phase: "04", title: "Purge & Vitals Verification", description: "Verifying minimal CSS payload and crisp rendering in production builds.", highlights: ["Tree-Shaken", "Fast Paint", "Zero Unused CSS"] },
    ],
    managementBody: "Shared component primitives prevent utility-class clutter and keep JSX clean.",
    deliveryBody: "Production Tailwind CSS setup with reusable UI components and consistent design tokens.",
    benefits: [
      "Up to 2x faster UI implementation from Figma",
      "Consistent visual hierarchy across every page",
      "Ultra-small CSS payloads improving mobile load speed",
      "Zero stylesheet bloat over years of product updates",
    ],
    expectedResults: [
      "Tokenized Tailwind CSS design system",
      "Reusable accessible UI component library",
      "Minimal production stylesheet bundle",
      "Verified mobile-to-desktop responsiveness",
    ],
    marqueeRow1: WEB_MARQUEE_1,
  },
  {
    slug: "graphql-apis",
    name: "GraphQL & REST APIs",
    category: "Backend Development",
    tagline: "Typed, High-Throughput API Gateways Built for Web, Mobile & Partner Integrations",
    heroSummary:
      "Deliver exact data payloads with zero over-fetching. We design and engineer resilient GraphQL and REST APIs secured with OAuth2/JWT, rate limiting, and Redis caching.",
    devicon: "devicon-graphql-plain colored",
    themeSlug: "custom-software-saas",
    showcaseImage: "/images/services/backend-api-architecture.jpg",
    showcaseAlt: "GraphQL and REST API Gateway Architecture",
    showcaseCaption: "Strongly typed schemas, DataLoader batching, and sub-50ms edge/Redis responses.",
    understandingBody:
      "Modern mobile and web apps consume data from multiple microservices and databases. Well-designed APIs protect backend systems while giving clients fast, predictable data.",
    whyWeUseBody:
      "We choose GraphQL when clients need flexible nested queries with zero over-fetching, and clean OpenAPI REST when webhooks, caching, or third-party simplicity fit best.",
    whyWeUsePoints: [
      "Zero N+1 query bottlenecks via DataLoader batching",
      "Strict schema validation, JWT/OAuth2 auth, and rate limiting",
      "Automated OpenAPI / GraphQL Playground documentation",
      "Redis response caching and structured error handling",
    ],
    stages: [
      { phase: "01", title: "Schema & Contract Design", description: "Modeling types, pagination, auth scopes, and error codes.", highlights: ["Schema First", "OpenAPI", "RBAC"] },
      { phase: "02", title: "Resolver & Service Engineering", description: "Implementing fast database queries, batching, and validation.", highlights: ["DataLoader", "Validation", "Caching"] },
      { phase: "03", title: "Security & Rate-Limit Hardening", description: "Adding query depth limits, JWT verification, and input sanitization.", highlights: ["OAuth2 / JWT", "Rate Limit", "OWASP"] },
      { phase: "04", title: "Load Testing & Telemetry", description: "Benchmarking P95 latency and wiring real-time APM traces.", highlights: ["<50ms P95", "APM Traces", "Docs"] },
    ],
    managementBody: "API-first contract reviews allow mobile and frontend teams to build in parallel without blocking.",
    deliveryBody: "Delivered with interactive API docs, integration tests, and production monitoring.",
    benefits: [
      "Reduces mobile bandwidth usage by eliminating over-fetching",
      "Clean, versioned contracts for partners and mobile apps",
      "High resilience against traffic spikes and abuse",
      "Faster frontend/mobile integration cycles",
    ],
    expectedResults: [
      "Production GraphQL / REST API gateway",
      "Interactive API documentation & test collection",
      "Automated integration & security tests",
      "Latency & error-rate monitoring dashboard",
    ],
    marqueeRow1: CLOUD_BACKEND_MARQUEE,
  },
  {
    slug: "flutter",
    name: "Flutter",
    category: "App Development",
    tagline: "Single-Codebase Dart Framework Rendering 60–120fps Native-Compiled Apps",
    heroSummary:
      "Flutter compiles directly to native ARM machine code for iOS and Android, enabling custom brand motion, pixel-consistent UI, and rapid dual-platform feature delivery.",
    devicon: "devicon-flutter-plain colored",
    themeSlug: "ai-automation",
    showcaseImage: "/images/services/mobile-figma-workflow.jpg",
    showcaseAlt: "Flutter Cross-Platform Mobile Engineering",
    showcaseCaption: "Impeller GPU rendering, Riverpod/BLoC state, and simultaneous iOS & Android builds.",
    understandingBody:
      "Flutter renders every pixel using its own high-performance graphics engine rather than relying on fragile webviews, giving teams total visual control and consistent behavior across OS versions.",
    whyWeUseBody:
      "We engineer Flutter apps with Dart null-safety, Riverpod/BLoC architecture, and typed platform channels so apps feel fluid, modular, and easy to maintain.",
    whyWeUsePoints: [
      "Native ARM compilation with 60–120fps Impeller rendering",
      "90%+ shared code between iOS and Android",
      "Strong Dart sound null-safety preventing runtime crashes",
      "Seamless native Swift/Kotlin bridges for device hardware",
    ],
    stages: [
      { phase: "01", title: "BLoC / Riverpod Architecture", description: "Structuring clean state management, offline storage, and API clients.", highlights: ["Riverpod", "Null Safety", "Clean Arch"] },
      { phase: "02", title: "Custom Widget & Motion UI", description: "Translating Figma prototypes into reusable Dart widgets and animations.", highlights: ["Custom UI", "60fps Motion", "Adaptive"] },
      { phase: "03", title: "Native Hardware & API Sync", description: "Integrating push notifications, biometrics, payments, and offline caching.", highlights: ["Biometrics", "FCM", "Offline DB"] },
      { phase: "04", title: "Codemagic / Fastlane Release", description: "Shipping signed iOS and Android builds cleanly to both app stores.", highlights: ["App Store", "Play Store", "CI/CD"] },
    ],
    managementBody: "Weekly dual-platform builds let your team test iOS and Android parity continuously.",
    deliveryBody: "Clean Dart repository, automated widget/integration tests, and dual-store release pipelines.",
    benefits: [
      "Near-native speed from a single engineering team",
      "Identical, pixel-accurate brand design on iOS and Android",
      "Faster feature shipping and lower maintenance overhead",
      "Strong widget testing and hot-reload velocity",
    ],
    expectedResults: [
      "Live iOS & Android Flutter applications",
      "Clean, modular Dart codebase",
      "Automated dual-store CI/CD pipeline",
      "Crashlytics & performance telemetry",
    ],
    marqueeRow1: MOBILE_MARQUEE_1,
  },
  {
    slug: "react-native",
    name: "React Native",
    category: "App Development",
    tagline: "TypeScript Mobile Apps Backed by Native iOS & Android Views",
    heroSummary:
      "React Native lets your product share TypeScript domain logic and React engineering talent across web and mobile while rendering authentic native iOS and Android UI components.",
    devicon: "devicon-react-original colored",
    themeSlug: "web-development",
    showcaseImage: "/images/services/mobile-figma-workflow.jpg",
    showcaseAlt: "React Native TypeScript Mobile App Development",
    showcaseCaption: "New Architecture JSI performance, Expo/bare workflows, and shared TypeScript.",
    understandingBody:
      "For teams already invested in React and TypeScript, React Native unlocks native iOS and Android apps without splitting into completely separate language silos.",
    whyWeUseBody:
      "We build on React Native's modern Architecture (Fabric/JSI) with strict TypeScript, Reanimated 60fps gestures, and Expo EAS or bare Fastlane pipelines.",
    whyWeUsePoints: [
      "Authentic native iOS and Android UI primitives",
      "Shared TypeScript business logic with your React/Next.js web app",
      "60fps UI-thread animations via React Native Reanimated",
      "Over-the-air (OTA) JS bugfix updates where permitted",
    ],
    stages: [
      { phase: "01", title: "Expo / Native Setup", description: "Configuring TypeScript, navigation, and native module requirements.", highlights: ["TypeScript", "Navigation", "EAS / Fastlane"] },
      { phase: "02", title: "Native UI & Gesture Polish", description: "Building smooth screens with Reanimated and platform-adaptive controls.", highlights: ["Reanimated", "Gestures", "Dark/Light"] },
      { phase: "03", title: "Offline Sync & Native APIs", description: "Integrating secure storage, biometrics, deep links, and push alerts.", highlights: ["Deep Links", "Biometrics", "Offline"] },
      { phase: "04", title: "Store QA & Production Rollout", description: "Running Detox/Maestro E2E tests and shipping to App Store & Google Play.", highlights: ["Maestro QA", "App Store", "Play Store"] },
    ],
    managementBody: "Share types and sprint velocity seamlessly between your web and mobile teams.",
    deliveryBody: "Clean React Native TypeScript repo, automated store builds, and crash monitoring.",
    benefits: [
      "Unified TypeScript stack across web and mobile",
      "Fast iteration and rapid bugfix capability",
      "Authentic native feel on both iPhone and Android",
      "Large ecosystem of battle-tested native modules",
    ],
    expectedResults: [
      "Published iOS & Android React Native apps",
      "Shared TypeScript API & validation layer",
      "Automated store build pipeline",
      "Verified mobile performance & crash telemetry",
    ],
    marqueeRow1: MOBILE_MARQUEE_1,
  },
  {
    slug: "swift-ios",
    name: "Swift (iOS)",
    category: "App Development",
    tagline: "Apple's Modern Native Language for Maximum iOS Speed, Safety & Hardware Access",
    heroSummary:
      "Swift combines expressive, memory-safe code with native C-level execution speed—powering flagship iPhone, iPad, and Apple ecosystem applications without abstraction overhead.",
    devicon: "devicon-swift-plain colored",
    themeSlug: "mobile-app-development",
    showcaseImage: "/images/services/mobile-figma-workflow.jpg",
    showcaseAlt: "Native Swift iOS App Engineering",
    showcaseCaption: "Swift 6 concurrency, SwiftUI declarative interfaces, and Apple hardware APIs.",
    understandingBody:
      "When an app demands cutting-edge Apple features—ARKit, CoreML, HealthKit, CarPlay, Widgets, or ultra-low-latency audio/video—native Swift is the gold standard.",
    whyWeUseBody:
      "We write modern Swift with async/await structured concurrency, SwiftUI, and protocol-oriented architecture to guarantee memory safety and buttery-smooth 120Hz ProMotion performance.",
    whyWeUsePoints: [
      "Zero bridge overhead—direct access to every Apple framework",
      "Compile-time memory and optional safety preventing crashes",
      "SwiftUI previews & declarative state management",
      "Optimal battery efficiency and tiny app binary size",
    ],
    stages: [
      { phase: "01", title: "iOS SDK & Entitlement Design", description: "Planning CoreData/SwiftData persistence and Apple hardware capabilities.", highlights: ["SwiftData", "Entitlements", "HIG"] },
      { phase: "02", title: "SwiftUI Interface Craft", description: "Building adaptive iOS views, haptics, and fluid spring transitions.", highlights: ["SwiftUI", "Haptics", "ProMotion"] },
      { phase: "03", title: "Concurrency & Security", description: "Implementing actor-isolated networking, Keychain auth, and XCTest suites.", highlights: ["async/await", "Keychain", "XCTest"] },
      { phase: "04", title: "TestFlight & App Store Launch", description: "Verifying on physical iPhones and shipping smoothly through App Review.", highlights: ["TestFlight", "App Store", "Fastlane"] },
    ],
    managementBody: "Regular TestFlight builds allow immediate hands-on testing on stakeholder iPhones.",
    deliveryBody: "Full Xcode workspace, SPM dependencies, Fastlane scripts, and crash-free App Store release.",
    benefits: [
      "Day-one support for every new iOS release and Apple hardware feature",
      "Best-in-class responsiveness and battery efficiency",
      "Smallest download size and fastest launch time",
      "High crash-free session rates (>99.9%)",
    ],
    expectedResults: [
      "Native Swift iOS application live on App Store",
      "Clean Xcode & Swift Package Manager repository",
      "Automated XCTest & TestFlight pipeline",
      "Full Apple developer handover",
    ],
    marqueeRow1: MOBILE_MARQUEE_1,
  },
  {
    slug: "kotlin-android",
    name: "Kotlin (Android)",
    category: "App Development",
    tagline: "Google's Preferred Native Language for Safe, Modern Android Engineering",
    heroSummary:
      "Kotlin delivers concise, null-safe native Android code with Coroutines and Jetpack Compose—eliminating legacy Java verbosity while unlocking full Android OS capabilities.",
    devicon: "devicon-kotlin-plain colored",
    themeSlug: "seo-services",
    showcaseImage: "/images/services/mobile-figma-workflow.jpg",
    showcaseAlt: "Native Kotlin Android Engineering",
    showcaseCaption: "Kotlin Coroutines, Jetpack Compose Material 3, and Google Play stability.",
    understandingBody:
      "Kotlin is Google's first-class language for Android. Its built-in null safety and lightweight Coroutines prevent the memory leaks and NullPointerExceptions that plagued legacy Android apps.",
    whyWeUseBody:
      "We pair Kotlin with Jetpack Compose, Hilt, Retrofit, and Room so Android apps stay modular, responsive on budget devices, and effortless to extend.",
    whyWeUsePoints: [
      "Compile-time null safety cutting crash rates dramatically",
      "Coroutines & Flow for smooth background API & DB operations",
      "Full Jetpack Compose Material 3 adaptive UI support",
      "100% interoperability with Android SDK & enterprise hardware",
    ],
    stages: [
      { phase: "01", title: "Clean MVVM Architecture", description: "Setting up Hilt DI, Room offline DB, and modular Gradle layers.", highlights: ["MVVM", "Hilt DI", "Room"] },
      { phase: "02", title: "Jetpack Compose UI", description: "Implementing Material 3 components, dark mode, and foldable support.", highlights: ["Compose", "Material 3", "Adaptive"] },
      { phase: "03", title: "Coroutines & Device QA", description: "Testing background sync, notifications, and hardware across Android devices.", highlights: ["Coroutines", "Device Lab", "Espresso"] },
      { phase: "04", title: "Google Play Rollout", description: "Shipping signed AABs via staged rollouts with Play Vitals monitoring.", highlights: ["Signed AAB", "Play Vitals", "CI/CD"] },
    ],
    managementBody: "Firebase App Distribution & Play Internal Testing keep QA fast and transparent.",
    deliveryBody: "Full Kotlin codebase, Gradle build automation, and Google Play Console release management.",
    benefits: [
      "99.9%+ crash-free sessions across diverse Android phones",
      "Fast, responsive UI even on constrained hardware",
      "Clean, concise codebase that lowers maintenance cost",
      "Full access to Android Enterprise, NFC, and hardware APIs",
    ],
    expectedResults: [
      "Published native Kotlin Android application",
      "Modular Gradle & Jetpack Compose repository",
      "Automated unit & UI test suite",
      "Google Play Vitals & crash monitoring",
    ],
    marqueeRow1: MOBILE_MARQUEE_1,
  },
  {
    slug: "aws-cloud",
    name: "AWS Cloud Infrastructure",
    category: "Cloud & DevOps",
    tagline: "Resilient, Auto-Scaling Cloud Architecture on Amazon Web Services",
    heroSummary:
      "We design, provision, and manage secure AWS cloud environments—using ECS/EKS, RDS, S3, CloudFront, and Terraform Infrastructure-as-Code for 99.99% availability and optimized cloud spend.",
    devicon: "devicon-amazonwebservices-plain-wordmark colored",
    themeSlug: "cloud-hosting-maintenance",
    showcaseImage: "/images/services/cloud-hosting-maintenance.jpg",
    showcaseAlt: "AWS Cloud Infrastructure and Multi-AZ High Availability",
    showcaseCaption: "Multi-AZ VPCs, ECS/EKS auto-scaling, RDS backups, and FinOps cost control.",
    understandingBody:
      "Ad-hoc cloud servers configured manually are fragile, insecure, and expensive. Production workloads need reproducible Infrastructure-as-Code, isolated VPC networking, and automated failover.",
    whyWeUseBody:
      "We codify AWS environments with Terraform, least-privilege IAM roles, multi-AZ RDS databases, and CloudWatch alarms so infrastructure is auditable, scalable, and cost-efficient.",
    whyWeUsePoints: [
      "Multi-AZ high availability with automated health failover",
      "Least-privilege IAM, private subnets, and KMS encryption",
      "Auto-scaling containers (ECS Fargate / EKS) & serverless Lambda",
      "FinOps right-sizing to eliminate wasted cloud spend",
    ],
    stages: [
      { phase: "01", title: "Well-Architected Audit", description: "Reviewing security, availability zones, latency, and current cloud spend.", highlights: ["VPC Design", "IAM Audit", "FinOps"] },
      { phase: "02", title: "Terraform IaC Provisioning", description: "Codifying VPCs, load balancers, RDS, S3, and ECS/EKS clusters.", highlights: ["Terraform", "Multi-AZ", "KMS"] },
      { phase: "03", title: "CI/CD & Zero-Downtime Cutover", description: "Automating blue/green container deployments with health checks.", highlights: ["Blue/Green", "ECS / EKS", "CloudFront"] },
      { phase: "04", title: "24/7 Telemetry & Cost Tuning", description: "Monitoring latency, error budgets, and reserved-instance savings.", highlights: ["CloudWatch", "Alerts", "Cost Cap"] },
    ],
    managementBody: "Infrastructure changes go through peer-reviewed Terraform plans before touching production.",
    deliveryBody: "Full Terraform repository inside your AWS account with architecture diagrams and runbooks.",
    benefits: [
      "99.99% uptime through multi-AZ redundancy",
      "20–40% lower monthly AWS bills via right-sizing and caching",
      "SOC2/HIPAA-aligned encryption and network isolation",
      "Reproducible staging and disaster-recovery environments",
    ],
    expectedResults: [
      "Production multi-AZ AWS architecture",
      "Complete Terraform Infrastructure-as-Code repo",
      "Automated backups & disaster-recovery playbook",
      "24/7 CloudWatch alerting & FinOps report",
    ],
    marqueeRow1: CLOUD_BACKEND_MARQUEE,
  },
  {
    slug: "docker-kubernetes",
    name: "Docker & Kubernetes",
    category: "Cloud & DevOps",
    tagline: "Consistent Containerized Workloads & Automated Orchestration at Scale",
    heroSummary:
      "Eliminate 'works on my machine' deployment failures. We containerize applications with lean multi-stage Docker images and orchestrate resilient rolling updates with Kubernetes.",
    devicon: "devicon-docker-plain colored",
    themeSlug: "cloud-hosting-maintenance",
    showcaseImage: "/images/services/cloud-hosting-maintenance.jpg",
    showcaseAlt: "Docker Containers and Kubernetes Orchestration",
    showcaseCaption: "Hardened multi-stage containers, zero-downtime rolling pods, and autoscaling.",
    understandingBody:
      "Modern software combines APIs, workers, caches, and AI services. Docker packages each service with its exact runtime dependencies, while Kubernetes automates scaling, healing, and zero-downtime rollouts.",
    whyWeUseBody:
      "We author hardened, minimal Alpine/Distroless Dockerfiles and declarative Helm/Kubernetes manifests with readiness probes, resource limits, and automated horizontal pod autoscaling.",
    whyWeUsePoints: [
      "Reproducible environments from local dev laptop to production",
      "Multi-stage builds cutting image size and attack surface",
      "Self-healing pods and zero-downtime rolling deployments",
      "Horizontal Pod Autoscaling (HPA) for traffic bursts",
    ],
    stages: [
      { phase: "01", title: "Containerization & Optimization", description: "Creating lean, non-root multi-stage Dockerfiles with vulnerability scans.", highlights: ["Multi-Stage", "Non-Root", "Trivy Scan"] },
      { phase: "02", title: "Orchestration & Helm Charts", description: "Defining deployments, ingress, secrets, and autoscaling policies.", highlights: ["Kubernetes", "Helm", "HPA"] },
      { phase: "03", title: "Observability & Health Probes", description: "Wiring liveness/readiness probes, Prometheus metrics, and centralized logs.", highlights: ["Prometheus", "Logs", "Probes"] },
      { phase: "04", title: "GitOps Deployment Pipeline", description: "Automating image builds, registry pushes, and rolling cluster updates.", highlights: ["GitOps", "Rolling", "Rollback"] },
    ],
    managementBody: "Declarative manifests and GitOps workflows provide instant audit trails and one-click rollbacks.",
    deliveryBody: "Clean Dockerfiles, Compose setups, Helm charts, and CI/CD container pipelines.",
    benefits: [
      "100% parity between developer machines, staging, and production",
      "Zero-downtime deployments during peak business hours",
      "Automatic recovery from container crashes or node failures",
      "Portable across AWS, GCP, Azure, or on-premise servers",
    ],
    expectedResults: [
      "Hardened Docker images & Compose dev environment",
      "Production Kubernetes / Helm manifests",
      "Automated container security scanning in CI",
      "Zero-downtime rollout & rollback pipeline",
    ],
    marqueeRow1: CLOUD_BACKEND_MARQUEE,
  },
  {
    slug: "cloudflare-edge",
    name: "Cloudflare Edge & CDN",
    category: "Cloud & DevOps",
    tagline: "Global Edge Caching, DDoS Mitigation & Sub-50ms Edge Compute",
    heroSummary:
      "Accelerate your web platform globally and block malicious traffic before it ever hits your origin servers using Cloudflare CDN, WAF, Workers, and Zero-Trust edge security.",
    devicon: "devicon-cloudflare-plain colored",
    themeSlug: "ai-automation",
    showcaseImage: "/images/services/cloud-hosting-maintenance.jpg",
    showcaseAlt: "Cloudflare Global Edge Network and WAF Protection",
    showcaseCaption: "300+ global edge PoPs, intelligent caching, WAF rules, and sub-50ms edge routing.",
    understandingBody:
      "Origin servers in a single region create slow latency for global users and are vulnerable to traffic spikes or DDoS attacks. Cloudflare places caching, security, and edge compute milliseconds away from every user.",
    whyWeUseBody:
      "We configure intelligent Cache-Control rules, Cloudflare WAF bot protection, DNSSEC, and lightweight Edge Workers to slash origin load and boost global Core Web Vitals.",
    whyWeUsePoints: [
      "Dramatically lower Time to First Byte (TTFB) worldwide",
      "Automated DDoS mitigation and OWASP WAF rules",
      "Edge redirects, A/B routing, and header security hardening",
      "Reduces origin server compute and bandwidth costs",
    ],
    stages: [
      { phase: "01", title: "DNS & Traffic Profiling", description: "Auditing DNS records, SSL modes, and cacheable asset patterns.", highlights: ["DNSSEC", "SSL Strict", "Audit"] },
      { phase: "02", title: "Caching & Compression Rules", description: "Configuring Brotli, edge cache rules, and Next.js ISR header harmony.", highlights: ["Brotli", "Edge Cache", "Low TTFB"] },
      { phase: "03", title: "WAF & Bot Security Hardening", description: "Deploying rate limits, WAF rulesets, and strict security headers.", highlights: ["WAF", "Rate Limit", "DDoS"] },
      { phase: "04", title: "Edge Workers & Analytics", description: "Implementing lightweight edge middleware and verifying global speed gains.", highlights: ["Workers", "Analytics", "Global QA"] },
    ],
    managementBody: "Zero-downtime DNS cutover checklists ensure seamless migration with zero email or web interruption.",
    deliveryBody: "Configured Cloudflare zone rules, WAF policies, security headers, and performance benchmarks.",
    benefits: [
      "Up to 60% faster global page loads",
      "Enterprise-grade DDoS and bot protection out of the box",
      "Lower origin hosting and bandwidth bills",
      "Instant global SSL/TLS & HTTP/3 acceleration",
    ],
    expectedResults: [
      "Hardened Cloudflare CDN & WAF configuration",
      "Measured global TTFB & LCP improvement",
      "Automated DDoS & bot rate-limiting rules",
      "Strict security headers (CSP, HSTS)",
    ],
    marqueeRow1: CLOUD_BACKEND_MARQUEE,
  },
  {
    slug: "github-actions-cicd",
    name: "GitHub Actions CI/CD",
    category: "Cloud & DevOps",
    tagline: "Automated Build, Test, Security Scan & Zero-Downtime Deployment Pipelines",
    heroSummary:
      "Ship features multiple times a day without fear. We build fast, reliable GitHub Actions CI/CD workflows that lint, typecheck, test, scan, and deploy every commit automatically.",
    devicon: "devicon-github-original",
    themeSlug: "custom-software-saas",
    showcaseImage: "/images/services/cloud-hosting-maintenance.jpg",
    showcaseAlt: "GitHub Actions Automated CI/CD Pipeline",
    showcaseCaption: "Automated pull-request checks, Playwright E2E gates, and staged cloud deploys.",
    understandingBody:
      "Manual FTP uploads or ad-hoc server SSH deployments cause human error, outages, and lost weekends. Automated CI/CD guarantees every release passes identical quality checks before going live.",
    whyWeUseBody:
      "We author modular GitHub Actions workflows with dependency caching, parallel test matrices, secret-scanning, and environment protection rules for staging and production.",
    whyWeUsePoints: [
      "Automated TypeScript, ESLint, unit, and Playwright E2E gates",
      "Preview environments for every pull request",
      "OIDC keyless cloud authentication (no static long-lived keys)",
      "Instant one-click rollback and Slack/email deploy alerts",
    ],
    stages: [
      { phase: "01", title: "Branching & Release Strategy", description: "Defining PR rules, staging/production environments, and approval gates.", highlights: ["Branch Rules", "Environments", "Secrets"] },
      { phase: "02", title: "CI Quality Gate Workflow", description: "Configuring cached builds, typechecks, unit tests, and vulnerability scans.", highlights: ["Typecheck", "Unit QA", "Cache"] },
      { phase: "03", title: "Automated E2E & Preview", description: "Running Playwright responsiveness and smoke tests on live preview builds.", highlights: ["Playwright", "Previews", "Smoke QA"] },
      { phase: "04", title: "CD Production Rollout", description: "Wiring OIDC-authenticated cloud deploys with health verification.", highlights: ["OIDC Auth", "Zero Downtime", "Alerts"] },
    ],
    managementBody: "Clear status checks on every GitHub pull request give your team instant visibility.",
    deliveryBody: "Clean `.github/workflows/*.yml` definitions, secret configuration guide, and rollback runbook.",
    benefits: [
      "Eliminates manual deployment mistakes and downtime",
      "Catches bugs and security issues in minutes, not weeks",
      "Accelerates developer velocity with fast cached pipelines",
      "Full audit trail of who deployed what and when",
    ],
    expectedResults: [
      "Automated CI/CD workflows inside your GitHub repo",
      "Pull-request quality & E2E verification gates",
      "Keyless OIDC cloud deployment security",
      "Deployment & rollback runbook",
    ],
    marqueeRow1: CLOUD_BACKEND_MARQUEE,
  },
  {
    slug: "openai-llm-agents",
    name: "OpenAI & LLM Agents",
    category: "AI & Data Engineering",
    tagline: "Production AI Agents, Tool-Calling Workflows & Enterprise Guardrails",
    heroSummary:
      "Move beyond toy chatbots. We engineer reliable, auditable AI agents powered by OpenAI, Gemini, and Anthropic models that execute real CRM, support, and operational workflows safely.",
    devicon: "devicon-python-plain colored",
    themeSlug: "ai-automation",
    showcaseImage: "/images/services/ai-automation-agents.jpg",
    showcaseAlt: "Enterprise AI Agents and Multi-Step LLM Automation",
    showcaseCaption: "Tool-calling AI agents, human-in-the-loop approvals, and strict hallucination guardrails.",
    understandingBody:
      "Generic prompts hallucinate and cannot safely update business systems. Production AI agents combine structured function calling, retrieval grounding, evaluation suites, and human approval checkpoints.",
    whyWeUseBody:
      "We build Python/TypeScript agent orchestrators with strict JSON schema outputs, semantic caching, PII redaction, and automated accuracy evals before production rollout.",
    whyWeUsePoints: [
      "Deterministic structured outputs via tool-calling & schemas",
      "Human-in-the-loop approval for high-stakes actions",
      "Prompt-injection defense, PII masking, and cost caps",
      "Continuous accuracy benchmarking on real domain datasets",
    ],
    stages: [
      { phase: "01", title: "Use-Case & ROI Scoping", description: "Selecting high-leverage workflows and defining measurable accuracy benchmarks.", highlights: ["ROI Scope", "Eval Dataset", "Safety"] },
      { phase: "02", title: "Agent & Tool Architecture", description: "Wiring LLM tool calls to your internal APIs, CRMs, and knowledge bases.", highlights: ["Tool Calling", "JSON Schema", "APIs"] },
      { phase: "03", title: "Guardrails & Eval Suite", description: "Testing hallucination rates, latency, fallback routing, and cost per task.", highlights: ["Evals", "Guardrails", "Fallback"] },
      { phase: "04", title: "Production Telemetry & Tuning", description: "Deploying with trace logging, token cost tracking, and feedback loops.", highlights: ["Tracing", "Cost Cap", "Feedback"] },
    ],
    managementBody: "Weekly accuracy scorecard reviews track real-world agent success rates before expanding autonomy.",
    deliveryBody: "Production AI microservice, evaluation test suite, cost-monitoring dashboard, and prompt registry.",
    benefits: [
      "Automates repetitive triage, research, and data-entry hours",
      "24/7 instant customer and internal team assistance",
      "Predictable token costs with caching and model routing",
      "Enterprise data privacy with zero model-training leakage",
    ],
    expectedResults: [
      "Production AI agent integrated into your product or CRM",
      "Automated evaluation & regression test suite",
      "Token cost & latency monitoring dashboard",
      "Safety & compliance documentation",
    ],
    marqueeRow1: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "FastAPI", icon: "devicon-fastapi-plain colored" },
      { name: "TypeScript", icon: "devicon-typescript-plain colored" },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
      { name: "Redis", icon: "devicon-redis-plain colored" },
      { name: "Docker", icon: "devicon-docker-plain colored" },
    ],
  },
  {
    slug: "vector-db-rag",
    name: "Vector Databases & RAG",
    category: "AI & Data Engineering",
    tagline: "Grounded AI Search Over Your Private Documents, PDFs & Databases",
    heroSummary:
      "Give AI accurate memory of your business. We architect Retrieval-Augmented Generation (RAG) pipelines using pgvector, Pinecone, and Qdrant so answers cite verified internal sources.",
    devicon: "devicon-postgresql-plain colored",
    themeSlug: "custom-software-saas",
    showcaseImage: "/images/services/ai-automation-agents.jpg",
    showcaseAlt: "Vector Databases and Retrieval-Augmented Generation Pipeline",
    showcaseCaption: "Hybrid semantic + keyword retrieval, pgvector/Pinecone indexing, and source citations.",
    understandingBody:
      "Large Language Models don't know your private SOPs, contracts, or product docs—and fine-tuning goes stale quickly. RAG retrieves exact, up-to-date document chunks at query time with source citations.",
    whyWeUseBody:
      "We combine intelligent document chunking, hybrid dense-vector + BM25 keyword search, re-ranking, and role-based access filtering so users only retrieve documents they are permitted to see.",
    whyWeUsePoints: [
      "Hybrid semantic + keyword search for high recall on exact terms",
      "Row-level permission filtering before LLM context injection",
      "Verifiable inline citations linking back to exact source pages",
      "Automated incremental re-indexing when source docs change",
    ],
    stages: [
      { phase: "01", title: "Ingestion & Chunking Pipeline", description: "Parsing PDFs, Notion, Confluence, and SQL tables into clean semantic chunks.", highlights: ["PDF/Docs", "Chunking", "Metadata"] },
      { phase: "02", title: "Vector Store & Hybrid Index", description: "Configuring pgvector, Pinecone, or Qdrant with hybrid search & re-ranking.", highlights: ["pgvector", "Hybrid Search", "Rerank"] },
      { phase: "03", title: "Citation & Access Guardrails", description: "Enforcing user permissions and strict 'cite-or-abstain' grounding rules.", highlights: ["RBAC Filter", "Citations", "No Hallucination"] },
      { phase: "04", title: "Retrieval Eval & Live Sync", description: "Measuring retrieval precision/recall and automating doc sync webhooks.", highlights: ["Recall QA", "Live Sync", "Telemetry"] },
    ],
    managementBody: "Retrieval accuracy benchmarks ensure the right documents surface in the top 5 results consistently.",
    deliveryBody: "Production ingestion + retrieval pipeline, vector index configs, and citation-backed UI.",
    benefits: [
      "Answers grounded strictly in your verified company knowledge",
      "Zero stale training data—updates reflect in minutes",
      "Respects enterprise document access permissions",
      "Cuts employee knowledge-search time dramatically",
    ],
    expectedResults: [
      "Automated document ingestion & vector sync pipeline",
      "Hybrid RAG search API with inline source citations",
      "Retrieval precision evaluation report",
      "Production-ready search/chat interface",
    ],
    marqueeRow1: [
      { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "FastAPI", icon: "devicon-fastapi-plain colored" },
      { name: "Redis", icon: "devicon-redis-plain colored" },
      { name: "Docker", icon: "devicon-docker-plain colored" },
    ],
  },
  {
    slug: "hire-developer",
    name: "Hire a Developer",
    category: "Dedicated Engineering Pods",
    tagline: "Vetted Senior Full-Stack, Frontend, Mobile & AI Engineers Embedded in Your Team",
    heroSummary:
      "Scale your engineering velocity immediately without six-month recruiting cycles. Hire dedicated senior developers and full-stack pods from WebNote Technologies aligned with your timezone and tech stack.",
    devicon: "devicon-react-original colored",
    themeSlug: "web-development",
    showcaseImage: "/images/smiling-professional-laptop.png",
    showcaseAlt: "Dedicated Senior Software Engineers at WebNote Technologies",
    showcaseCaption: "In-house vetted senior engineers collaborating seamlessly in your Slack, Jira, and GitHub.",
    understandingBody:
      "Hiring full-time senior engineers takes months of sourcing, technical screening, and onboarding overhead. Dedicated developer engagement gives you immediate, battle-tested talent ready to ship in week one.",
    whyWeUseBody:
      "Every developer at WebNote Technologies is a vetted, in-house engineer—not an anonymous freelancer marketplace. You work directly with your engineers in daily standups with full code transparency.",
    whyWeUsePoints: [
      "100% in-house senior talent—zero third-party subcontracting",
      "Flexible monthly dedicated or project-pod engagement models",
      "Overlapping North America, UK, EU, and IST timezone collaboration",
      "Clean TypeScript/Python/Swift/Kotlin code standards & PR reviews",
    ],
    stages: [
      { phase: "01", title: "Stack & Skill Matching", description: "Reviewing your architecture, roadmap, and exact senior skill requirements.", highlights: ["Tech Fit", "Seniority", "Timezone"] },
      { phase: "02", title: "Technical Interview & Onboarding", description: "Meet your shortlisted engineers directly and grant repo/Slack access cleanly.", highlights: ["Direct Meet", "NDA / IP", "Day-1 Setup"] },
      { phase: "03", title: "Embedded Sprint Delivery", description: "Engineers join your standups, ship reviewed PRs, and write automated tests.", highlights: ["Daily Sync", "Clean PRs", "Unit QA"] },
      { phase: "04", title: "Governance & Scale Flexibility", description: "Scale your pod up or down smoothly as product milestones evolve.", highlights: ["Flexible Scale", "Code Quality", "Full IP"] },
    ],
    managementBody: "Direct Slack/Teams access, daily commits in your own GitHub/GitLab, and an engineering lead overseeing quality.",
    deliveryBody: "All commits, documentation, and intellectual property live directly in your organization's repositories from day one.",
    benefits: [
      "Launch features weeks or months faster than traditional hiring",
      "Predictable monthly cost with zero recruitment fees",
      "Consistent code quality backed by senior architectural oversight",
      "Full 100% intellectual property and repository ownership",
    ],
    expectedResults: [
      "Dedicated senior engineer(s) onboarded within days",
      "Daily code commits & reviewed pull requests in your repo",
      "Transparent sprint velocity & milestone reporting",
      "Seamless scaling as your product grows",
    ],
    marqueeRow1: WEB_MARQUEE_1,
    marqueeRow2: CLOUD_BACKEND_MARQUEE,
  },
];

export function getAllServiceSlugs(): string[] {
  const existing = SERVICES_CATALOG.filter((s) => s.slug !== "web-development").map((s) => s.slug);
  const expanded = EXPANDED_SERVICE_SPECS.map((s) => s.slug);
  return Array.from(new Set([...existing, ...expanded]));
}

export function getAllTechnologySlugs(): string[] {
  const existing = TECHNICALS_CATALOG.map((t) => t.slug);
  const expanded = EXPANDED_TECH_SPECS.map((t) => t.slug);
  return Array.from(new Set([...existing, ...expanded]));
}

export function getServicePageData(slug: string): UnifiedPageData | null {
  const subSpec = EXPANDED_SERVICE_SPECS.find((s) => s.slug === slug);
  if (subSpec) {
    const related = EXPANDED_SERVICE_SPECS.filter((s) => s.slug !== slug)
      .slice(0, 3)
      .map((r) => ({ slug: r.slug, title: r.title, category: r.category, shortDesc: r.tagline }));
    return {
      slug: subSpec.slug,
      kind: "service",
      title: subSpec.title,
      category: subSpec.category,
      tagline: subSpec.tagline,
      heroSummary: subSpec.heroSummary,
      isTechnical: subSpec.isTechnical,
      marqueeEyebrow: "Development Stack",
      marqueeTitle: "Technologies & Frameworks Used",
      marqueeRow1: subSpec.marqueeRow1,
      marqueeRow2: subSpec.marqueeRow2,
      nonTechCapabilities: subSpec.nonTechCapabilities,
      showcaseImage: subSpec.showcaseImage,
      showcaseAlt: subSpec.showcaseAlt,
      showcaseCaption: subSpec.showcaseCaption,
      understandingTitle: `Understanding ${subSpec.title}`,
      understandingBody: subSpec.understandingBody,
      whyWeUseTitle: "Why We Use This Approach",
      whyWeUseBody: subSpec.whyWeUseBody,
      whyWeUsePoints: subSpec.whyWeUsePoints,
      workflowTitle: "Our Working Process",
      workflowSubtitle: "A transparent, milestone-driven workflow from discovery to production launch.",
      stages: subSpec.stages,
      managementTitle: "Project Management & Transparency",
      managementBody: subSpec.managementBody,
      deliveryTitle: "How We Deliver Projects",
      deliveryBody: subSpec.deliveryBody,
      benefits: subSpec.benefits,
      expectedResults: subSpec.expectedResults,
      qualityStandards: DEFAULT_QUALITY_STANDARDS,
      relatedSlugs: related,
      themeSlug: subSpec.themeSlug,
    };
  }

  const base = SERVICES_CATALOG.find((s) => s.slug === slug);
  if (!base) return null;
  const ext = SERVICE_EXTENDED_CONTENT[slug];
  const isTech = !["digital-marketing", "seo-services", "creative-media"].includes(slug);
  const related = SERVICES_CATALOG.filter((s) => s.slug !== slug)
    .slice(0, 3)
    .map((r) => ({ slug: r.slug, title: r.title, category: r.category, shortDesc: r.shortDesc }));

  const marqueeBySlug: Record<string, { r1: MarqueeTechItem[]; r2?: MarqueeTechItem[] }> = {
    "mobile-app-development": { r1: MOBILE_MARQUEE_1 },
    "custom-software-saas": { r1: WEB_MARQUEE_1, r2: CLOUD_BACKEND_MARQUEE },
    "cloud-hosting-maintenance": { r1: CLOUD_BACKEND_MARQUEE },
    "ai-automation": {
      r1: [
        { name: "Python", icon: "devicon-python-plain colored" },
        { name: "FastAPI", icon: "devicon-fastapi-plain colored" },
        { name: "TypeScript", icon: "devicon-typescript-plain colored" },
        { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
        { name: "Redis", icon: "devicon-redis-plain colored" },
        { name: "Docker", icon: "devicon-docker-plain colored" },
      ],
    },
    "ui-ux-design-qa": {
      r1: [
        { name: "Figma", icon: "devicon-figma-plain colored" },
        { name: "Playwright", icon: "devicon-playwright-plain colored" },
        { name: "React", icon: "devicon-react-original colored" },
        { name: "Tailwind CSS", icon: "devicon-tailwindcss-original colored" },
        { name: "Jest", icon: "devicon-jest-plain colored" },
      ],
    },
  };

  return {
    slug: base.slug,
    kind: "service",
    title: base.title,
    category: base.category,
    tagline: base.tagline,
    heroSummary: base.fullDesc,
    isTechnical: isTech,
    marqueeEyebrow: isTech ? "Engineering Stack" : undefined,
    marqueeTitle: isTech ? "Core Frameworks & Platforms" : undefined,
    marqueeRow1: marqueeBySlug[slug]?.r1,
    marqueeRow2: marqueeBySlug[slug]?.r2,
    nonTechCapabilities: !isTech ? base.subServices : undefined,
    showcaseImage: ext?.showcaseImage ?? "/images/web-development.png",
    showcaseAlt: ext?.showcaseAlt ?? base.title,
    showcaseCaption: ext?.showcaseCaption ?? base.tagline,
    understandingTitle: ext?.overviewTitle ?? `Understanding ${base.title}`,
    understandingBody: ext?.overviewBody ?? base.fullDesc,
    whyWeUseTitle: "Why Our Stack & Methodology Works",
    whyWeUseBody:
      "We select proven, enterprise-grade tools and structured workflows that balance rapid delivery with long-term scalability, security, and maintainability.",
    whyWeUsePoints: base.subServices.slice(0, 4),
    workflowTitle: ext?.workflowTitle ?? "Our Working Process",
    workflowSubtitle: ext?.workflowSubtitle ?? "Structured sprint execution from discovery to production delivery.",
    stages:
      ext?.stages ??
      base.process.map((p, i) => ({
        phase: `0${i + 1}`,
        title: p.step,
        description: p.desc,
        highlights: [],
      })),
    managementTitle: ext?.managementTitle ?? "Dedicated Engineering Governance",
    managementBody:
      ext?.managementBody ??
      "Transparent weekly demos, live project tracking, and direct access to senior engineering leads.",
    deliveryTitle: ext?.deliveryTitle ?? "How We Deliver Projects",
    deliveryBody:
      ext?.deliveryBody ??
      "Production-ready delivery with automated QA, complete documentation, and 100% IP ownership.",
    benefits: base.benefits,
    expectedResults: base.deliverables,
    qualityStandards: DEFAULT_QUALITY_STANDARDS,
    relatedSlugs: related,
    themeSlug: base.slug,
  };
}

export function getTechnologyPageData(slug: string): UnifiedPageData | null {
  const exp = EXPANDED_TECH_SPECS.find((t) => t.slug === slug);
  if (exp) {
    const related = EXPANDED_TECH_SPECS.filter((t) => t.slug !== slug)
      .slice(0, 3)
      .map((r) => ({ slug: r.slug, title: r.name, category: r.category, shortDesc: r.tagline }));
    return {
      slug: exp.slug,
      kind: "technology",
      title: exp.name,
      category: exp.category,
      tagline: exp.tagline,
      heroSummary: exp.heroSummary,
      isTechnical: true,
      deviconClass: exp.devicon,
      marqueeEyebrow: "Ecosystem & Tooling",
      marqueeTitle: `Technologies Paired With ${exp.name}`,
      marqueeRow1: exp.marqueeRow1,
      marqueeRow2: exp.marqueeRow2,
      showcaseImage: exp.showcaseImage,
      showcaseAlt: exp.showcaseAlt,
      showcaseCaption: exp.showcaseCaption,
      understandingTitle: `Understanding ${exp.name}`,
      understandingBody: exp.understandingBody,
      whyWeUseTitle: `Why We Choose ${exp.name}`,
      whyWeUseBody: exp.whyWeUseBody,
      whyWeUsePoints: exp.whyWeUsePoints,
      workflowTitle: `How We Implement ${exp.name}`,
      workflowSubtitle: "End-to-end engineering standards from architecture to production telemetry.",
      stages: exp.stages,
      managementTitle: "Engineering & Code Review Standards",
      managementBody: exp.managementBody,
      deliveryTitle: "How We Deliver Production Systems",
      deliveryBody: exp.deliveryBody,
      benefits: exp.benefits,
      expectedResults: exp.expectedResults,
      qualityStandards: DEFAULT_QUALITY_STANDARDS,
      relatedSlugs: related,
      themeSlug: exp.themeSlug,
    };
  }

  const base = TECHNICALS_CATALOG.find((t) => t.slug === slug);
  if (!base) return null;

  const imageByTechSlug: Record<string, string> = {
    "react-nextjs": "/images/web-development.png",
    "typescript-javascript": "/images/services/custom-software-saas.jpg",
    "python-ai": "/images/services/ai-automation-agents.jpg",
    "node-backend": "/images/services/backend-api-architecture.jpg",
    "mobile-flutter-reactnative": "/images/services/mobile-figma-workflow.jpg",
    "cloud-devops": "/images/services/cloud-hosting-maintenance.jpg",
    "databases-sql-nosql": "/images/services/backend-api-architecture.jpg",
    "php-laravel": "/images/services/cms-content-platform.jpg",
    "java-enterprise": "/images/services/custom-software-saas.jpg",
  };

  const related = TECHNICALS_CATALOG.filter((t) => t.slug !== slug)
    .slice(0, 3)
    .map((r) => ({ slug: r.slug, title: r.name, category: r.category, shortDesc: r.description }));

  return {
    slug: base.slug,
    kind: "technology",
    title: base.name,
    category: base.category,
    tagline: base.architectureRole,
    heroSummary: base.description,
    isTechnical: true,
    marqueeEyebrow: "Integration Stack",
    marqueeTitle: "Production Ecosystem & Tooling",
    marqueeRow1: base.ecosystem.map((pkg) => ({ name: pkg })),
    showcaseImage: imageByTechSlug[slug] ?? "/images/services/custom-software-saas.jpg",
    showcaseAlt: `${base.name} Architecture & Production Implementation`,
    showcaseCaption: `${base.architectureRole} — engineered for sub-second speed and enterprise scale.`,
    understandingTitle: `Understanding ${base.name}`,
    understandingBody: `${base.description} We deploy ${base.name} as a core pillar of ${base.architectureRole.toLowerCase()} to guarantee predictable throughput, strict security, and long-term maintainability.`,
    whyWeUseTitle: `Why We Use ${base.name}`,
    whyWeUseBody:
      "Every technology in our stack is battle-tested under real production load for memory stability, developer ergonomics, and ecosystem longevity.",
    whyWeUsePoints: base.keyStrengths,
    workflowTitle: `How We Implement ${base.name}`,
    workflowSubtitle: "Structured engineering workflow from architecture design to automated CI/CD launch.",
    stages: [
      { phase: "01", title: "Architecture & Benchmarking", description: `Defining system boundaries, data schemas, and latency targets for ${base.name}.`, highlights: ["Architecture", "Benchmarks"] },
      { phase: "02", title: "Modular Engineering", description: "Implementing clean, strictly typed modules and reusable abstractions.", highlights: ["Clean Code", "Type Safety"] },
      { phase: "03", title: "Automated Testing & Security", description: "Running unit, integration, and security scans before staging promotion.", highlights: ["Automated QA", "OWASP"] },
      { phase: "04", title: "Production Rollout & Telemetry", description: "Deploying via CI/CD with 24/7 uptime, latency, and error monitoring.", highlights: ["CI/CD", "99.98% Uptime"] },
    ],
    managementBody:
      "Peer-reviewed pull requests, automated linting, and transparent sprint demos keep engineering quality consistently high.",
    managementTitle: "Engineering & Code Governance",
    deliveryTitle: "How We Deliver Projects",
    deliveryBody:
      "Delivered with clean repository history, CI/CD automation, full documentation, and 100% IP ownership.",
    benefits: base.keyStrengths,
    expectedResults: [
      `Production-hardened ${base.name} implementation`,
      "Automated test & CI/CD deployment pipeline",
      "Real-time performance & error telemetry",
      "Full documentation & 100% code ownership",
    ],
    qualityStandards: DEFAULT_QUALITY_STANDARDS,
    relatedSlugs: related,
    themeSlug:
      slug === "python-ai"
        ? "ai-automation"
        : slug === "cloud-devops"
          ? "cloud-hosting-maintenance"
          : slug === "mobile-flutter-reactnative"
            ? "mobile-app-development"
            : "custom-software-saas",
  };
}
