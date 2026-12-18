"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, MapPin, ShieldCheck, GraduationCap } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GlassCard } from "@/components/ui/GlassCard";

interface ProfileCardProps {
  hasPortrait: boolean;
}

export function ProfileCard({ hasPortrait }: ProfileCardProps) {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    parallaxX: 0,
    parallaxY: 0,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-y * 8).toFixed(2)),
      rotateY: Number((x * 8).toFixed(2)),
      parallaxX: Number((x * 5).toFixed(2)),
      parallaxY: Number((y * 5).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, parallaxX: 0, parallaxY: 0 });
  };

  return (
    <div
      className="relative"
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
        }
        transition={{ type: "spring", stiffness: 220, damping: 24 }}
        className="relative"
      >
        {/* Soft crimson ambient glow behind card */}
        <div
          aria-hidden="true"
          className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-[#FF1E2D]/20 via-transparent to-[#5B0712]/30 blur-xl"
        />

        <GlassCard className="group relative border-[#FF1E2D]/25 p-6 sm:p-7">
          {/* Futuristic ID header */}
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#34d399] shadow-[0_0_10px_#34d399]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B8AEB0]">
                AI ENGINEER DOSSIER
              </span>
            </div>
            <span className="rounded-md border border-[#FF1E2D]/35 bg-[#FF1E2D]/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF4D61]">
              CLASS OF 2027
            </span>
          </div>

          {/* Complete Original Full-Body Portrait Frame (3:4) */}
          <div className="relative mx-auto mb-6 flex aspect-[3/4] w-full max-w-[400px] items-center justify-center overflow-hidden rounded-2xl border border-[#FF1E2D]/30 bg-[#080303] bg-[radial-gradient(circle_at_center,rgba(91,7,18,0.28)_0%,#080303_75%)] shadow-[0_0_32px_rgba(255,30,45,0.16)] lg:max-w-full">
            {hasPortrait ? (
              <>
                <motion.div
                  animate={
                    prefersReduced
                      ? undefined
                      : { x: tilt.parallaxX, y: tilt.parallaxY }
                  }
                  transition={{ type: "spring", stiffness: 180, damping: 24 }}
                  className="relative h-full w-full p-1"
                >
                  <div className="relative h-full w-full overflow-hidden rounded-xl">
                    <Image
                      src="/images/malik-profile-full.jpg"
                      alt="Shaik Abdul Malik – AI/ML Engineer"
                      fill
                      quality={95}
                      className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 420px"
                    />
                  </div>
                </motion.div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-[#FF1E2D]/25 transition-colors duration-300 group-hover:ring-[#FF1E2D]/50"
                />
              </>
            ) : (
              <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                <div className="bg-obsidian-grid absolute inset-0 bg-[size:28px_28px] opacity-60" />
                <div className="relative mb-3 flex h-24 w-24 items-center justify-center rounded-full border border-[#FF1E2D]/50 bg-[#080303]/90 shadow-[0_0_40px_rgba(255,30,45,0.28)]">
                  <span className="font-display text-4xl tracking-widest text-white">
                    SAM
                  </span>
                </div>
                <p className="relative font-display text-2xl tracking-[0.12em] text-white">
                  {PROFILE.fullName}
                </p>
              </div>
            )}

            {/* Crimson corner accents (#FF1E2D) */}
            <span className="pointer-events-none absolute left-3 top-3 z-10 h-3.5 w-3.5 border-l-2 border-t-2 border-[#FF1E2D]/85" />
            <span className="pointer-events-none absolute right-3 top-3 z-10 h-3.5 w-3.5 border-r-2 border-t-2 border-[#FF1E2D]/85" />
            <span className="pointer-events-none absolute bottom-3 left-3 z-10 h-3.5 w-3.5 border-b-2 border-l-2 border-[#FF1E2D]/85" />
            <span className="pointer-events-none absolute bottom-3 right-3 z-10 h-3.5 w-3.5 border-b-2 border-r-2 border-[#FF1E2D]/85" />
          </div>

          {/* Role badges */}
          <div className="flex flex-wrap gap-2">
            {PROFILE.roles.map((role) => (
              <span
                key={role}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FF1E2D]/30 bg-[#FF1E2D]/12 px-3 py-1 text-xs font-medium text-white"
              >
                <Cpu className="h-3 w-3 text-[#FF4D61]" />
                {role}
              </span>
            ))}
          </div>

          {/* Quick identity metadata */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-xs">
            <div className="flex items-center gap-2 text-[#B8AEB0]">
              <GraduationCap className="h-4 w-4 shrink-0 text-[#FF4D61]" />
              <span>CGPA {PROFILE.education.cgpa}</span>
            </div>
            <div className="flex items-center gap-2 text-[#B8AEB0]">
              <MapPin className="h-4 w-4 shrink-0 text-[#FF4D61]" />
              <span>{PROFILE.education.location}</span>
            </div>
            <div className="col-span-2 flex items-center gap-2 text-[#B8AEB0]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#34d399]" />
              <span>NRSC (ISRO) • BSERC Def-Space • Infosys Springboard</span>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}
