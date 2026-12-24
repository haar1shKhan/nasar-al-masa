import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import HeroSection from "@/components/hero/HeroSection";
import Intro from "@/components/sections/Intro";
import ServicesPreview from "@/components/sections/ServicesPreview";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Capabilities from "@/components/sections/Capabilities";
import CatalogueTeaser from "@/components/sections/CatalogueTeaser";
import ClosingCTA from "@/components/sections/ClosingCTA";

export const metadata: Metadata = pageMetadata({
  title: "Elevators, Escalators & HVAC in Fujairah and UAE | Nasar Al Masa",
  absoluteTitle: true,
  description:
    "Nasar Al Masa supplies, installs and maintains elevators, escalators and HVAC systems in Fujairah, Dubai and across the UAE. FUJI Universal and GAMI equipment.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Intro />
      <ServicesPreview />
      <FeaturedProjects />
      <Capabilities />
      <CatalogueTeaser />
      <ClosingCTA />
    </>
  );
}
