import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";

const project = getProjectBySlug("halluciguard-ai");

export const metadata: Metadata = {
  title: "HalluciGuard AI | Shaik Abdul Malik",
  description:
    "Generative AI & Factual Consistency Research platform evaluating Zero-shot, Few-shot, Chain-of-Thought, and Role-based prompting.",
};

export default function HalluciGuardPage() {
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}

