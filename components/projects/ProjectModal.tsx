"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  ArrowUpRight,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { ProjectItem } from "@/data/projects";
import { GlowButton } from "@/components/ui/GlowButton";
import { ProjectPreviewVisual } from "./ProjectPreviewVisual";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-surface relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#ff1e2d]/30 p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 rounded-lg border border-white/10 bg-white/[0.04] p-2 text-[#9b9295] transition hover:text-[#f5f5f5]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#ff1e2d]">
                PROJECT {project.number} • {project.category}
              </p>
              <h3
                id="project-modal-title"
                className="mt-1 font-display text-3xl tracking-wider text-[#f5f5f5] sm:text-4xl"
              >
                {project.title}
              </h3>
            </div>

            <div className="mt-5">
              <ProjectPreviewVisual theme={project.visualTheme} />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#0a0404]/70 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff1e2d]">
                  Problem Statement
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9b9295]">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#0a0404]/70 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#34d399]">
                  Solution
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9b9295]">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Key features */}
            <div className="mt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f5f5f5]">
                Key Features
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-[#9b9295]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34d399]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Architecture Overview */}
            <div className="mt-6">
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f5f5f5]">
                <Layers className="h-4 w-4 text-[#ff1e2d]" />
                <span>Architecture Overview</span>
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.architectureOverview.map((node) => (
                  <div
                    key={node.label}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-3"
                  >
                    <p className="text-xs font-semibold text-[#f5f5f5]">
                      {node.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#9b9295]">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f5f5f5]">
                Technology Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#f5f5f5]/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff1e2d] to-[#b51220] px-5 py-2.5 text-sm font-medium text-[#f5f5f5] shadow-[0_0_24px_rgba(255,30,45,0.3)] transition hover:brightness-110"
              >
                <span>Open Full Project Page</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              {project.liveDemoUrl && (
                <GlowButton
                  href={project.liveDemoUrl}
                  external
                  variant="secondary"
                  className="py-2.5"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </GlowButton>
              )}

              {project.githubUrl && (
                <GlowButton
                  href={project.githubUrl}
                  external
                  variant="ghost"
                  className="py-2.5"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </GlowButton>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

