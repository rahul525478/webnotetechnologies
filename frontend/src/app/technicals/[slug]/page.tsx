import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Technicals3DCanvas } from "@/components/canvas3d/Technicals3DCanvas";
import { MobileApp3DCanvas } from "@/components/canvas3d/MobileApp3DCanvas";
import { AiAutomation3DCanvas } from "@/components/canvas3d/AiAutomation3DCanvas";
import { CloudMaintenance3DCanvas } from "@/components/canvas3d/CloudMaintenance3DCanvas";
import { CustomSoftware3DCanvas } from "@/components/canvas3d/CustomSoftware3DCanvas";
import { getAllTechnologySlugs, getTechnologyPageData } from "@/data/expandedPages";
import { ExpandedDetailView } from "@/components/pages/ExpandedDetailView";

interface TechPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllTechnologySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: TechPageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const data = getTechnologyPageData(decodedSlug) ?? getTechnologyPageData(slug);
  if (!data) return { title: "Technology Not Found" };
  return {
    title: `${data.title} | Technologies | WebNote Technologies`,
    description: data.heroSummary,
  };
}

export default function TechnicalDetailPage({ params }: TechPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[75vh] noomo-canvas" />}>
      <TechnicalDetailContent params={params} />
    </Suspense>
  );
}

function getTechCanvas(slug: string) {
  switch (slug) {
    case "mobile-flutter-reactnative":
    case "flutter":
    case "react-native":
    case "swift-ios":
    case "kotlin-android":
      return <MobileApp3DCanvas className="w-full h-full" />;
    case "python-ai":
    case "openai-llm-agents":
    case "vector-db-rag":
      return <AiAutomation3DCanvas className="w-full h-full" />;
    case "cloud-devops":
    case "aws-cloud":
    case "docker-kubernetes":
    case "cloudflare-edge":
    case "github-actions-cicd":
      return <CloudMaintenance3DCanvas className="w-full h-full" />;
    case "node-backend":
    case "databases-sql-nosql":
    case "graphql-apis":
    case "php-laravel":
    case "java-enterprise":
      return <CustomSoftware3DCanvas className="w-full h-full" />;
    default:
      return (
        <div className="w-full h-full rounded-3xl noomo-glass p-3 overflow-hidden flex items-center justify-center">
          <Technicals3DCanvas className="w-full h-full" />
        </div>
      );
  }
}

async function TechnicalDetailContent({ params }: TechPageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const data = getTechnologyPageData(decodedSlug) ?? getTechnologyPageData(slug);

  if (!data) {
    notFound();
  }

  return <ExpandedDetailView data={data} heroVisual={getTechCanvas(data.slug)} />;
}
