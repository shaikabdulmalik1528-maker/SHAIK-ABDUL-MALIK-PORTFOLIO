"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Cpu, Layers, Orbit, Sparkles } from "lucide-react";

const STAGES = [
  {
    code: "01",
    label: "DATA STREAMS",
    title: "Multi-Source Signal Ingestion",
    detail:
      "Financial transaction velocities, media landmarks, prompt corpora, and multi-sensor satellite observations.",
    icon: Layers,
  },
  {
    code: "02",
    label: "NEURAL & ML CORES",
    title: "Modeling & Explainable Inference",
    detail:
      "Gradient boosting, anomaly isolation, landmark classifiers, LLM prompt evaluation, and spatial downscaling.",
    icon: Cpu,
  },
  {
    code: "03",
    label: "REAL-WORLD SYSTEMS",
    title: "Research to Deployed Intelligence",
    detail:
      "FastAPI, Django, Docker, and scientific Python workflows built for clarity, reproducibility, and impact.",
    icon: Orbit,
  },
];

export function ScrollNeuralExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const beamWidth = useTransform(scrollYProgress, [0.15, 0.85], ["12%", "100%"]);
  const glowOpacity = useTransform(scrollYProgress, [0.1, 0.5, 0.9], [0.25, 0.85, 0.35]);

  return (
    <section
      ref={containerRef}
      aria-label="Engineering Intelligence Pipeline"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#110707]/40 py-14 backdrop-blur-[2px] sm:py-16"
    >
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { opacity: glowOpacity }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,30,45,0.12),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#ff1e2d]">
              <Sparkles className="h-3.5 w-3.5" />
              From Research to Intelligent Systems
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-wider text-[#f5f5f5] sm:text-4xl">
              THE INTELLIGENCE PIPELINE
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#9b9295] sm:text-sm">
            From Machine Learning Research to Intelligent Real-World
            Applications — structured across signal ingestion, modeling, and
            deployment.
          </p>
        </div>

        {/* Scroll-linked energy rail */}
        <div className="mb-8 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <motion.div
            style={prefersReduced ? { width: "100%" } : { width: beamWidth }}
            className="h-full bg-gradient-to-r from-[#b51220] via-[#ff1e2d] to-[#34d399]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.code}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-surface group rounded-2xl p-5 transition-colors hover:border-[#ff1e2d]/35"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#ff1e2d]">
                    {stage.code} / {stage.label}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#ff1e2d]/25 bg-[#ff1e2d]/10 text-[#ff1e2d]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#f5f5f5]">
                  {stage.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9b9295]">
                  {stage.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

