export interface ServiceWorkflowStage {
  phase: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface ServiceExtendedContent {
  slug: string;
  showcaseImage: string;
  showcaseAlt: string;
  showcaseCaption: string;
  overviewEyebrow: string;
  overviewTitle: string;
  overviewBody: string;
  workflowEyebrow: string;
  workflowTitle: string;
  workflowSubtitle: string;
  stages: ServiceWorkflowStage[];
  managementTitle: string;
  managementBody: string;
  deliveryTitle: string;
  deliveryBody: string;
  practicalExamplesTitle?: string;
  practicalExamples?: { title: string; detail: string }[];
}

export const SERVICE_EXTENDED_CONTENT: Record<string, ServiceExtendedContent> = {
  "mobile-app-development": {
    slug: "mobile-app-development",
    showcaseImage: "/images/services/mobile-figma-workflow.jpg",
    showcaseAlt: "Figma Design Workflow to Android and iPhone Mobile Applications",
    showcaseCaption:
      "End-to-end Figma component architecture compiled directly into native iOS (Swift) and Android (Kotlin / Flutter) builds.",
    overviewEyebrow: "How We Develop Mobile Apps",
    overviewTitle: "From Figma Blueprint to Native iOS & Android",
    overviewBody:
      "Every mobile engagement begins with human-centered interface architecture in Figma, followed by modular native or cross-platform engineering. We synchronize design tokens, gesture physics, offline-first caching, and encrypted API communication so both iPhone and Android users experience 60fps responsiveness.",
    workflowEyebrow: "Mobile Engineering Lifecycle",
    workflowTitle: "Design, Development, Project Management & Delivery",
    workflowSubtitle:
      "A structured, transparent mobile pipeline covering every milestone from interactive Figma prototyping to App Store and Google Play release.",
    stages: [
      {
        phase: "01",
        title: "UI/UX & Figma Design Architecture",
        description:
          "We craft interactive Figma prototypes adhering to Apple Human Interface Guidelines and Material Design 3, validating navigation flows before writing production code.",
        highlights: ["Interactive Figma Flows", "Design Token Parity", "Adaptive Screen Grids"],
      },
      {
        phase: "02",
        title: "Native & Cross-Platform Engineering",
        description:
          "Senior mobile engineers build clean, modular codebases in Swift, Kotlin, Flutter, or React Native with offline synchronization, biometric auth, and push notifications.",
        highlights: ["Swift & Kotlin Native", "Flutter / React Native", "Offline-First Sync"],
      },
      {
        phase: "03",
        title: "Agile Project Management & Device QA",
        description:
          "Bi-weekly sprint builds are distributed via TestFlight and Firebase App Distribution, backed by automated UI tests across real iOS and Android devices.",
        highlights: ["Bi-Weekly TestFlight", "Real-Device Matrix QA", "Crash-Free Telemetry"],
      },
      {
        phase: "04",
        title: "App Store & Play Store Delivery",
        description:
          "We handle store compliance, privacy manifests, App Store Optimization (ASO), and phased production rollouts with post-launch monitoring.",
        highlights: ["Store Review Assurance", "ASO Metadata Setup", "24/7 Release Monitoring"],
      },
    ],
    managementTitle: "Transparent Sprint Governance",
    managementBody:
      "Dedicated technical project managers run weekly stakeholder demos, maintain live Jira/Linear boards, and ship testable staging builds on both iPhone and Android every sprint.",
    deliveryTitle: "Production Launch & Long-Term Handover",
    deliveryBody:
      "You receive 100% source code ownership, CI/CD Fastlane pipelines, automated crash reporting, and full documentation for seamless internal scaling.",
  },
  "digital-marketing": {
    slug: "digital-marketing",
    showcaseImage: "/images/services/digital-marketing-growth.jpg",
    showcaseAlt: "Enterprise Digital Marketing and Qualified Lead Generation Workflow",
    showcaseCaption:
      "Full-funnel performance marketing combining high-intent search, paid social, and multi-touch revenue attribution.",
    overviewEyebrow: "Lead Generation Engine",
    overviewTitle: "How We Identify Leads & Drive Measurable Revenue",
    overviewBody:
      "We combine audience intelligence, competitive ad teardowns, and conversion-focused landing page architecture to capture high-intent buyers across the United States and global markets—turning ad spend into predictable, trackable pipeline.",
    workflowEyebrow: "Growth Execution Workflow",
    workflowTitle: "Lead Identification, Strategy, Campaigns & Results",
    workflowSubtitle:
      "Every campaign is engineered around Customer Acquisition Cost (CAC), pipeline velocity, and verified return on ad spend.",
    stages: [
      {
        phase: "01",
        title: "Identifying Potential Leads & ICP Mapping",
        description:
          "We analyze buyer intent signals, search demand, firmographics, and competitor ad placements to pinpoint high-value decision-makers ready to purchase.",
        highlights: ["ICP & Intent Profiling", "Competitor Ad Audit", "High-Intent Keywords"],
      },
      {
        phase: "02",
        title: "Qualified Lead Generation & Funnel Design",
        description:
          "We build dedicated conversion landing pages, interactive lead magnets, and CRM-connected qualification forms that filter out low-intent clicks.",
        highlights: ["CRO Landing Pages", "CRM Lead Scoring", "Frictionless Forms"],
      },
      {
        phase: "03",
        title: "Multi-Channel Strategy & Campaign Execution",
        description:
          "Certified campaign managers launch and A/B test Google Search, Performance Max, Meta Ads, and LinkedIn B2B campaigns with precision bidding.",
        highlights: ["Google Ads & PPC", "Meta & LinkedIn B2B", "Creative A/B Testing"],
      },
      {
        phase: "04",
        title: "Attribution & Measurable Revenue Delivery",
        description:
          "Real-time GA4, server-side tracking, and multi-touch attribution dashboards tie every dollar spent directly to qualified leads and closed revenue.",
        highlights: ["Multi-Touch Attribution", "Live ROI Dashboards", "Weekly Optimization"],
      },
    ],
    managementTitle: "Dedicated US & Global Campaign Pods",
    managementBody:
      "Your account is managed by senior performance strategists, copywriters, and CRO engineers aligned to your sales team's pipeline targets.",
    deliveryTitle: "Predictable Pipeline & Full Transparency",
    deliveryBody:
      "Full ad-account ownership, weekly executive performance briefings, and continuous budget reallocation toward top-converting channels.",
  },
  "seo-services": {
    slug: "seo-services",
    showcaseImage: "/images/services/seo-aeo-geo-authority.jpg",
    showcaseAlt: "Comprehensive Technical SEO, Keyword Research, and AEO/GEO Authority",
    showcaseCaption:
      "Integrated Search, Answer Engine (AEO), and Generative Engine Optimization (GEO) built for durable organic growth.",
    overviewEyebrow: "Search & AI Visibility",
    overviewTitle: "Complete SEO, AEO & GEO Engineering",
    overviewBody:
      "Modern search spans Google organic rankings, featured zero-click answers (AEO), and AI citations across ChatGPT, Gemini, and Perplexity (GEO). We eliminate technical crawl barriers and build topical authority that compounds over time.",
    workflowEyebrow: "End-to-End SEO Workflow",
    workflowTitle: "Keyword Research, Technical SEO, Optimization & Tracking",
    workflowSubtitle:
      "A systematic, data-driven search methodology engineered to capture commercial intent and sustain top rankings.",
    stages: [
      {
        phase: "01",
        title: "Keyword Research & Audience Intent Mapping",
        description:
          "We uncover high-converting commercial keywords, semantic topic clusters, and local US market opportunities mapped to every stage of the buyer journey.",
        highlights: ["Commercial Intent Clusters", "Competitor Gap Analysis", "AEO Question Mapping"],
      },
      {
        phase: "02",
        title: "Technical SEO & Core Web Vitals",
        description:
          "We audit crawl budgets, XML sitemaps, canonicals, structured JSON-LD schema, and Core Web Vitals so search engines index every priority page cleanly.",
        highlights: ["Schema & Rich Snippets", "Crawl & Index Audits", "Sub-Second Speed"],
      },
      {
        phase: "03",
        title: "On-Page, Off-Page & GEO Optimization",
        description:
          "We optimize page architecture, internal linking, authoritative digital PR backlinks, and entity signals so both Google and generative AI models cite your brand.",
        highlights: ["Semantic On-Page SEO", "High-Authority Backlinks", "GEO AI Citations"],
      },
      {
        phase: "04",
        title: "Rank Tracking & Revenue Reporting",
        description:
          "Automated Search Console, GA4, and local rank-tracking dashboards measure keyword movement, organic traffic, and organic lead conversions.",
        highlights: ["Daily Rank Telemetry", "Organic Lead Tracking", "Monthly Growth Audits"],
      },
    ],
    managementTitle: "Technical & Content Alignment",
    managementBody:
      "Our SEO engineers collaborate directly with your web team to ship schema, speed fixes, and high-authority content without implementation bottlenecks.",
    deliveryTitle: "Compounding Organic Authority",
    deliveryBody:
      "Clear monthly roadmaps, transparent backlink and ranking logs, and measurable organic pipeline growth across local and international markets.",
  },
  "ai-automation": {
    slug: "ai-automation",
    showcaseImage: "/images/services/ai-automation-agents.jpg",
    showcaseAlt: "Enterprise AI Automation and Autonomous Agent Workflows",
    showcaseCaption:
      "Production-grade autonomous AI agents, RAG knowledge pipelines, and deterministic business workflow automation.",
    overviewEyebrow: "Enterprise AI Engineering",
    overviewTitle: "How AI Automation Works for Modern Businesses",
    overviewBody:
      "We replace repetitive manual operations with reliable, guardrail-protected AI agents and workflow pipelines. From customer support triage and document extraction to CRM enrichment and automated reporting, our systems integrate directly with your existing tools.",
    workflowEyebrow: "AI Delivery Methodology",
    workflowTitle: "Discovery, Agent Architecture, Guardrails & Deployment",
    workflowSubtitle:
      "Engineered for accuracy, data privacy, and measurable operational time savings.",
    stages: [
      {
        phase: "01",
        title: "Process Audit & Automation Blueprinting",
        description:
          "We map high-friction manual workflows, define latency and accuracy targets, and select the optimal LLM, vector store, and orchestration stack.",
        highlights: ["ROI & Bottleneck Audit", "Model Benchmarking", "Data Privacy Scoping"],
      },
      {
        phase: "02",
        title: "RAG Knowledge & Agent Orchestration",
        description:
          "We build retrieval-augmented generation (RAG) pipelines and multi-step tool-calling agents connected securely to your CRM, ERP, Slack, and databases.",
        highlights: ["Vector Search & RAG", "Tool-Calling Agents", "API & Webhook Sync"],
      },
      {
        phase: "03",
        title: "Deterministic Guardrails & Evals",
        description:
          "Every AI workflow is stress-tested against automated evaluation suites, structured output schemas, and human-in-the-loop approval gates.",
        highlights: ["Automated Eval Suites", "Hallucination Guardrails", "Audit Logging"],
      },
      {
        phase: "04",
        title: "Production Deployment & Monitoring",
        description:
          "We deploy scalable cloud inference endpoints with real-time token, cost, and accuracy telemetry plus team training.",
        highlights: ["Cost & Latency Control", "24/7 Telemetry", "Team Handover"],
      },
    ],
    managementTitle: "Safe, Controlled Rollouts",
    managementBody:
      "We ship in staged sandboxes with shadow-mode validation before enabling autonomous execution on live customer or financial data.",
    deliveryTitle: "Measurable Operational Velocity",
    deliveryBody:
      "Full ownership of prompts, orchestration code, evaluation datasets, and private cloud deployments with zero vendor lock-in.",
    practicalExamplesTitle: "Practical Business Automation Examples",
    practicalExamples: [
      {
        title: "Autonomous Support & Ticket Triage",
        detail: "Resolves tier-1 inquiries using verified knowledge bases and routes complex cases with full context summaries.",
      },
      {
        title: "Intelligent Document & Invoice Processing",
        detail: "Extracts, validates, and syncs structured fields from PDFs, contracts, and invoices directly into your ERP.",
      },
      {
        title: "AI Sales & CRM Lead Enrichment",
        detail: "Researches inbound leads, scores intent, drafts personalized outreach, and updates CRM pipelines automatically.",
      },
    ],
  },
  "custom-software-saas": {
    slug: "custom-software-saas",
    showcaseImage: "/images/services/custom-software-saas.jpg",
    showcaseAlt: "Custom Software Engineering and Multi-Tenant SaaS Architecture",
    showcaseCaption:
      "Resilient multi-tenant SaaS platforms, enterprise CRMs, and distributed cloud backends built for scale.",
    overviewEyebrow: "Full-Lifecycle Software",
    overviewTitle: "End-to-End Custom Software & SaaS Engineering",
    overviewBody:
      "We architect and build mission-critical SaaS products, internal enterprise portals, and custom CRM systems from the ground up—combining clean domain modeling, role-based security, and horizontal cloud scalability.",
    workflowEyebrow: "Software Engineering Process",
    workflowTitle: "Planning, Design, Development, Testing & Deployment",
    workflowSubtitle:
      "Predictable sprint execution engineered to eliminate technical debt and accelerate time-to-market.",
    stages: [
      {
        phase: "01",
        title: "System Planning & Domain Architecture",
        description:
          "We define multi-tenant data isolation, relational/event schemas, API contracts, and cloud infrastructure blueprints before sprint one.",
        highlights: ["Multi-Tenant Schemas", "API & Event Contracts", "Security Architecture"],
      },
      {
        phase: "02",
        title: "UI/UX Prototyping & Design Systems",
        description:
          "Our designers craft intuitive workflows, role-specific dashboards, and accessible component libraries tailored to complex enterprise tasks.",
        highlights: ["Enterprise Dashboards", "RBAC UX Flows", "Component Libraries"],
      },
      {
        phase: "03",
        title: "Agile Engineering & Automated Testing",
        description:
          "Senior full-stack pods build modular TypeScript, Next.js, Node.js, or Python services backed by unit, integration, and E2E test suites.",
        highlights: ["Modular Microservices", "Billing & Auth Built-In", ">85% Test Coverage"],
      },
      {
        phase: "04",
        title: "CI/CD Deployment & Enterprise Delivery",
        description:
          "Zero-downtime blue/green deployments on AWS or GCP with automated observability, backups, and complete IP handover.",
        highlights: ["Zero-Downtime CI/CD", "Observability & Alerts", "100% IP Ownership"],
      },
    ],
    managementTitle: "Predictable Sprint Governance",
    managementBody:
      "Weekly architecture reviews, transparent Git PR workflows, and staging environments keep stakeholders in complete control.",
    deliveryTitle: "Built to Scale Without Rewrites",
    deliveryBody:
      "Clean documentation, Infrastructure-as-Code templates, and dedicated post-launch support ensure your SaaS platform grows effortlessly.",
  },
  "cloud-hosting-maintenance": {
    slug: "cloud-hosting-maintenance",
    showcaseImage: "/images/services/cloud-hosting-maintenance.jpg",
    showcaseAlt: "Cloud Infrastructure, Edge CDN, and 24/7 Website Maintenance",
    showcaseCaption:
      "High-availability cloud architecture, automated security patching, and round-the-clock uptime engineering.",
    overviewEyebrow: "Reliability & DevOps",
    overviewTitle: "How Our Cloud & 24/7 Maintenance Protects Your Business",
    overviewBody:
      "Downtime and security vulnerabilities cost revenue and trust. We manage your cloud infrastructure, global edge caching, automated backups, and proactive 24/7 monitoring so your websites and applications stay fast, secure, and online.",
    workflowEyebrow: "Cloud & Operations Workflow",
    workflowTitle: "Audit, Architecture, 24/7 Monitoring & SLA Delivery",
    workflowSubtitle:
      "Continuous infrastructure optimization and rapid incident response backed by strict uptime SLAs.",
    stages: [
      {
        phase: "01",
        title: "Infrastructure Audit & Migration Planning",
        description:
          "We evaluate current hosting bottlenecks, cost waste, and single points of failure, designing a resilient multi-region or edge-cached topology.",
        highlights: ["Cloud Cost Audit", "Zero-Downtime Plan", "Failover Topology"],
      },
      {
        phase: "02",
        title: "Hardened Cloud & CDN Provisioning",
        description:
          "We deploy containerized workloads on AWS, GCP, or Cloudflare with WAF rules, DDoS mitigation, SSL automation, and edge caching.",
        highlights: ["AWS & Cloudflare Edge", "WAF & DDoS Shield", "Auto-Scaling Groups"],
      },
      {
        phase: "03",
        title: "24/7 Monitoring, Patching & Backups",
        description:
          "Real-time synthetic checks, dependency security updates, database snapshots, and immediate alert escalation keep systems healthy.",
        highlights: ["24/7 Uptime Probes", "Automated Daily Backups", "Security Patching"],
      },
      {
        phase: "04",
        title: "Performance Tuning & SLA Reporting",
        description:
          "Monthly uptime, latency, and security reports paired with continuous database and caching optimizations.",
        highlights: ["99.99% Uptime SLA", "Latency Profiling", "Monthly Health Reports"],
      },
    ],
    managementTitle: "Proactive Incident Prevention",
    managementBody:
      "Automated telemetry detects memory leaks, SSL expirations, and traffic spikes before end users ever notice an issue.",
    deliveryTitle: "Peace of Mind Around the Clock",
    deliveryBody:
      "Dedicated on-call DevOps engineers, tested disaster recovery drills, and transparent SLA accountability.",
  },
  "ui-ux-design-qa": {
    slug: "ui-ux-design-qa",
    showcaseImage: "/images/services/ui-ux-design-qa.jpg",
    showcaseAlt: "UI/UX Design Systems and Automated QA Testing Suite",
    showcaseCaption:
      "Research-backed Figma design systems paired with automated end-to-end and accessibility QA testing.",
    overviewEyebrow: "Design & Quality Assurance",
    overviewTitle: "How We Design Intuitive Interfaces & Guarantee Zero-Bug Releases",
    overviewBody:
      "Great software requires both effortless usability and rock-solid reliability. We unite UX research, scalable Figma design systems, and automated Playwright/regression QA into one seamless quality pipeline.",
    workflowEyebrow: "Design-to-QA Workflow",
    workflowTitle: "Research, Prototyping, Automated Testing & Release Gate",
    workflowSubtitle:
      "Catching usability friction and edge-case bugs early—before they ever reach production.",
    stages: [
      {
        phase: "01",
        title: "UX Research & Information Architecture",
        description:
          "We map user journeys, audit friction points, and structure clear navigation hierarchies aligned to real user behavior.",
        highlights: ["User Journey Mapping", "Usability Audits", "Wireframe Flows"],
      },
      {
        phase: "02",
        title: "Figma Design Systems & Interactive Prototypes",
        description:
          "We build reusable component libraries, responsive breakpoints, typography scales, and micro-interaction specs ready for engineering.",
        highlights: ["Design Token Systems", "WCAG Accessibility", "Clickable Prototypes"],
      },
      {
        phase: "03",
        title: "Manual, Cross-Device & Automated E2E QA",
        description:
          "QA engineers execute cross-browser testing, responsive viewport checks, API validation, and automated Playwright regression suites.",
        highlights: ["Playwright E2E Suites", "320px–4K Viewport QA", "Security & Load Checks"],
      },
      {
        phase: "04",
        title: "Release Gate Certification & Handover",
        description:
          "Every release passes a strict sign-off checklist with bug-free verification reports and documented test coverage.",
        highlights: ["Zero-Regression Gate", "QA Sign-Off Reports", "CI Test Integration"],
      },
    ],
    managementTitle: "Embedded Design & QA Collaboration",
    managementBody:
      "Designers and QA engineers work side-by-side inside every sprint so visual polish and functional quality ship together.",
    deliveryTitle: "Higher Conversion & Lower Support Costs",
    deliveryBody:
      "Clean Figma source files, living style guides, and automated test suites that protect every future release.",
  },
  "creative-media": {
    slug: "creative-media",
    showcaseImage: "/images/services/creative-media-studio.jpg",
    showcaseAlt: "3D Animation and 4K Video Editing Studio Workflow",
    showcaseCaption:
      "High-impact 3D motion graphics, product launch films, and precision 4K video editing engineered for brand authority.",
    overviewEyebrow: "Motion & Video Production",
    overviewTitle: "How Our Animation & Video Studio Crafts Visual Stories",
    overviewBody:
      "From interactive 3D product explainers and SaaS launch trailers to social ad creatives and corporate brand films, our studio blends cinematic storytelling, motion design, and crisp sound engineering.",
    workflowEyebrow: "Studio Production Pipeline",
    workflowTitle: "Concept, Storyboard, Animation, Editing & Final Delivery",
    workflowSubtitle:
      "A collaborative creative workflow with clear milestone reviews and broadcast-ready exports.",
    stages: [
      {
        phase: "01",
        title: "Creative Brief, Script & Storyboarding",
        description:
          "We align on brand voice, target audience, narrative pacing, and frame-by-frame visual storyboards before production begins.",
        highlights: ["Narrative Scripting", "Visual Storyboards", "Styleframes"],
      },
      {
        phase: "02",
        title: "3D Modeling & Motion Graphics Design",
        description:
          "Motion designers craft custom 3D assets, kinetic typography, UI animations, and brand-matched visual effects.",
        highlights: ["3D Product Renders", "Kinetic Typography", "UI Motion Demos"],
      },
      {
        phase: "03",
        title: "4K Video Editing, Color & Sound Design",
        description:
          "Precision timeline editing, cinematic color grading, licensed music, and crisp voiceover mixing bring every frame to life.",
        highlights: ["4K Timeline Editing", "Color Grading", "Audio Mastering"],
      },
      {
        phase: "04",
        title: "Review Cycles & Multi-Format Delivery",
        description:
          "Timecoded stakeholder review rounds followed by optimized exports for web heroes, YouTube, LinkedIn, Instagram, and ads.",
        highlights: ["Timecoded Reviews", "16:9, 9:16 & 1:1 Cuts", "Source Project Files"],
      },
    ],
    managementTitle: "Milestone-Driven Creative Reviews",
    managementBody:
      "Structured feedback checkpoints at script, animatic, and rough-cut stages keep timelines predictable with zero surprises.",
    deliveryTitle: "Ready-to-Publish Brand Assets",
    deliveryBody:
      "Master 4K ProRes/MP4 files, social-ready aspect ratios, subtitle tracks, and organized project archives.",
  },
};
