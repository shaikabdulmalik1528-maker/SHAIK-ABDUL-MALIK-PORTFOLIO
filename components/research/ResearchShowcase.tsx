"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Satellite,
  ArrowDown,
  ArrowRight,
  Layers,
  Code2,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { EASE_CINEMATIC } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "SMAP Reference Data",
    detail: "Coarse ~9 km Vegetation Optical Depth baseline observations.",
  },
  {
    step: "02",
    title: "NISAR SAR + MODIS Parameters",
    detail: "Finer-resolution SAR backscatter and optical vegetation indices.",
  },
  {
    step: "03",
    title: "Geospatial Alignment",
    detail: "Python reprojection, grid matching, and quality masking.",
  },
  {
    step: "04",
    title: "Machine Learning",
    detail: "Cross-scale feature modeling across multi-sensor predictors.",
  },
  {
    step: "05",
    title: "1 km VOD Prediction",
    detail: "Downscaled spatial estimation targeting 1 km resolution.",
  },
  {
    step: "06",
    title: "Spatial Validation",
    detail: "Evaluating spatial consistency and data-quality constraints.",
  },
];

interface ResearchShowcaseProps {
  standalonePage?: boolean;
}

export function ResearchShowcase({
  standalonePage = false,
}: ResearchShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const [resolutionMode, setResolutionMode] = useState<"9km" | "1km">("1km");

  return (
    <section id="research" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {!standalonePage && (
          <SectionHeading
            eyebrow="05 / NRSC • ISRO Research"
            title="SCIENTIFIC MACHINE LEARNING"
            accentNote="Indo-Gangetic Plains"
            description="Machine Learning-Based Downscaling of SMAP VOD ~9 km to 1 km Using NISAR SAR and MODIS Vegetation Parameters."
          />
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Scientific Workflow Pipeline */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
            className="lg:col-span-7"
          >
            <GlassCard className="h-full border-[#ff1e2d]/25 p-6 sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#ff1e2d]/35 bg-[#ff1e2d]/10 text-[#ff1e2d]">
                    <Satellite className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff1e2d]">
                      Scientific Workflow
                    </p>
                    <h3 className="font-display text-2xl tracking-wider text-[#f5f5f5]">
                      MULTI-SENSOR DOWNSCALING PIPELINE
                    </h3>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-[#9b9295]">
                  15 Sep – 15 Dec 2026
                </span>
              </div>

              <div className="space-y-3">
                {WORKFLOW_STEPS.map((item, idx) => (
                  <React.Fragment key={item.step}>
                    <div className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#0a0404]/75 p-3.5 transition hover:border-[#ff1e2d]/35">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#ff1e2d]/40 bg-[#ff1e2d]/15 font-display text-base tracking-wider text-[#ff1e2d]">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#f5f5f5]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#9b9295]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    {idx < WORKFLOW_STEPS.length - 1 && (
                      <div className="flex justify-center">
                        <ArrowDown
                          aria-hidden="true"
                          className="h-4 w-4 text-[#ff1e2d]/70"
                        />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Right: Interactive 9 km vs 1 km Spatial Resolution Explorer + Python Workflow */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_CINEMATIC }}
            className="flex flex-col gap-6 lg:col-span-5"
          >
            <GlassCard className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#ff1e2d]" />
                  <h3 className="font-display text-2xl tracking-wider text-[#f5f5f5]">
                    SPATIAL RESOLUTION EXPLORER
                  </h3>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#9b9295]">
                Conceptual schematic illustrating how coarse ~9 km SMAP pixel
                footprints subdivide into 1 km grid cells when fused with finer
                SAR and optical predictors (schematic view — not fabricated
                mission raster outputs).
              </p>

              {/* Toggle buttons */}
              <div className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-[#0a0404] p-1">
                <button
                  type="button"
                  onClick={() => setResolutionMode("9km")}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    resolutionMode === "9km"
                      ? "bg-[#ff1e2d] text-[#f5f5f5]"
                      : "text-[#9b9295] hover:text-[#f5f5f5]"
                  }`}
                >
                  SMAP ~9 km Grid
                </button>
                <button
                  type="button"
                  onClick={() => setResolutionMode("1km")}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    resolutionMode === "1km"
                      ? "bg-[#ff1e2d] text-[#f5f5f5]"
                      : "text-[#9b9295] hover:text-[#f5f5f5]"
                  }`}
                >
                  Downscaled 1 km Grid
                </button>
              </div>

              {/* Raster Schematic Viewer */}
              <div className="mt-4 rounded-xl border border-white/10 bg-[#0a0404]/90 p-4">
                <div className="mb-2 flex items-center justify-between text-[11px] text-[#9b9295]">
                  <span>Region: Indo-Gangetic Plains</span>
                  <span className="text-[#34d399]">
                    {resolutionMode === "9km"
                      ? "Coarse Footprint (~9 km)"
                      : "Target Resolution (1 km)"}
                  </span>
                </div>

                {resolutionMode === "9km" ? (
                  <div className="grid aspect-square w-full grid-cols-3 gap-1.5 rounded-lg border border-white/10 p-2">
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-center rounded bg-[#b51220]/35 text-[10px] text-[#f5f5f5]/70"
                      >
                        ~9 km
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid aspect-square w-full grid-cols-9 gap-0.5 rounded-lg border border-[#ff1e2d]/40 p-2">
                    {Array.from({ length: 81 }).map((_, idx) => (
                      <div
                        key={idx}
                        className={
                          idx % 5 === 0
                            ? "rounded-[2px] bg-[#34d399]/55"
                            : idx % 2 === 0
                            ? "rounded-[2px] bg-[#ff1e2d]/50"
                            : "rounded-[2px] bg-[#b51220]/40"
                        }
                      />
                    ))}
                  </div>
                )}

                <p className="mt-2.5 text-[11px] text-[#6d6467]">
                  Geospatial raster viewer placeholder — supply original
                  GeoTIFF/PNG previews inside{" "}
                  <span className="text-[#9b9295]">public/images/projects/</span>{" "}
                  when cleared for release.
                </p>
              </div>
            </GlassCard>

            {/* Python Geospatial Workflow */}
            <GlassCard className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <Code2 className="h-4 w-4 text-[#ff1e2d]" />
                <h3 className="font-display text-xl tracking-wider text-[#f5f5f5]">
                  PYTHON PREPROCESSING & VALIDATION
                </h3>
              </div>

              <ul className="space-y-2 text-xs leading-relaxed text-[#9b9295]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34d399]" />
                  <span>
                    CRS harmonization & spatial alignment between SMAP VOD, NISAR
                    SAR, and MODIS vegetation layers
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34d399]" />
                  <span>
                    Data-quality constraint filtering & missing-pixel handling
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#34d399]" />
                  <span>
                    Scientific evaluation & spatial validation of downscaled
                    outputs
                  </span>
                </li>
              </ul>

              {!standalonePage && (
                <div className="mt-5 border-t border-white/10 pt-4">
                  <Link
                    href="/projects/nrsc-research"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff1e2d] transition hover:text-[#f5f5f5]"
                  >
                    <span>Open Full Scientific Case Study</span>
                    <ArrowRight className="h-4 w-4" />
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

