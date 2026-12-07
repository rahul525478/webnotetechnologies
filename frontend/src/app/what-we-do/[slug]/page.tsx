import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Services3DCanvas } from "@/components/canvas3d/Services3DCanvas";
import { MobileApp3DCanvas } from "@/components/canvas3d/MobileApp3DCanvas";
import { DigitalMarketing3DCanvas } from "@/components/canvas3d/DigitalMarketing3DCanvas";
import { SeoServices3DCanvas } from "@/components/canvas3d/SeoServices3DCanvas";
import { AiAutomation3DCanvas } from "@/components/canvas3d/AiAutomation3DCanvas";
import { CustomSoftware3DCanvas } from "@/components/canvas3d/CustomSoftware3DCanvas";
import { CloudMaintenance3DCanvas } from "@/components/canvas3d/CloudMaintenance3DCanvas";
import { UiUxQa3DCanvas } from "@/components/canvas3d/UiUxQa3DCanvas";
import { CreativeMedia3DCanvas } from "@/components/canvas3d/CreativeMedia3DCanvas";
import { CustomWeb3DCanvas } from "@/components/canvas3d/CustomWeb3DCanvas";
import { CmsPlatform3DCanvas } from "@/components/canvas3d/CmsPlatform3DCanvas";
import { Ecommerce3DCanvas } from "@/components/canvas3d/Ecommerce3DCanvas";
import { WebContent3DCanvas } from "@/components/canvas3d/WebContent3DCanvas";
import { WebMaintenance3DCanvas } from "@/components/canvas3d/WebMaintenance3DCanvas";
import { getAllServiceSlugs, getServicePageData } from "@/data/expandedPages";
import { ExpandedDetailView } from "@/components/pages/ExpandedDetailView";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const data = getServicePageData(decodedSlug) ?? getServicePageData(slug);
  if (!data) return { title: "Service Not Found" };
  return {
    title: `${data.title} | WebNote Technologies`,
    description: data.heroSummary,
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<div className="min-h-[75vh] noomo-canvas" />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

function getServiceCanvas(slug: string) {
  switch (slug) {
    case "mobile-app-development":
    case "ios-app-development":
    case "android-app-development":
    case "flutter-react-native":
      return <MobileApp3DCanvas className="w-full h-full" />;
    case "custom-web-development":
      return <CustomWeb3DCanvas className="w-full h-full" />;
    case "content-management-systems":
      return <CmsPlatform3DCanvas className="w-full h-full" />;
    case "ecommerce-solutions":
      return <Ecommerce3DCanvas className="w-full h-full" />;
    case "website-content-development":
      return <WebContent3DCanvas className="w-full h-full" />;
    case "website-maintenance":
      return <WebMaintenance3DCanvas className="w-full h-full" />;
    case "digital-marketing":
    case "paid-social-cro":
      return <DigitalMarketing3DCanvas className="w-full h-full" />;
    case "seo-services":
    case "aeo-geo-authority":
      return <SeoServices3DCanvas className="w-full h-full" />;
    case "ai-automation":
      return <AiAutomation3DCanvas className="w-full h-full" />;
    case "custom-software-saas":
    case "full-stack-development":
    case "enterprise-api-crm":
      return <CustomSoftware3DCanvas className="w-full h-full" />;
    case "cloud-hosting-maintenance":
      return <CloudMaintenance3DCanvas className="w-full h-full" />;
    case "ui-ux-design-qa":
    case "figma-mobile-prototyping":
    case "wireframing-prototyping":
    case "automated-qa-testing":
      return <UiUxQa3DCanvas className="w-full h-full" />;
    case "creative-media":
    case "graphic-design-branding":
    case "motion-video-editing":
      return <CreativeMedia3DCanvas className="w-full h-full" />;
    default:
      return <Services3DCanvas className="w-full h-full" />;
  }
}

async function ServiceDetailContent({ params }: ServicePageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const data = getServicePageData(decodedSlug) ?? getServicePageData(slug);

  if (!data) {
    notFound();
  }

  return <ExpandedDetailView data={data} heroVisual={getServiceCanvas(data.slug)} />;
}
