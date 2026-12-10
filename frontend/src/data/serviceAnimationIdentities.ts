export type ServiceSignatureMode =
  | "pixel-horizon"
  | "codeflow-canvas"
  | "content-cascade"
  | "shopwave-motion"
  | "wordflow-studio"
  | "siteguard-pulse"
  | "appflow-motion"
  | "appleflow-glass"
  | "material-bloom"
  | "twinframe-sync"
  | "framecraft-flow"
  | "stackwave-architecture"
  | "saassphere-motion"
  | "nexus-dataflow"
  | "cloudstream-grid"
  | "neural-bloom"
  | "growthwave"
  | "rankrise-motion"
  | "answerverse"
  | "convertflow"
  | "pixelperfect-flow"
  | "frameflow-studio"
  | "testflow-matrix"
  | "visualverse"
  | "brandform-motion"
  | "motionverse-3d";

export interface ServiceAnimationIdentity {
  slug: string;
  identity: string;
  creativeEffectName: string;
  websiteAnimation: string;
  scrollingEffect: string;
  animationStyle: string;
  signatureMode: ServiceSignatureMode;
  wordStyleLabel: string;
  headingFontVar: string;
  bodyFontVar: string;
  monoFontVar: string;
  /** Light-theme blue/lavender gradient accent */
  lightAccentClass: string;
}

export const SERVICE_ANIMATION_IDENTITIES: Record<
  string,
  ServiceAnimationIdentity
> = {
  // 1. Website Development (6 entries)
  "web-development": {
    slug: "web-development",
    identity: "Digital Architecture",
    creativeEffectName: "Pixel Horizon",
    websiteAnimation:
      "Split Text Reveal, Floating UI Elements, Animated Grid Lines",
    scrollingEffect: "Smooth Parallax Scroll, Sticky Section Reveal",
    animationStyle:
      "Geometric motion, staggered entrance, soft blue gradient morphing",
    signatureMode: "pixel-horizon",
    wordStyleLabel: "Modern Geometric Sans (Sora + Inter)",
    headingFontVar: "var(--font-sora)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-geist-mono)",
    lightAccentClass: "from-blue-50/90 via-indigo-50/70 to-sky-50/80",
  },
  "custom-web-development": {
    slug: "custom-web-development",
    identity: "Bespoke Digital Craft",
    creativeEffectName: "Codeflow Canvas",
    websiteAnimation:
      "Custom Cursor Trail, 3D Card Tilt, Interactive Grid Hover",
    scrollingEffect: "Horizontal Scroll Showcase, Image Reveal on Scroll",
    animationStyle:
      "Interactive motion, fluid transitions, responsive hover animation",
    signatureMode: "codeflow-canvas",
    wordStyleLabel: "Futuristic Geometric (Space Grotesk + Inter)",
    headingFontVar: "var(--font-display)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-jetbrains)",
    lightAccentClass: "from-indigo-50/90 via-blue-50/75 to-violet-50/80",
  },
  "content-management-systems": {
    slug: "content-management-systems",
    identity: "Structured Content Flow",
    creativeEffectName: "Content Cascade",
    websiteAnimation:
      "Dashboard Card Entrance, Tab Transition, Animated Content Blocks",
    scrollingEffect: "Sticky Dashboard Preview, Vertical Stagger Reveal",
    animationStyle:
      "Modular movement, sequential reveal, clean micro-interactions",
    signatureMode: "content-cascade",
    wordStyleLabel: "Clean Product Sans (Inter + DM Sans)",
    headingFontVar: "var(--font-inter)",
    bodyFontVar: "var(--font-dm-sans)",
    monoFontVar: "var(--font-ibm-mono)",
    lightAccentClass: "from-sky-50/90 via-blue-50/75 to-indigo-50/80",
  },
  "ecommerce-solutions": {
    slug: "ecommerce-solutions",
    identity: "Digital Commerce Experience",
    creativeEffectName: "Shopwave Motion",
    websiteAnimation:
      "Product Image Zoom, Add to Cart Motion, Product Card Hover",
    scrollingEffect: "Horizontal Product Gallery, Sticky Product Showcase",
    animationStyle:
      "Smooth product transitions, scale reveal, elegant image movement",
    signatureMode: "shopwave-motion",
    wordStyleLabel: "Luxury Editorial (Playfair Display + Manrope)",
    headingFontVar: "var(--font-playfair)",
    bodyFontVar: "var(--font-manrope)",
    monoFontVar: "var(--font-geist-mono)",
    lightAccentClass: "from-violet-50/90 via-indigo-50/70 to-blue-50/80",
  },
  "website-content-development": {
    slug: "website-content-development",
    identity: "Editorial Storytelling",
    creativeEffectName: "Wordflow Studio",
    websiteAnimation:
      "Word-by-Word Reveal, Text Mask Reveal, Animated Underline",
    scrollingEffect: "Scroll-Triggered Typography, Image and Text Parallax",
    animationStyle:
      "Kinetic typography, editorial transitions, staggered text movement",
    signatureMode: "wordflow-studio",
    wordStyleLabel: "Editorial Contemporary (Lora + Inter)",
    headingFontVar: "var(--font-lora)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-ibm-mono)",
    lightAccentClass: "from-blue-50/85 via-violet-50/75 to-sky-50/80",
  },
  "website-maintenance": {
    slug: "website-maintenance",
    identity: "Digital Care and Stability",
    creativeEffectName: "Siteguard Pulse",
    websiteAnimation:
      "Progress Line Animation, Status Indicator Pulse, Animated Dashboard Metrics",
    scrollingEffect: "Timeline Scroll Reveal, Sequential Number Counter",
    animationStyle:
      "Precise micro-interactions, progress animation, subtle motion",
    signatureMode: "siteguard-pulse",
    wordStyleLabel: "Technical Minimal (IBM Plex Sans + IBM Plex Mono)",
    headingFontVar: "var(--font-ibm-sans)",
    bodyFontVar: "var(--font-ibm-sans)",
    monoFontVar: "var(--font-ibm-mono)",
    lightAccentClass: "from-sky-50/90 via-indigo-50/70 to-blue-50/85",
  },

  // 2. App Development (5 entries)
  "mobile-app-development": {
    slug: "mobile-app-development",
    identity: "Mobile Innovation",
    creativeEffectName: "Appflow Motion",
    websiteAnimation:
      "Floating Smartphone Mockups, App Screen Transitions, 3D Device Rotation",
    scrollingEffect: "Pinned Mobile Mockup Scroll, Screen-by-Screen Reveal",
    animationStyle:
      "Device animation, fluid screen transitions, floating interface elements",
    signatureMode: "appflow-motion",
    wordStyleLabel: "Friendly Modern Sans (Plus Jakarta Sans + Inter)",
    headingFontVar: "var(--font-jakarta)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-jetbrains)",
    lightAccentClass: "from-indigo-50/90 via-violet-50/75 to-blue-50/80",
  },
  "ios-app-development": {
    slug: "ios-app-development",
    identity: "Premium Mobile Precision",
    creativeEffectName: "Appleflow Glass",
    websiteAnimation:
      "iPhone Frame Reveal, Liquid Screen Transition, Soft Glass UI Motion",
    scrollingEffect: "Pinned iPhone Showcase, Smooth Vertical Device Scroll",
    animationStyle:
      "Minimal motion, soft blur transitions, refined spring animation",
    signatureMode: "appleflow-glass",
    wordStyleLabel: "Premium Minimal (Manrope + Inter)",
    headingFontVar: "var(--font-manrope)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-geist-mono)",
    lightAccentClass: "from-blue-50/90 via-sky-50/75 to-indigo-50/80",
  },
  "android-app-development": {
    slug: "android-app-development",
    identity: "Material Experience",
    creativeEffectName: "Material Bloom",
    websiteAnimation:
      "Material Card Expansion, Floating Action Button Motion, Shape Morph Transition",
    scrollingEffect: "Stacked Screen Reveal, Vertical UI Scroll",
    animationStyle:
      "Geometric motion, responsive spring movement, rounded transitions",
    signatureMode: "material-bloom",
    wordStyleLabel: "Geometric Material Sans (Roboto)",
    headingFontVar: "var(--font-roboto)",
    bodyFontVar: "var(--font-roboto)",
    monoFontVar: "var(--font-roboto-mono)",
    lightAccentClass: "from-sky-50/90 via-blue-50/75 to-violet-50/80",
  },
  "flutter-react-native": {
    slug: "flutter-react-native",
    identity: "Cross-Platform Connection",
    creativeEffectName: "Twinframe Sync",
    websiteAnimation:
      "Dual Device Synchronisation, Split Screen Transition, Animated Code Blocks",
    scrollingEffect: "Side-by-Side Device Scroll, Connected Screen Reveal",
    animationStyle:
      "Split motion, synchronized transitions, technical interface animation",
    signatureMode: "twinframe-sync",
    wordStyleLabel: "Futuristic Technical (Space Grotesk + JetBrains Mono)",
    headingFontVar: "var(--font-display)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-jetbrains)",
    lightAccentClass: "from-blue-50/90 via-indigo-50/75 to-cyan-50/80",
  },
  "figma-mobile-prototyping": {
    slug: "figma-mobile-prototyping",
    identity: "Design to Interaction",
    creativeEffectName: "Framecraft Flow",
    websiteAnimation:
      "Wireframe-to-UI Morph, Prototype Connection Lines, Interactive Screen Preview",
    scrollingEffect:
      "Design-to-Prototype Transformation, Pinned Device Preview",
    animationStyle:
      "Morphing interface, layered reveal, connected node animation",
    signatureMode: "framecraft-flow",
    wordStyleLabel: "Creative Product Sans (Space Grotesk + DM Sans)",
    headingFontVar: "var(--font-display)",
    bodyFontVar: "var(--font-dm-sans)",
    monoFontVar: "var(--font-ibm-mono)",
    lightAccentClass: "from-violet-50/90 via-blue-50/75 to-indigo-50/80",
  },

  // 3. Full Stack and SaaS (5 entries)
  "full-stack-development": {
    slug: "full-stack-development",
    identity: "Complete Digital Architecture",
    creativeEffectName: "Stackwave Architecture",
    websiteAnimation:
      "Animated Code Stream, Layered Architecture Reveal, Floating Data Nodes",
    scrollingEffect: "Layer-by-Layer Scroll Reveal, Pinned Architecture Diagram",
    animationStyle:
      "Layered motion, code-inspired transitions, connected node movement",
    signatureMode: "stackwave-architecture",
    wordStyleLabel: "Developer Technical (Space Grotesk + IBM Plex Mono)",
    headingFontVar: "var(--font-display)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-ibm-mono)",
    lightAccentClass: "from-indigo-50/90 via-blue-50/80 to-sky-50/80",
  },
  "custom-software-saas": {
    slug: "custom-software-saas",
    identity: "Intelligent Product Systems",
    creativeEffectName: "SaaSphere Motion",
    websiteAnimation:
      "Dashboard Morphing, Animated Analytics Cards, Interactive Product Preview",
    scrollingEffect: "Sticky Dashboard Scroll, Feature-by-Feature Reveal",
    animationStyle:
      "Modular UI motion, soft scale transitions, interface morphing",
    signatureMode: "saassphere-motion",
    wordStyleLabel: "Premium SaaS Sans (Geist + Inter)",
    headingFontVar: "var(--font-geist-sans)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-geist-mono)",
    lightAccentClass: "from-blue-50/90 via-indigo-50/75 to-violet-50/80",
  },
  "enterprise-api-crm": {
    slug: "enterprise-api-crm",
    identity: "Connected Business Intelligence",
    creativeEffectName: "Nexus Dataflow",
    websiteAnimation:
      "API Connection Lines, Data Flow Animation, Interactive CRM Panels",
    scrollingEffect: "Network Path Scroll, Connected Node Reveal",
    animationStyle:
      "Network animation, structured transitions, flowing data visualisation",
    signatureMode: "nexus-dataflow",
    wordStyleLabel: "Corporate Technical (IBM Plex Sans + IBM Plex Mono)",
    headingFontVar: "var(--font-ibm-sans)",
    bodyFontVar: "var(--font-ibm-sans)",
    monoFontVar: "var(--font-ibm-mono)",
    lightAccentClass: "from-sky-50/90 via-indigo-50/75 to-blue-50/85",
  },
  "cloud-hosting-maintenance": {
    slug: "cloud-hosting-maintenance",
    identity: "Scalable Cloud Infrastructure",
    creativeEffectName: "Cloudstream Grid",
    websiteAnimation:
      "Cloud Formation Animation, Server Connection Motion, Deployment Progress Animation",
    scrollingEffect: "Infrastructure Layer Scroll, Progressive Pipeline Reveal",
    animationStyle:
      "Isometric motion, diagram animation, progressive system reveal",
    signatureMode: "cloudstream-grid",
    wordStyleLabel: "Futuristic Industrial (Space Grotesk + Roboto Mono)",
    headingFontVar: "var(--font-display)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-roboto-mono)",
    lightAccentClass: "from-sky-50/90 via-blue-50/75 to-indigo-50/80",
  },
  "ai-automation": {
    slug: "ai-automation",
    identity: "Intelligent Automation",
    creativeEffectName: "Neural Bloom",
    websiteAnimation:
      "Neural Network Motion, AI Orbital Objects, Automated Workflow Animation",
    scrollingEffect: "Connected Workflow Scroll, Sequential Process Reveal",
    animationStyle:
      "Organic motion, flowing particles, morphing nodes, soft gradient movement",
    signatureMode: "neural-bloom",
    wordStyleLabel: "Futuristic Experimental (Sora + Space Grotesk + JetBrains Mono)",
    headingFontVar: "var(--font-sora)",
    bodyFontVar: "var(--font-display)",
    monoFontVar: "var(--font-jetbrains)",
    lightAccentClass: "from-violet-50/90 via-indigo-50/80 to-blue-50/80",
  },

  // 4. Digital Marketing and SEO (4 entries)
  "digital-marketing": {
    slug: "digital-marketing",
    identity: "Digital Growth Engine",
    creativeEffectName: "Growthwave",
    websiteAnimation:
      "Animated Marketing Funnel, Floating Campaign Cards, Dynamic Statistics",
    scrollingEffect: "Funnel Transformation Scroll, Staggered Strategy Reveal",
    animationStyle:
      "Energetic transitions, kinetic typography, animated data visuals",
    signatureMode: "growthwave",
    wordStyleLabel: "Bold Creative Sans (Manrope + Inter)",
    headingFontVar: "var(--font-manrope)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-geist-mono)",
    lightAccentClass: "from-blue-50/90 via-violet-50/75 to-indigo-50/80",
  },
  "seo-services": {
    slug: "seo-services",
    identity: "Search Visibility and Authority",
    creativeEffectName: "Rankrise Motion",
    websiteAnimation:
      "Search Ranking Counter, Keyword Highlight Reveal, Animated Search Graph",
    scrollingEffect: "Ranking Progress Scroll, Search Results Reveal",
    animationStyle:
      "Number counter, progressive line drawing, clean data transitions",
    signatureMode: "rankrise-motion",
    wordStyleLabel: "Strong Modern Corporate (Sora + Inter)",
    headingFontVar: "var(--font-sora)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-ibm-mono)",
    lightAccentClass: "from-sky-50/90 via-blue-50/75 to-indigo-50/80",
  },
  "aeo-geo-authority": {
    slug: "aeo-geo-authority",
    identity: "Generative Search Authority",
    creativeEffectName: "Answerverse",
    websiteAnimation:
      "Knowledge Graph Expansion, AI Search Response Reveal, Connected Information Nodes",
    scrollingEffect: "Knowledge Graph Scroll, Layered Authority Reveal",
    animationStyle:
      "Network morphing, intelligent text reveal, soft particle movement",
    signatureMode: "answerverse",
    wordStyleLabel: "Futuristic Editorial (Space Grotesk + Geist)",
    headingFontVar: "var(--font-display)",
    bodyFontVar: "var(--font-geist-sans)",
    monoFontVar: "var(--font-jetbrains)",
    lightAccentClass: "from-indigo-50/90 via-violet-50/75 to-sky-50/80",
  },
  "paid-social-cro": {
    slug: "paid-social-cro",
    identity: "Conversion Experience",
    creativeEffectName: "Convertflow",
    websiteAnimation:
      "Ad Creative Carousel, Conversion Funnel Morph, CTA Button Interaction",
    scrollingEffect: "Funnel Journey Scroll, Horizontal Campaign Showcase",
    animationStyle:
      "Fast micro-interactions, card transitions, animated conversion paths",
    signatureMode: "convertflow",
    wordStyleLabel: "Bold Conversion Sans (Archivo + Inter)",
    headingFontVar: "var(--font-archivo)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-geist-mono)",
    lightAccentClass: "from-blue-50/90 via-indigo-50/75 to-violet-50/80",
  },

  // 5. UI/UX Design and QA (3 entries)
  "ui-ux-design-qa": {
    slug: "ui-ux-design-qa",
    identity: "Experience and Quality",
    creativeEffectName: "Pixelperfect Flow",
    websiteAnimation:
      "UI Component Morph, Interactive Prototype Hover, Design Layer Reveal",
    scrollingEffect: "Pinned Interface Scroll, Layered Design Reveal",
    animationStyle:
      "Precise UI motion, smooth component transitions, subtle scale effects",
    signatureMode: "pixelperfect-flow",
    wordStyleLabel: "Minimal Contemporary (Inter)",
    headingFontVar: "var(--font-inter)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-ibm-mono)",
    lightAccentClass: "from-violet-50/90 via-blue-50/75 to-sky-50/80",
  },
  "wireframing-prototyping": {
    slug: "wireframing-prototyping",
    identity: "From Structure to Experience",
    creativeEffectName: "Frameflow Studio",
    websiteAnimation:
      "Wireframe-to-Design Morph, Prototype Path Animation, Component Assembly",
    scrollingEffect: "Progressive Wireframe Scroll, Screen Assembly Reveal",
    animationStyle:
      "Morph transitions, connected-line animation, layered construction",
    signatureMode: "frameflow-studio",
    wordStyleLabel: "Geometric Design Sans (Space Grotesk + DM Sans)",
    headingFontVar: "var(--font-display)",
    bodyFontVar: "var(--font-dm-sans)",
    monoFontVar: "var(--font-jetbrains)",
    lightAccentClass: "from-indigo-50/90 via-blue-50/75 to-violet-50/80",
  },
  "automated-qa-testing": {
    slug: "automated-qa-testing",
    identity: "Automated Precision",
    creativeEffectName: "Testflow Matrix",
    websiteAnimation:
      "Test Execution Sequence, Progress Indicators, Automated Checkmark Reveal",
    scrollingEffect: "Testing Pipeline Scroll, Sequential Test Result Reveal",
    animationStyle:
      "Sequential motion, progress animation, technical micro-interactions",
    signatureMode: "testflow-matrix",
    wordStyleLabel: "Technical Monospaced (IBM Plex Mono + IBM Plex Sans)",
    headingFontVar: "var(--font-ibm-mono)",
    bodyFontVar: "var(--font-ibm-sans)",
    monoFontVar: "var(--font-ibm-mono)",
    lightAccentClass: "from-sky-50/90 via-indigo-50/75 to-blue-50/80",
  },

  // 6. Graphics and Videos (3 entries)
  "creative-media": {
    slug: "creative-media",
    identity: "Creative Visual Universe",
    creativeEffectName: "Visualverse",
    websiteAnimation:
      "3D Object Floating, Creative Image Transitions, Animated Collage",
    scrollingEffect: "Full-Screen Visual Story Scroll, Layered Image Parallax",
    animationStyle:
      "Experimental motion, floating compositions, artistic transitions",
    signatureMode: "visualverse",
    wordStyleLabel: "Experimental Editorial (Syne + Inter)",
    headingFontVar: "var(--font-syne)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-geist-mono)",
    lightAccentClass: "from-violet-50/90 via-indigo-50/75 to-blue-50/80",
  },
  "graphic-design-branding": {
    slug: "graphic-design-branding",
    identity: "Visual Brand Identity",
    creativeEffectName: "Brandform Motion",
    websiteAnimation:
      "Logo Morphing, Typography Reveal, Brand Element Assembly",
    scrollingEffect: "Brand Identity Story Scroll, Horizontal Design Showcase",
    animationStyle:
      "Swiss-inspired transitions, typography movement, shape morphing",
    signatureMode: "brandform-motion",
    wordStyleLabel: "Bold Swiss Editorial (Archivo + Inter)",
    headingFontVar: "var(--font-archivo)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-ibm-mono)",
    lightAccentClass: "from-indigo-50/90 via-violet-50/75 to-sky-50/80",
  },
  "motion-video-editing": {
    slug: "motion-video-editing",
    identity: "Cinematic Motion Design",
    creativeEffectName: "Motionverse 3D",
    websiteAnimation:
      "3D Object Rotation, Liquid Morph Transition, Motion Typography",
    scrollingEffect: "Cinematic Scroll Sequence, Frame-by-Frame Reveal",
    animationStyle:
      "Cinematic movement, fluid morphing, 3D depth, animated typography",
    signatureMode: "motionverse-3d",
    wordStyleLabel: "Cinematic Display (Bebas Neue + Inter)",
    headingFontVar: "var(--font-bebas)",
    bodyFontVar: "var(--font-inter)",
    monoFontVar: "var(--font-geist-mono)",
    lightAccentClass: "from-violet-50/90 via-blue-50/75 to-indigo-50/80",
  },
};

export function getServiceAnimationIdentity(
  slug: string
): ServiceAnimationIdentity | null {
  return SERVICE_ANIMATION_IDENTITIES[slug] ?? null;
}
