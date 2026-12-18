"use client";

import React from "react";
import { ProjectItem } from "@/data/projects";

interface ProjectPreviewVisualProps {
  theme: ProjectItem["visualTheme"];
  compact?: boolean;
}

export function ProjectPreviewVisual({
  theme,
  compact = false,
}: ProjectPreviewVisualProps) {
  const heightClass = compact ? "h-56 sm:h-64" : "h-64 sm:h-72";

  if (theme === "fraudshield") {
    return (
      <div
        role="img"
        aria-label="FraudShield AI dark cybersecurity analytics schematic showing transaction ingestion, ensemble scoring, and SHAP explainability"
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#FF1E2D]/30 bg-gradient-to-br from-[#180508] via-[#0d0405] to-[#080303] p-5`}
      >
        <div className="bg-obsidian-grid absolute inset-0 bg-[size:22px_22px] opacity-60 transition-transform duration-700 ease-out group-hover:scale-105" />
        <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(255,30,45,0.24),transparent_70%)] blur-xl" />

        <div className="relative z-10 flex h-full flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF4D61]">
            <span>CYBERSECURITY RISK ENGINE</span>
            <span className="rounded-md border border-[#FF1E2D]/40 bg-[#5B0712]/45 px-2.5 py-0.5 text-white">
              SHAP + ISOLATION
            </span>
          </div>

          {/* Anomaly waveform & transaction node flow */}
          <div className="rounded-xl border border-white/10 bg-[#080303]/85 p-3">
            <svg
              viewBox="0 0 320 56"
              className="h-12 w-full"
              aria-hidden="true"
            >
              <path
                d="M0 38 L34 38 L52 32 L72 42 L94 36 L118 14 L136 44 L160 36 L192 38 L216 20 L236 40 L268 35 L320 36"
                fill="none"
                stroke="#FF1E2D"
                strokeWidth="1.8"
                strokeOpacity="0.85"
              />
              <circle cx="118" cy="14" r="3.5" fill="#FF4D61" />
              <circle cx="216" cy="20" r="3" fill="#FF1E2D" />
            </svg>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: "FastAPI", sub: "Inference" },
              { label: "XGB + LGBM", sub: "Ensemble" },
              { label: "SHAP", sub: "Attribution" },
            ].map((node) => (
              <div
                key={node.label}
                className="rounded-lg border border-white/10 bg-[#080303]/85 px-2.5 py-2 text-center"
              >
                <p className="text-[11px] font-semibold text-white">
                  {node.label}
                </p>
                <p className="text-[10px] text-[#B8AEB0]">{node.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (theme === "signease") {
    return (
      <div
        role="img"
        aria-label="SignEase AI computer vision schematic illustrating MediaPipe 21-point hand landmark detection and gesture classification"
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#FF1E2D]/25 bg-gradient-to-br from-[#140619] via-[#0e0508] to-[#080303] p-5`}
      >
        <div className="bg-obsidian-grid absolute inset-0 bg-[size:22px_22px] opacity-55 transition-transform duration-700 ease-out group-hover:scale-105" />
        <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.22),transparent_70%)] blur-xl" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,30,45,0.2),transparent_70%)] blur-xl" />

        <div className="relative z-10 flex h-full items-center justify-between gap-4 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          {/* Framed CV hand landmark reticle */}
          <div className="relative flex h-full w-40 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#080303]/80 p-2">
            <span className="pointer-events-none absolute left-2 top-2 h-2.5 w-2.5 border-l border-t border-[#FF1E2D]" />
            <span className="pointer-events-none absolute right-2 top-2 h-2.5 w-2.5 border-r border-t border-[#FF1E2D]" />
            <span className="pointer-events-none absolute bottom-2 left-2 h-2.5 w-2.5 border-b border-l border-[#FF1E2D]" />
            <span className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 border-b border-r border-[#FF1E2D]" />

            <svg
              viewBox="0 0 140 120"
              className="h-full w-full"
              aria-hidden="true"
            >
              <g
                stroke="#a78bfa"
                strokeWidth="1.5"
                strokeOpacity="0.78"
                fill="none"
              >
                <path d="M52 102 L48 76 L34 62 L24 52" />
                <path d="M58 102 L58 64 L56 36 L55 20" />
                <path d="M68 102 L70 60 L72 28 L73 14" />
                <path d="M78 102 L82 64 L88 36 L91 22" />
                <path d="M86 102 L94 72 L104 52 L110 40" />
                <path d="M48 76 L58 64 L70 60 L82 64 L94 72" />
              </g>
              {[
                [52, 102],
                [48, 76],
                [34, 62],
                [24, 52],
                [58, 64],
                [56, 36],
                [55, 20],
                [70, 60],
                [72, 28],
                [73, 14],
                [82, 64],
                [88, 36],
                [91, 22],
                [94, 72],
                [104, 52],
                [110, 40],
              ].map(([cx, cy], i) => (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="2.8"
                  fill={i % 2 === 0 ? "#FF1E2D" : "#c4b5fd"}
                />
              ))}
            </svg>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-2.5">
            <span className="text-right text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF4D61]">
              COMPUTER VISION LAB
            </span>
            <div className="space-y-1.5">
              {[
                "OpenCV Frame Pipeline",
                "MediaPipe 21-Pt Landmarks",
                "Scikit-learn Assessment",
              ].map((step) => (
                <div
                  key={step}
                  className="rounded-lg border border-white/10 bg-[#080303]/85 px-3 py-2 text-[11px] text-white/90"
                >
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme === "halluciguard") {
    return (
      <div
        role="img"
        aria-label="HalluciGuard AI verification dashboard schematic comparing prompting strategies for factual consistency"
        className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#FF1E2D]/25 bg-gradient-to-br from-[#150618] via-[#0e0508] to-[#080303] p-5`}
      >
        <div className="bg-obsidian-grid absolute inset-0 bg-[size:22px_22px] opacity-55 transition-transform duration-700 ease-out group-hover:scale-105" />
        <div className="pointer-events-none absolute -right-12 top-0 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.2),transparent_70%)] blur-xl" />

        <div className="relative z-10 flex h-full flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.02]">
          <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF4D61]">
            <span>FACTUAL VERIFICATION LAB</span>
            <span className="rounded-md border border-[#FF1E2D]/35 bg-[#5B0712]/40 px-2.5 py-0.5 text-white">
              GEMINI API
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {["Zero-Shot", "Few-Shot", "Chain-of-Thought", "Role-Based"].map(
              (strategy) => (
                <div
                  key={strategy}
                  className="rounded-xl border border-white/10 bg-[#080303]/85 px-3 py-2.5"
                >
                  <p className="text-xs font-medium text-white">{strategy}</p>
                  <p className="mt-0.5 text-[10px] text-[#B8AEB0]">
                    Prompt Evaluation
                  </p>
                </div>
              )
            )}
          </div>

          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080303]/80 px-3.5 py-2 text-[10px] text-[#B8AEB0]">
            <span>Django + Pandas Analysis</span>
            <span className="text-white">OpenPyXL Export</span>
          </div>
        </div>
      </div>
    );
  }

  // NRSC Earth Observation & Geospatial Downscaling visual
  return (
    <div
      role="img"
      aria-label="NRSC ISRO satellite remote sensing schematic showing spatial downscaling from ~9 km SMAP VOD to 1 km using NISAR SAR and MODIS vegetation parameters"
      className={`relative ${heightClass} w-full overflow-hidden rounded-xl border border-[#FF1E2D]/30 bg-gradient-to-br from-[#170508] via-[#0d0507] to-[#080303] p-5`}
    >
      <div className="bg-obsidian-grid absolute inset-0 bg-[size:20px_20px] opacity-60 transition-transform duration-700 ease-out group-hover:scale-105" />
      <div className="pointer-events-none absolute -bottom-12 -right-12 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(255,30,45,0.22),transparent_70%)] blur-xl" />

      {/* Subtle orbital arc */}
      <svg
        viewBox="0 0 360 120"
        className="pointer-events-none absolute inset-x-0 top-6 h-24 w-full opacity-35"
        aria-hidden="true"
      >
        <path
          d="M-10 95 Q 180 -10 370 75"
          fill="none"
          stroke="#FF1E2D"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      </svg>

      <div className="relative z-10 flex h-full flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.02]">
        <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF4D61]">
          <span>EARTH OBSERVATION • NRSC / ISRO</span>
          <span className="text-[#34d399]">~9 KM → 1 KM</span>
        </div>

        <div className="flex items-center justify-center gap-5">
          <div className="text-center">
            <div className="grid h-20 w-20 grid-cols-2 gap-1 rounded-xl border border-white/20 bg-[#080303]/85 p-2">
              <span className="rounded-sm bg-[#5B0712]/70" />
              <span className="rounded-sm bg-[#FF1E2D]/40" />
              <span className="rounded-sm bg-[#FF1E2D]/50" />
              <span className="rounded-sm bg-[#5B0712]/80" />
            </div>
            <p className="mt-1.5 text-[10px] text-[#B8AEB0]">SMAP ~9 km</p>
          </div>

          <span className="font-display text-xl tracking-widest text-[#FF1E2D]">
            ML →
          </span>

          <div className="text-center">
            <div className="grid h-20 w-20 grid-cols-4 gap-0.5 rounded-xl border border-[#FF1E2D]/50 bg-[#080303]/85 p-2">
              {Array.from({ length: 16 }).map((_, idx) => (
                <span
                  key={idx}
                  className={
                    idx % 3 === 0
                      ? "rounded-[2px] bg-[#34d399]/65"
                      : "rounded-[2px] bg-[#FF1E2D]/55"
                  }
                />
              ))}
            </div>
            <p className="mt-1.5 text-[10px] text-white">Target 1 km</p>
          </div>
        </div>

        <div className="text-center text-[10px] text-[#B8AEB0]">
          NISAR SAR + MODIS Vegetation Parameters • Spatial Validation
        </div>
      </div>
    </div>
  );
}
