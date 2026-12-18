"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ExternalLink, Github, Maximize2 } from "lucide-react";
import { ProjectItem } from "@/data/projects";
import { EASE_CINEMATIC } from "@/lib/motion";
import { Magnetic } from "@/components/ui/Magnetic";
import { ProjectPreviewVisual } from "./ProjectPreviewVisual";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onQuickInspect: (project: ProjectItem) => void;
}

export function ProjectCard({
  project,
  index,
  onQuickInspect,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // MotionValues drive 60fps 3D tilt & spotlight gradient with zero React re-renders
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(-999);
  const spotY = useMotionValue(-999);
  const spotOpacity = useMotionValue(0);

  const springConfig = { stiffness: 210, damping: 24, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-5, 5]);
  const visualShiftX = useTransform(smoothX, [0, 1], [-4, 4]);
  const visualShiftY = useTransform(smoothY, [0, 1], [-4, 4]);

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, rgba(255, 30, 45, 0.16), transparent 65%)`;
  const borderGlowBg = useMotionTemplate`radial-gradient(320px circle at ${spotX}px ${spotY}px, rgba(255, 30, 45, 0.55), transparent 60%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseX.set(px / rect.width);
    mouseY.set(py / rect.height);
    spotX.set(px);
    spotY.set(py);
    spotOpacity.set(1);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    spotOpacity.set(0);
  };

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.08,
        ease: EASE_CINEMATIC,
      }}
      style={{ perspective: 1200 }}
      className="group flex h-full"
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        whileHover={prefersReduced ? undefined : { y: -6 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="glass-surface relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#080303]/85 p-6 shadow-[0_18px_48px_rgba(0,0,0,0.65)] transition-colors duration-300 group-hover:border-[#FF1E2D]/45 group-hover:shadow-[0_24px_60px_rgba(255,30,45,0.12)] sm:p-7"
      >
        {/* Mouse-following crimson spotlight */}
        {!prefersReduced && (
          <>
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
              style={{ background: spotlightBg, opacity: spotOpacity }}
            />
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 hidden rounded-2xl p-[1px] lg:block"
              style={{
                background: borderGlowBg,
                opacity: spotOpacity,
                WebkitMask:
                  "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                WebkitMaskComposite: "xor",
                maskComposite: "exclude",
              }}
            />
          </>
        )}

        <div className="relative z-10">
          {/* 1. Project Number & Quick View */}
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="font-display text-xl tracking-[0.18em] text-[#FF1E2D]">
              PROJECT {project.number}
            </span>
            <button
              type="button"
              onClick={() => onQuickInspect(project)}
              aria-label={`View details for ${project.title}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-[#B8AEB0] transition hover:border-[#FF1E2D]/45 hover:text-white"
            >
              <Maximize2 className="h-3 w-3 text-[#FF1E2D]" />
              <span>Quick Preview</span>
            </button>
          </div>

          {/* 4. Relevant Project Visual with subtle depth parallax */}
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { x: visualShiftX, y: visualShiftY }
            }
            className="overflow-hidden rounded-xl"
          >
            <ProjectPreviewVisual theme={project.visualTheme} compact />
          </motion.div>

          {/* 2 & 3. Project Title & Short Professional Description */}
          <div className="mt-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF4D61]">
              {project.category}
            </p>
            <h3 className="mt-1.5 font-display text-2xl leading-[1.05] tracking-wide text-white sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B8AEB0]">
              {project.cardDescription}
            </p>
          </div>

          {/* 5. Technology / Research Badges */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.cardBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#B8AEB0] transition-colors group-hover:border-[#FF1E2D]/25 group-hover:text-white"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* 6, 7, 8. Clear Action Hierarchy */}
        <div className="relative z-10 mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            {project.liveDemoUrl && (
              <Magnetic strength={0.18} className="w-full sm:w-auto">
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} Live Demo`}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#FF1E2D] to-[#5B0712] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white shadow-[0_0_20px_rgba(255,30,45,0.28)] transition hover:brightness-110 sm:w-auto"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </Magnetic>
            )}

            {project.githubUrl && (
              <Magnetic strength={0.18} className="w-full sm:w-auto">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-white transition hover:border-[#FF1E2D]/50 hover:bg-[#FF1E2D]/12 sm:w-auto"
                >
                  <Github className="h-3.5 w-3.5 text-[#FF4D61]" />
                  <span>GitHub</span>
                </a>
              </Magnetic>
            )}
          </div>

          <Magnetic strength={0.16} className="w-full sm:w-auto">
            <Link
              href={`/projects/${project.slug}`}
              className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] transition sm:w-auto ${
                !project.liveDemoUrl && !project.githubUrl
                  ? "bg-gradient-to-r from-[#FF1E2D] to-[#5B0712] text-white shadow-[0_0_20px_rgba(255,30,45,0.28)] hover:brightness-110"
                  : "border border-white/12 bg-transparent text-[#B8AEB0] hover:border-[#FF1E2D]/45 hover:text-white"
              }`}
            >
              <span>{project.ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#FF4D61]" />
            </Link>
          </Magnetic>
        </div>
      </motion.div>
    </motion.article>
  );
}
