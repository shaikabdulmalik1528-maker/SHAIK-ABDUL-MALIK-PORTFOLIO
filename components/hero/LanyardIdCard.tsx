"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface LanyardIdCardProps {
  portraitSrc?: string;
}

export function LanyardIdCard({
  portraitSrc = "/images/malik-character-main.jpg",
}: LanyardIdCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Pendulum spring physics driven by pointer interaction
  const swingDeg = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const smoothSwing = useSpring(swingDeg, {
    stiffness: 160,
    damping: 12,
    mass: 0.7,
  });
  const smoothTiltX = useSpring(tiltX, {
    stiffness: 180,
    damping: 18,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    swingDeg.set(nx * 14);
    tiltX.set(-ny * 10);
  };

  const handlePointerLeave = () => {
    swingDeg.set(0);
    tiltX.set(0);
  };

  return (
    <div className="pointer-events-none absolute right-6 top-16 z-20 hidden xl:block">
      <div className="pointer-events-auto flex flex-col items-center">
        {/* Lanyard Ribbon */}
        <div className="h-12 w-3 rounded-b-sm border-x border-[#ff1e2d]/45 bg-gradient-to-b from-[#5b0712] via-[#1a0608] to-[#ff1e2d]/50 shadow-[0_0_14px_rgba(255,30,45,0.28)]" />
        <div className="h-2 w-5 rounded-full border border-white/25 bg-[#120809]" />

        {/* Suspended ID Card */}
        <div style={{ perspective: 900 }}>
          <motion.div
            ref={cardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            style={
              prefersReduced
                ? undefined
                : {
                    rotateZ: smoothSwing,
                    rotateX: smoothTiltX,
                    transformOrigin: "top center",
                  }
            }
            animate={
              prefersReduced
                ? undefined
                : {
                    rotate: [-0.8, 0.8, -0.8],
                  }
            }
            transition={{
              rotate: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="glass-surface w-44 cursor-grab rounded-2xl border border-[#ff1e2d]/35 bg-[#0a0404]/85 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_24px_rgba(255,30,45,0.16)] active:cursor-grabbing"
          >
            <div className="mb-2 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.2em] text-[#9b9295]">
              <span className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                ID-2027
              </span>
              <span className="text-[#ff1e2d]">ML LAB</span>
            </div>

            <div className="relative mb-2.5 aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/10 bg-[#080303]">
              <Image
                src={portraitSrc}
                alt="Shaik Abdul Malik Badge"
                fill
                sizes="160px"
                className="object-cover object-top"
              />
            </div>

            <p className="font-display text-xl tracking-[0.16em] text-white">
              MALIK
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#ff4d61]">
              AI/ML ENGINEER
            </p>
            <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-1.5 font-mono text-[9px] text-[#9b9295]">
              <span>Class of 2027</span>
              <span className="text-white">8.3</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

