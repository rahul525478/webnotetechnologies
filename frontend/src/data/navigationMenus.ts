export interface MegaMenuSubItem {
  label: string;
  href: string;
  devicon?: string;
  iconKey?:
    | "globe"
    | "cart"
    | "wrench"
    | "layers"
    | "file"
    | "smartphone"
    | "cpu"
    | "code"
    | "cloud"
    | "sparkles"
    | "megaphone"
    | "search"
    | "palette"
    | "video";
}

export interface MegaMenuCategory {
  id: string;
  label: string;
  items: MegaMenuSubItem[];
}

export interface MegaMenuPromoCard {
  heading: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface MegaMenuConfig {
  title: string;
  viewAllLabel: string;
  viewAllHref: string;
  categories: MegaMenuCategory[];
  promoCards: [MegaMenuPromoCard, MegaMenuPromoCard];
}

export const WHAT_WE_DO_MENU_CONFIG: MegaMenuConfig = {
  title: "What We Do",
  viewAllLabel: "View All Services",
  viewAllHref: "/what-we-do",
  categories: [
    {
      id: "web-development",
      label: "Web Development",
      items: [
        { label: "Custom Web", href: "/what-we-do/web-development", iconKey: "globe" },
        { label: "Content Management", href: "/what-we-do/web-development", iconKey: "layers" },
        { label: "Ecommerce Solution", href: "/what-we-do/web-development", iconKey: "cart" },
        { label: "Website Content", href: "/what-we-do/seo-services", iconKey: "file" },
        { label: "Website Maintenance", href: "/what-we-do/cloud-hosting-maintenance", iconKey: "wrench" },
      ],
    },
    {
      id: "app-development",
      label: "App Development",
      items: [
        { label: "iOS App Development", href: "/what-we-do/mobile-app-development", iconKey: "smartphone" },
        { label: "Android App Development", href: "/what-we-do/mobile-app-development", iconKey: "smartphone" },
        { label: "Cross-Platform (Flutter & RN)", href: "/what-we-do/mobile-app-development", iconKey: "code" },
        { label: "Figma to Mobile Prototype", href: "/what-we-do/mobile-app-development", iconKey: "palette" },
      ],
    },
    {
      id: "full-stack-saas",
      label: "Full Stack & SaaS",
      items: [
        { label: "Custom Software & SaaS", href: "/what-we-do/custom-software-saas", iconKey: "code" },
        { label: "Enterprise API & CRM", href: "/what-we-do/custom-software-saas", iconKey: "layers" },
        { label: "Cloud Hosting & DevOps", href: "/what-we-do/cloud-hosting-maintenance", iconKey: "cloud" },
        { label: "AI Agents & Automation", href: "/what-we-do/ai-automation", iconKey: "sparkles" },
      ],
    },
    {
      id: "digital-marketing-seo",
      label: "Digital Marketing & SEO",
      items: [
        { label: "Performance Digital Marketing", href: "/what-we-do/digital-marketing", iconKey: "megaphone" },
        { label: "Technical & Local SEO", href: "/what-we-do/seo-services", iconKey: "search" },
        { label: "AEO & GEO Authority", href: "/what-we-do/seo-services", iconKey: "sparkles" },
        { label: "Paid Social & CRO Funnels", href: "/what-we-do/digital-marketing", iconKey: "cart" },
      ],
    },
    {
      id: "ui-ux-design",
      label: "UI/UX Design & QA",
      items: [
        { label: "UI/UX Design Systems", href: "/what-we-do/ui-ux-design-qa", iconKey: "palette" },
        { label: "Wireframing & Prototyping", href: "/what-we-do/ui-ux-design-qa", iconKey: "layers" },
        { label: "Automated QA & E2E Testing", href: "/what-we-do/ui-ux-design-qa", iconKey: "wrench" },
        { label: "Accessibility & Speed Audits", href: "/what-we-do/ui-ux-design-qa", iconKey: "cpu" },
      ],
    },
    {
      id: "graphics-videos",
      label: "Graphics & Videos",
      items: [
        { label: "3D Motion & Animation", href: "/what-we-do/creative-media", iconKey: "video" },
        { label: "Commercial Video Editing", href: "/what-we-do/creative-media", iconKey: "video" },
        { label: "Brand Identity & VFX", href: "/what-we-do/creative-media", iconKey: "palette" },
        { label: "Social Media Creatives", href: "/what-we-do/creative-media", iconKey: "megaphone" },
      ],
    },
  ],
  promoCards: [
    {
      heading: "Crafting tailored web solutions for success.",
      image: "/images/services/custom-software-saas.jpg",
      ctaLabel: "Call Us",
      ctaHref: "/contact",
    },
    {
      heading: "Driving digital growth with expert development.",
      image: "/images/services/digital-marketing-growth.jpg",
      ctaLabel: "Call Us",
      ctaHref: "/contact",
    },
  ],
};

export const TECHNOLOGIES_MENU_CONFIG: MegaMenuConfig = {
  title: "Technologies",
  viewAllLabel: "Browse 122+ Technologies",
  viewAllHref: "/technicals",
  categories: [
    {
      id: "frontend-development",
      label: "Frontend Development",
      items: [
        { label: "HTML5 / CSS3", href: "/technicals/react-nextjs", devicon: "devicon-html5-plain colored" },
        { label: "Angular", href: "/technicals/typescript-javascript", devicon: "devicon-angularjs-plain colored" },
        { label: "React.js & Next.js", href: "/technicals/react-nextjs", devicon: "devicon-react-original colored" },
        { label: "Vue.js", href: "/technicals/typescript-javascript", devicon: "devicon-vuejs-plain colored" },
        { label: "TypeScript & JS", href: "/technicals/typescript-javascript", devicon: "devicon-typescript-plain colored" },
        { label: "Sass / Tailwind CSS", href: "/technicals/react-nextjs", devicon: "devicon-tailwindcss-original colored" },
      ],
    },
    {
      id: "backend-development",
      label: "Backend Development",
      items: [
        { label: "Node.js & Express", href: "/technicals/node-backend", devicon: "devicon-nodejs-plain colored" },
        { label: "Python & FastAPI", href: "/technicals/python-ai", devicon: "devicon-python-plain colored" },
        { label: "PHP & Laravel", href: "/technicals/php-laravel", devicon: "devicon-laravel-original colored" },
        { label: "Java & Spring Boot", href: "/technicals/java-enterprise", devicon: "devicon-java-plain colored" },
        { label: "PostgreSQL & MongoDB", href: "/technicals/databases-sql-nosql", devicon: "devicon-postgresql-plain colored" },
      ],
    },
    {
      id: "mobile-app-tech",
      label: "App Development",
      items: [
        { label: "Flutter", href: "/technicals/mobile-flutter-reactnative", devicon: "devicon-flutter-plain colored" },
        { label: "React Native", href: "/technicals/mobile-flutter-reactnative", devicon: "devicon-react-original colored" },
        { label: "Swift (iOS)", href: "/technicals/mobile-flutter-reactnative", devicon: "devicon-swift-plain colored" },
        { label: "Kotlin (Android)", href: "/technicals/mobile-flutter-reactnative", devicon: "devicon-kotlin-plain colored" },
      ],
    },
    {
      id: "cloud-devops-tech",
      label: "Cloud & DevOps",
      items: [
        { label: "AWS Cloud", href: "/technicals/cloud-devops", devicon: "devicon-amazonwebservices-plain-wordmark colored" },
        { label: "Docker & Kubernetes", href: "/technicals/cloud-devops", devicon: "devicon-docker-plain colored" },
        { label: "Cloudflare Edge", href: "/technicals/cloud-devops", devicon: "devicon-cloudflare-plain colored" },
        { label: "GitHub Actions CI/CD", href: "/technicals/cloud-devops", devicon: "devicon-github-original" },
      ],
    },
    {
      id: "ai-automation-tech",
      label: "AI & Data Engineering",
      items: [
        { label: "OpenAI & LLM Agents", href: "/technicals/python-ai", devicon: "devicon-python-plain colored" },
        { label: "Vector DBs & RAG", href: "/technicals/databases-sql-nosql", devicon: "devicon-postgresql-plain colored" },
        { label: "Redis & Caching", href: "/technicals/databases-sql-nosql", devicon: "devicon-redis-plain colored" },
        { label: "GraphQL APIs", href: "/technicals/node-backend", devicon: "devicon-graphql-plain colored" },
      ],
    },
    {
      id: "hire-developer",
      label: "Hire A Developer",
      items: [
        { label: "Hire Frontend Engineers", href: "/contact", devicon: "devicon-react-original colored" },
        { label: "Hire Full-Stack & SaaS Pods", href: "/contact", devicon: "devicon-nodejs-plain colored" },
        { label: "Hire Mobile Specialists", href: "/contact", devicon: "devicon-flutter-plain colored" },
        { label: "Full Tech Directory (122+)", href: "/technicals", devicon: "devicon-nextjs-plain" },
      ],
    },
  ],
  promoCards: [
    {
      heading: "Craft intuitive interfaces with precision coding.",
      image: "/images/services/mobile-figma-workflow.jpg",
      ctaLabel: "Call Us",
      ctaHref: "/contact",
    },
    {
      heading: "Elevate user experiences through front-end excellence.",
      image: "/images/services/ai-automation-agents.jpg",
      ctaLabel: "Call Us",
      ctaHref: "/contact",
    },
  ],
};
