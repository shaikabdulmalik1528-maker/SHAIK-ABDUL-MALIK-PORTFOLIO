"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Satellite,
  ShieldAlert,
  Briefcase,
  Award,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { EXPERIENCES } from "@/data/experience";
import { EASE_CINEMATIC } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

export function ExperienceTimeline() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 / Experience & Research"
          title="RESEARCH & INTERNSHIP TIMELINE"
          accentNote="verified trajectory"
          description="Applied machine learning research and engineering roles across satellite remote sensing, defense-space classification, AI/ML virtual training, and campus leadership."
        />

        <div className="relative max-w-3xl space-y-8 pl-6 before:absolute before:bottom-4 before:left-2.5 before:top-4 before:w-[2px] before:bg-gradient-to-b before:from-[#FF2438] before:via-[#5B0712]/70 before:to-transparent sm:pl-10 sm:before:left-4">
          {EXPERIENCES.map((exp, index) => {
            const isResearch = exp.id === "nrsc-isro";
            const Icon = isResearch
              ? Satellite
              : exp.id === "bserc-def-space"
              ? ShieldAlert
              : exp.type === "leadership"
              ? Award
              : Briefcase;

            return (
              <motion.article
                key={exp.id}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: EASE_CINEMATIC,
                }}
                className="relative"
              >
                {/* Timeline glowing marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-[#FF2438] bg-[#080303] shadow-[0_0_16px_rgba(255,36,56,0.65)] sm:-left-[34px] sm:h-6 sm:w-6"
                >
                  <span className="h-2 w-2 rounded-full bg-[#FF4D61]" />
                </span>

                <GlassCard
                  className={
                    isResearch
                      ? "relative overflow-hidden border-[#FF2438]/35 bg-gradient-to-br from-[#190609]/90 via-[#110707]/85 to-[#080303]/95 p-6 sm:p-8"
                      : "p-6 sm:p-7"
                  }
                >
                  {isResearch && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(255,36,56,0.16),transparent_70%)]"
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF2438]/35 bg-[#FF2438]/12 text-[#FF4D61]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF4D61]">
                            {exp.organization}
                          </p>
                          <h3 className="mt-1 font-display text-2xl tracking-wide text-white sm:text-3xl">
                            {exp.role}
                          </h3>
                        </div>
                      </div>

                      <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white/90">
                        {exp.period}
                      </span>
                    </div>

                    {exp.projectTitle && (
                      <div className="mt-5 rounded-xl border border-[#FF2438]/25 bg-[#080303]/75 p-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B8AEB0]">
                          Research Project
                        </p>
                        <p className="mt-1 text-sm font-medium text-white sm:text-base">
                          {exp.projectTitle}
                        </p>
                        {exp.description && (
                          <p className="mt-2 text-sm leading-relaxed text-[#B8AEB0]">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    )}

                    <ul className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {exp.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#B8AEB0]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34d399]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                      <div className="flex flex-wrap gap-2">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-[#B8AEB0]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {isResearch && (
                        <Link
                          href="/projects/nrsc-research"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF4D61] transition hover:text-white"
                        >
                          <span>Inspect Research Architecture</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  </div>
                </GlassCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
