"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_CINEMATIC } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accentNote?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  accentNote,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE_CINEMATIC }}
      className={cn(
        "mb-12 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.26em] text-[#FF4D61]",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-[1px] w-7 bg-gradient-to-r from-[#FF2438] to-transparent" />
        <span>{eyebrow}</span>
        {accentNote && (
          <span className="font-hand text-base font-normal normal-case tracking-normal text-white/80">
            {accentNote}
          </span>
        )}
      </div>

      <h2 className="font-display text-4xl tracking-wider text-white sm:text-5xl md:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-base leading-relaxed text-[#B8AEB0] sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
