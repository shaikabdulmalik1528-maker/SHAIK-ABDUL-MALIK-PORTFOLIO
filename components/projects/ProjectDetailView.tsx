import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  CheckCircle2,
  Layers,
  Cpu,
} from "lucide-react";
import { ProjectItem } from "@/data/projects";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { ProjectPreviewVisual } from "./ProjectPreviewVisual";
import { ResearchShowcase } from "@/components/research/ResearchShowcase";

interface ProjectDetailViewProps {
  project: ProjectItem;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  return (
    <main className="min-h-screen bg-[#0a0404] pb-24 pt-12 text-[#f5f5f5]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#120809]/80 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#9b9295] transition hover:border-[#ff1e2d]/40 hover:text-[#f5f5f5]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#ff1e2d]" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Header */}
        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#ff1e2d]">
            PROJECT {project.number} • {project.category}
          </p>
          <h1 className="mt-2 font-display text-4xl tracking-wider text-[#f5f5f5] sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#9b9295] sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveDemoUrl && (
              <GlowButton href={project.liveDemoUrl} external variant="primary">
                <span>Launch Live Demo</span>
                <ExternalLink className="h-4 w-4" />
              </GlowButton>
            )}
            {project.githubUrl && (
              <GlowButton href={project.githubUrl} external variant="secondary">
                <Github className="h-4 w-4" />
                <span>View GitHub Repository</span>
              </GlowButton>
            )}
          </div>
        </div>

        {/* Visual Showcase */}
        <div className="mt-10">
          <ProjectPreviewVisual theme={project.visualTheme} />
        </div>

        {/* Problem & Solution */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassCard className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff1e2d]">
              Problem Statement
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#9b9295] sm:text-base">
              {project.problemStatement}
            </p>
          </GlassCard>

          <GlassCard className="p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#34d399]">
              Engineered Solution
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#9b9295] sm:text-base">
              {project.solution}
            </p>
          </GlassCard>
        </div>

        {/* Architecture Overview */}
        <GlassCard className="mt-6 p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2.5">
            <Layers className="h-5 w-5 text-[#ff1e2d]" />
            <h2 className="font-display text-2xl tracking-wider text-[#f5f5f5] sm:text-3xl">
              SYSTEM ARCHITECTURE OVERVIEW
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.architectureOverview.map((node, idx) => (
              <div
                key={node.label}
                className="rounded-xl border border-white/10 bg-[#0a0404]/75 p-4"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff1e2d]">
                  Layer 0{idx + 1}
                </p>
                <h3 className="mt-1 text-base font-semibold text-[#f5f5f5]">
                  {node.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9b9295]">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Key Features & Tech Stack */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <GlassCard className="p-6">
            <h2 className="mb-4 font-display text-2xl tracking-wider text-[#f5f5f5]">
              KEY CAPABILITIES
            </h2>
            <ul className="space-y-2.5">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-sm text-[#9b9295]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34d399]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard className="p-6">
            <div className="mb-4 flex items-center gap-2">
              <Cpu className="h-5 w-5 text-[#ff1e2d]" />
              <h2 className="font-display text-2xl tracking-wider text-[#f5f5f5]">
                TECHNOLOGY STACK
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#f5f5f5]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Include full interactive scientific pipeline & resolution explorer on NRSC page */}
      {project.slug === "nrsc-research" && (
        <div className="mt-8">
          <ResearchShowcase standalonePage />
        </div>
      )}
    </main>
  );
}

