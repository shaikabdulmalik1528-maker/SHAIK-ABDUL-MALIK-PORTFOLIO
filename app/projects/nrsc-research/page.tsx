import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";

const project = getProjectBySlug("nrsc-research");

export const metadata: Metadata = {
  title: "SMAP VOD Downscaling Research (NRSC / ISRO) | Shaik Abdul Malik",
  description:
    "Machine Learning-Based Downscaling of SMAP Vegetation Optical Depth ~9 km to 1 km Using NISAR SAR and MODIS Vegetation Parameters across the Indo-Gangetic Plains.",
};

export default function NrscResearchPage() {
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}

