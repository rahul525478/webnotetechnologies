import React from "react";
import { Metadata } from "next";
import { slugs as techSlugs } from "@/components/ui/demo";
import { HomepageExperience } from "@/components/home/HomepageExperience";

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

export default function HomePage() {
  return <HomepageExperience marqueeTechs={MARQUEE_TECHS} techSlugs={techSlugs} />;
}
