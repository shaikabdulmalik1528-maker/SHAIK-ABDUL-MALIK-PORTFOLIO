import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";

const project = getProjectBySlug("signease-ai");

export const metadata: Metadata = {
  title: "SignEase AI | Shaik Abdul Malik",
  description:
    "Computer Vision & Sign Language Learning platform built with Python, OpenCV, MediaPipe, Scikit-learn, FastAPI, and SQLite.",
};

export default function SignEasePage() {
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}

