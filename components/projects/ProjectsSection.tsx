"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { PROJECTS, ProjectItem } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative overflow-hidden py-20 sm:py-28"
    >
      {/* Subtle scroll-driven ambient crimson parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: parallaxY }}
        className="pointer-events-none absolute left-1/2 top-24 h-[460px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,30,45,0.1)_0%,rgba(91,7,18,0.05)_48%,transparent_72%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="SELECTED WORK / 2026–2027"
          title="ENGINEERED INTELLIGENCE."
          description="A selection of AI systems, machine learning applications, and research-driven engineering projects."
        />

        {/* 2-col premium grid on tablet/desktop, 1-col mobile */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onQuickInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
