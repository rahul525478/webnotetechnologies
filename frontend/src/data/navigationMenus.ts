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
        { label: "Website Development Overview", href: "/what-we-do/web-development", iconKey: "globe" },
        { label: "Custom Web", href: "/what-we-do/custom-web-development", iconKey: "code" },
        { label: "Content Management", href: "/what-we-do/content-management-systems", iconKey: "layers" },
        { label: "Ecommerce Solution", href: "/what-we-do/ecommerce-solutions", iconKey: "cart" },
        { label: "Website Content", href: "/what-we-do/website-content-development", iconKey: "file" },
        { label: "Website Maintenance", href: "/what-we-do/website-maintenance", iconKey: "wrench" },
      ],
    },
    {
      id: "app-development",
      label: "App Development",
      items: [
        { label: "Mobile App Development", href: "/what-we-do/mobile-app-development", iconKey: "smartphone" },
        { label: "iOS App Development", href: "/what-we-do/ios-app-development", iconKey: "smartphone" },
        { label: "Android App Development", href: "/what-we-do/android-app-development", iconKey: "smartphone" },
        { label: "Flutter & React Native", href: "/what-we-do/flutter-react-native", iconKey: "code" },
        { label: "Figma to Mobile Prototype", href: "/what-we-do/figma-mobile-prototyping", iconKey: "palette" },
      ],
    },
    {
      id: "full-stack-saas",
      label: "Full Stack & SaaS",
      items: [
        { label: "Full Stack Development", href: "/what-we-do/full-stack-development", iconKey: "code" },
        { label: "Custom Software & SaaS", href: "/what-we-do/custom-software-saas", iconKey: "layers" },
        { label: "Enterprise API & CRM", href: "/what-we-do/enterprise-api-crm", iconKey: "cpu" },
        { label: "Cloud Hosting & DevOps", href: "/what-we-do/cloud-hosting-maintenance", iconKey: "cloud" },
        { label: "AI Agents & Automation", href: "/what-we-do/ai-automation", iconKey: "sparkles" },
      ],
    },
    {
      id: "digital-marketing-seo",
      label: "Digital Marketing & SEO",
      items: [
        { label: "Digital Marketing Strategy", href: "/what-we-do/digital-marketing", iconKey: "megaphone" },
        { label: "Comprehensive SEO Services", href: "/what-we-do/seo-services", iconKey: "search" },
        { label: "AEO & GEO Authority", href: "/what-we-do/aeo-geo-authority", iconKey: "sparkles" },
        { label: "Paid Social & CRO Funnels", href: "/what-we-do/paid-social-cro", iconKey: "cart" },
      ],
    },
    {
      id: "ui-ux-design",
      label: "UI/UX Design & QA",
      items: [
        { label: "UI/UX Design & QA Testing", href: "/what-we-do/ui-ux-design-qa", iconKey: "palette" },
        { label: "Wireframing & Prototyping", href: "/what-we-do/wireframing-prototyping", iconKey: "layers" },
        { label: "Automated QA & E2E Testing", href: "/what-we-do/automated-qa-testing", iconKey: "wrench" },
      ],
    },
    {
      id: "graphics-videos",
      label: "Graphics & Videos",
      items: [
        { label: "Creative Media Studio", href: "/what-we-do/creative-media", iconKey: "video" },
        { label: "Graphic Design & Branding", href: "/what-we-do/graphic-design-branding", iconKey: "palette" },
        { label: "2D/3D Motion & Video Editing", href: "/what-we-do/motion-video-editing", iconKey: "video" },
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
        { label: "HTML5", href: "/technicals/html5", devicon: "devicon-html5-plain colored" },
        { label: "CSS3", href: "/technicals/css3", devicon: "devicon-css3-plain colored" },
        { label: "Angular", href: "/technicals/angular", devicon: "devicon-angularjs-plain colored" },
        { label: "React.js", href: "/technicals/react-js", devicon: "devicon-react-original colored" },
        { label: "Next.js", href: "/technicals/next-js", devicon: "devicon-nextjs-plain" },
        { label: "Vue.js", href: "/technicals/vue-js", devicon: "devicon-vuejs-plain colored" },
        { label: "TypeScript", href: "/technicals/typescript", devicon: "devicon-typescript-plain colored" },
        { label: "Bootstrap", href: "/technicals/bootstrap", devicon: "devicon-bootstrap-plain colored" },
        { label: "Tailwind CSS", href: "/technicals/tailwind-css", devicon: "devicon-tailwindcss-original colored" },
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
        { label: "GraphQL & REST APIs", href: "/technicals/graphql-apis", devicon: "devicon-graphql-plain colored" },
      ],
    },
    {
      id: "mobile-app-tech",
      label: "App Development",
      items: [
        { label: "Flutter", href: "/technicals/flutter", devicon: "devicon-flutter-plain colored" },
        { label: "React Native", href: "/technicals/react-native", devicon: "devicon-react-original colored" },
        { label: "Swift (iOS)", href: "/technicals/swift-ios", devicon: "devicon-swift-plain colored" },
        { label: "Kotlin (Android)", href: "/technicals/kotlin-android", devicon: "devicon-kotlin-plain colored" },
      ],
    },
    {
      id: "cloud-devops-tech",
      label: "Cloud & DevOps",
      items: [
        { label: "AWS Cloud Infrastructure", href: "/technicals/aws-cloud", devicon: "devicon-amazonwebservices-plain-wordmark colored" },
        { label: "Docker & Kubernetes", href: "/technicals/docker-kubernetes", devicon: "devicon-docker-plain colored" },
        { label: "Cloudflare Edge & CDN", href: "/technicals/cloudflare-edge", devicon: "devicon-cloudflare-plain colored" },
        { label: "GitHub Actions CI/CD", href: "/technicals/github-actions-cicd", devicon: "devicon-github-original" },
      ],
    },
    {
      id: "ai-automation-tech",
      label: "AI & Data Engineering",
      items: [
        { label: "OpenAI & LLM Agents", href: "/technicals/openai-llm-agents", devicon: "devicon-python-plain colored" },
        { label: "Vector Databases & RAG", href: "/technicals/vector-db-rag", devicon: "devicon-postgresql-plain colored" },
        { label: "Python AI & ML Stack", href: "/technicals/python-ai", devicon: "devicon-python-plain colored" },
      ],
    },
    {
      id: "hire-developer",
      label: "Hire A Developer",
      items: [
        { label: "Hire a Developer Overview", href: "/technicals/hire-developer", devicon: "devicon-react-original colored" },
        { label: "Hire Frontend Engineers", href: "/technicals/hire-developer", devicon: "devicon-typescript-plain colored" },
        { label: "Hire Full-Stack & SaaS Pods", href: "/technicals/hire-developer", devicon: "devicon-nodejs-plain colored" },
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
