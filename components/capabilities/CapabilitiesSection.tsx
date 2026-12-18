"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BrainCircuit,
  Eye,
  Terminal,
  FlaskConical,
  Satellite,
  ShieldCheck,
} from "lucide-react";
import { EASE_CINEMATIC } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const CAPABILITIES = [
  {
    code: "01",
    title: "AI & Machine Learning",
    description:
      "Building machine learning systems, predictive models, and intelligent applications.",
    icon: BrainCircuit,
  },
  {
    code: "02",
    title: "Computer Vision",
    description:
      "Developing image processing, visual analysis, and computer vision solutions.",
    icon: Eye,
  },
  {
    code: "03",
    title: "Python Engineering",
    description:
      "Building data processing pipelines, APIs, automation systems, and AI backend services.",
    icon: Terminal,
  },
  {
    code: "04",
    title: "Applied AI Research",
    description:
      "Exploring research-driven machine learning approaches and scientific data applications.",
    icon: FlaskConical,
  },
  {
    code: "05",
    title: "Geospatial Machine Learning",
    description:
      "Working with satellite data, remote sensing, spatial analysis, and scientific ML.",
    icon: Satellite,
  },
  {
    code: "06",
    title: "Explainable AI",
    description:
      "Building interpretable ML systems and exploring model explanation techniques.",
    icon: ShieldCheck,
  },
];

export function CapabilitiesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="capabilities"
      aria-label="What I Build"
      className="relative py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engineering Focus / What I Build"
          title="APPLIED AI CAPABILITIES."
          accentNote="research to systems"
          description="Core engineering domains spanning predictive modeling, computer vision, scientific remote sensing, explainable AI, and Python backends."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.code}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: EASE_CINEMATIC,
                }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
              >
                <GlassCard className="h-full border-white/10 bg-[#0a0404]/75 p-6 transition-colors hover:border-[#ff1e2d]/40">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#ff1e2d]">
                      /{cap.code}
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#ff1e2d]/35 bg-[#ff1e2d]/12 text-[#ff4d61]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <h3 className="font-display text-2xl tracking-wider text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8AEB0]">
                    {cap.description}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

