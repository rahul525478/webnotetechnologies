export interface ServiceGradientTheme {
  name: string;
  orb1: string;
  orb2: string;
  orb3: string;
  meshGradient: string;
  accentText: string;
  accentDot: string;
  accentBg: string;
  accentBorder: string;
  progressBar: string;
}

const DEFAULT_THEME: ServiceGradientTheme = {
  name: "Blue & Cyan",
  orb1: "rgba(59, 130, 246, 0.24)",
  orb2: "rgba(6, 182, 212, 0.20)",
  orb3: "rgba(14, 165, 233, 0.16)",
  meshGradient:
    "radial-gradient(ellipse 80% 55% at 20% 10%, rgba(59, 130, 246, 0.16), transparent 60%), radial-gradient(ellipse 70% 50% at 85% 25%, rgba(6, 182, 212, 0.14), transparent 55%), radial-gradient(circle at 50% 85%, rgba(14, 165, 233, 0.12), transparent 55%)",
  accentText: "text-blue-600",
  accentDot: "bg-blue-600",
  accentBg: "bg-blue-600 hover:bg-blue-700",
  accentBorder: "hover:border-blue-500",
  progressBar: "from-blue-500 via-sky-500 to-cyan-500",
};

export const SERVICE_GRADIENT_THEMES: Record<string, ServiceGradientTheme> = {
  "web-development": DEFAULT_THEME,
  "mobile-app-development": {
    name: "Purple & Violet",
    orb1: "rgba(147, 51, 234, 0.22)",
    orb2: "rgba(124, 58, 237, 0.19)",
    orb3: "rgba(192, 132, 252, 0.17)",
    meshGradient:
      "radial-gradient(ellipse 80% 55% at 18% 12%, rgba(147, 51, 234, 0.15), transparent 60%), radial-gradient(ellipse 70% 50% at 82% 28%, rgba(124, 58, 237, 0.14), transparent 55%), radial-gradient(circle at 48% 85%, rgba(192, 132, 252, 0.14), transparent 55%)",
    accentText: "text-violet-600",
    accentDot: "bg-violet-600",
    accentBg: "bg-violet-600 hover:bg-violet-700",
    accentBorder: "hover:border-violet-500",
    progressBar: "from-purple-500 via-violet-500 to-indigo-500",
  },
  "digital-marketing": {
    name: "Orange & Pink",
    orb1: "rgba(249, 115, 22, 0.21)",
    orb2: "rgba(236, 72, 153, 0.18)",
    orb3: "rgba(251, 146, 60, 0.16)",
    meshGradient:
      "radial-gradient(ellipse 80% 55% at 22% 10%, rgba(249, 115, 22, 0.15), transparent 60%), radial-gradient(ellipse 70% 50% at 84% 24%, rgba(236, 72, 153, 0.14), transparent 55%), radial-gradient(circle at 50% 85%, rgba(251, 146, 60, 0.12), transparent 55%)",
    accentText: "text-orange-600",
    accentDot: "bg-orange-500",
    accentBg: "bg-orange-600 hover:bg-pink-600",
    accentBorder: "hover:border-orange-500",
    progressBar: "from-orange-500 via-rose-500 to-pink-500",
  },
  "seo-services": {
    name: "Green & Emerald",
    orb1: "rgba(16, 185, 129, 0.22)",
    orb2: "rgba(34, 197, 94, 0.18)",
    orb3: "rgba(52, 211, 153, 0.15)",
    meshGradient:
      "radial-gradient(ellipse 80% 55% at 20% 10%, rgba(16, 185, 129, 0.16), transparent 60%), radial-gradient(ellipse 70% 50% at 85% 25%, rgba(34, 197, 94, 0.14), transparent 55%), radial-gradient(circle at 50% 85%, rgba(52, 211, 153, 0.12), transparent 55%)",
    accentText: "text-emerald-600",
    accentDot: "bg-emerald-600",
    accentBg: "bg-emerald-600 hover:bg-green-700",
    accentBorder: "hover:border-emerald-500",
    progressBar: "from-emerald-500 via-green-500 to-teal-500",
  },
  "custom-software-saas": {
    name: "Indigo & Blue",
    orb1: "rgba(79, 70, 229, 0.22)",
    orb2: "rgba(37, 99, 235, 0.19)",
    orb3: "rgba(99, 102, 241, 0.16)",
    meshGradient:
      "radial-gradient(ellipse 80% 55% at 18% 12%, rgba(79, 70, 229, 0.16), transparent 60%), radial-gradient(ellipse 70% 50% at 82% 24%, rgba(37, 99, 235, 0.14), transparent 55%), radial-gradient(circle at 50% 85%, rgba(99, 102, 241, 0.13), transparent 55%)",
    accentText: "text-indigo-600",
    accentDot: "bg-indigo-600",
    accentBg: "bg-indigo-600 hover:bg-blue-700",
    accentBorder: "hover:border-indigo-500",
    progressBar: "from-indigo-500 via-blue-600 to-sky-500",
  },
  "ai-automation": {
    name: "Cyan & Electric Blue",
    orb1: "rgba(6, 182, 212, 0.23)",
    orb2: "rgba(37, 99, 235, 0.20)",
    orb3: "rgba(56, 189, 248, 0.16)",
    meshGradient:
      "radial-gradient(ellipse 80% 55% at 20% 10%, rgba(6, 182, 212, 0.16), transparent 60%), radial-gradient(ellipse 70% 50% at 84% 25%, rgba(37, 99, 235, 0.15), transparent 55%), radial-gradient(circle at 48% 85%, rgba(56, 189, 248, 0.13), transparent 55%)",
    accentText: "text-cyan-600",
    accentDot: "bg-cyan-600",
    accentBg: "bg-cyan-600 hover:bg-blue-600",
    accentBorder: "hover:border-cyan-500",
    progressBar: "from-cyan-500 via-sky-500 to-blue-600",
  },
  "cloud-hosting-maintenance": {
    name: "Blue & Turquoise",
    orb1: "rgba(14, 165, 233, 0.22)",
    orb2: "rgba(20, 184, 166, 0.20)",
    orb3: "rgba(45, 212, 191, 0.15)",
    meshGradient:
      "radial-gradient(ellipse 80% 55% at 22% 10%, rgba(14, 165, 233, 0.16), transparent 60%), radial-gradient(ellipse 70% 50% at 82% 26%, rgba(20, 184, 166, 0.15), transparent 55%), radial-gradient(circle at 50% 85%, rgba(45, 212, 191, 0.12), transparent 55%)",
    accentText: "text-teal-600",
    accentDot: "bg-teal-600",
    accentBg: "bg-teal-600 hover:bg-sky-600",
    accentBorder: "hover:border-teal-500",
    progressBar: "from-sky-500 via-teal-500 to-emerald-500",
  },
  "ui-ux-design-qa": {
    name: "Pink & Purple",
    orb1: "rgba(236, 72, 153, 0.20)",
    orb2: "rgba(168, 85, 247, 0.18)",
    orb3: "rgba(244, 114, 182, 0.15)",
    meshGradient:
      "radial-gradient(ellipse 80% 55% at 20% 10%, rgba(236, 72, 153, 0.15), transparent 60%), radial-gradient(ellipse 70% 50% at 84% 24%, rgba(168, 85, 247, 0.14), transparent 55%), radial-gradient(circle at 50% 85%, rgba(244, 114, 182, 0.12), transparent 55%)",
    accentText: "text-pink-600",
    accentDot: "bg-pink-600",
    accentBg: "bg-pink-600 hover:bg-purple-600",
    accentBorder: "hover:border-pink-500",
    progressBar: "from-pink-500 via-fuchsia-500 to-purple-500",
  },
  "creative-media": {
    name: "Magenta & Violet",
    orb1: "rgba(217, 70, 239, 0.21)",
    orb2: "rgba(139, 92, 246, 0.19)",
    orb3: "rgba(232, 121, 249, 0.15)",
    meshGradient:
      "radial-gradient(ellipse 80% 55% at 18% 12%, rgba(217, 70, 239, 0.15), transparent 60%), radial-gradient(ellipse 70% 50% at 85% 24%, rgba(139, 92, 246, 0.14), transparent 55%), radial-gradient(circle at 50% 85%, rgba(232, 121, 249, 0.12), transparent 55%)",
    accentText: "text-fuchsia-600",
    accentDot: "bg-fuchsia-600",
    accentBg: "bg-fuchsia-600 hover:bg-violet-600",
    accentBorder: "hover:border-fuchsia-500",
    progressBar: "from-fuchsia-500 via-purple-500 to-violet-600",
  },
};

export function getServiceGradientTheme(slug: string): ServiceGradientTheme {
  return SERVICE_GRADIENT_THEMES[slug] ?? DEFAULT_THEME;
}
