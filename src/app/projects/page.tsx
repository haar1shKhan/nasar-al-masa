import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PageHeader from "@/components/ui/PageHeader";
import ProjectsBrowser from "@/components/projects/ProjectsBrowser";
import ClosingCTA from "@/components/sections/ClosingCTA";
import { projects } from "@/data/projects";

export const metadata: Metadata = pageMetadata({
  title: "Elevator and HVAC Projects in the UAE",
  description:
    "Lift installations in Fujairah, Siji, Dibba and Dubai, with GAMI cooling equipment references in towers, hospitals and schools across the UAE.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Lifts installed, and cooling in service."
        intro="The elevator projects were supplied and installed by Nasar Al Masa in Fujairah and Dubai. The HVAC entries are manufacturer references: buildings in the UAE that run on GAMI equipment, the range Nasar Al Masa supplies and installs."
      />
      <ProjectsBrowser projects={projects} />
      <ClosingCTA />
    </>
  );
}
