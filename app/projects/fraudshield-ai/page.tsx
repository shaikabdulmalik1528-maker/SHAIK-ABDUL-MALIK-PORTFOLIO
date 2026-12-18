import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/data/projects";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";

const project = getProjectBySlug("fraudshield-ai");

export const metadata: Metadata = {
  title: "FraudShield AI | Shaik Abdul Malik",
  description:
    "AI-Powered Fraud Detection System combining XGBoost, LightGBM, Isolation Forest, SHAP explainability, Redis, FastAPI, and React.",
};

export default function FraudShieldPage() {
  if (!project) notFound();
  return <ProjectDetailView project={project} />;
}

