"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { PROFILE } from "@/data/profile";

interface HeroPortrait3DProps {
  heroImageAvailable: boolean;
  fallbackPortraitAvailable: boolean;
}

export function HeroPortrait3D({
  heroImageAvailable,
  fallbackPortraitAvailable,
}: HeroPortrait3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [pointerTilt, setPointerTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    lightX: 50,
    lightY: 35,
  });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const scrollGlow = useTransform(scrollYProgress, [0, 1], [0.85, 0.35]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerTilt({
      rotateX: Number((-ny * 10).toFixed(2)),
      rotateY: Number((nx * 10).toFixed(2)),
      lightX: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      lightY: Math.round(((e.clientY - rect.top) / rect.height) * 100),
    });
  };

  const handlePointerLeave = () => {
    setPointerTilt({
      rotateX: 0,
      rotateY: 0,
      lightX: 50,
      lightY: 35,
    });
  };

  const imageSrc = heroImageAvailable
    ? "/images/malik-character-main.jpg"
    : fallbackPortraitAvailable
    ? "/images/malik-profile-full.jpg"
    : null;

  return (
    <motion.div
      ref={containerRef}
      style={
        prefersReduced
          ? undefined
          : { y: scrollY, scale: scrollScale }
      }
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto w-full max-w-[420px] lg:max-w-[460px]"
    >
      {/* Ambient crimson radial aura */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { opacity: scrollGlow }}
        className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[radial-gradient(circle_at_55%_35%,rgba(255,36,56,0.28),rgba(91,7,18,0.16)_48%,transparent_75%)] blur-2xl"
      />

      {/* Subtle floating orbit ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[2rem] border border-[#FF2438]/20"
      />

      {/* 3D Interactive Frame */}
      <div style={{ perspective: 1200 }}>
        <motion.div
          animate={
            prefersReduced
              ? undefined
              : {
                  rotateX: pointerTilt.rotateX,
                  rotateY: pointerTilt.rotateY,
                  y: [0, -6, 0],
                }
          }
          transition={{
            rotateX: { type: "spring", stiffness: 180, damping: 22 },
            rotateY: { type: "spring", stiffness: 180, damping: 22 },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
          }}
          className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#110707] shadow-[0_28px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(255,36,56,0.16)]"
        >
          {/* Responsive cursor light overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${pointerTilt.lightX}% ${pointerTilt.lightY}%, rgba(255, 77, 97, 0.22), transparent 58%)`,
            }}
          />

          {/* Crimson rim vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#080303] via-transparent to-[#5B0712]/25"
          />

          <div className="relative aspect-[3/4] w-full">
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={`${PROFILE.displayName} — ${PROFILE.professionalTitle}`}
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#110707] to-[#080303] p-8 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full border border-[#FF2438]/50 bg-[#080303] font-display text-4xl tracking-widest text-white">
                  SAM
                </div>
                <p className="mt-4 font-display text-2xl tracking-wider text-white">
                  {PROFILE.fullName}
                </p>
                <p className="mt-1 text-xs text-[#B8AEB0]">
                  Add portrait asset at public/images/malik-profile.jpg
                </p>
              </div>
            )}
          </div>

          {/* Floating bottom identity overlay */}
          <div className="absolute inset-x-4 bottom-4 z-30 rounded-2xl border border-white/15 bg-[#080303]/80 p-3.5 backdrop-blur-md">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF4D61]">
                  AI / ML • Research • Python
                </p>
                <p className="mt-0.5 font-display text-xl tracking-wider text-white">
                  {PROFILE.fullName}
                </p>
              </div>
              <span className="rounded-lg border border-[#FF2438]/40 bg-[#5B0712]/50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                B.Tech &apos;27
              </span>
            </div>
          </div>

          {/* HUD Corner Markers */}
          <span className="pointer-events-none absolute left-3.5 top-3.5 z-30 h-4 w-4 border-l-2 border-t-2 border-[#FF2438]/70" />
          <span className="pointer-events-none absolute right-3.5 top-3.5 z-30 h-4 w-4 border-r-2 border-t-2 border-[#FF2438]/70" />
        </motion.div>
      </div>
    </motion.div>
  );
}

