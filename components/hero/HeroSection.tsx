"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowDownRight, Github, Linkedin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EASE_CINEMATIC, staggerContainer, fadeInUp } from "@/lib/motion";
import { GlowButton } from "@/components/ui/GlowButton";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { LanyardIdCard } from "./LanyardIdCard";

interface HeroSectionProps {
  resumeAvailable: boolean;
}

export function HeroSection({ resumeAvailable }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Smooth hero typography exit as user scrolls down into About
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0.08]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-end overflow-hidden px-4 pb-24 pt-40 sm:px-6 sm:pt-52 lg:items-center lg:px-8 lg:pb-24 lg:pt-28"
    >
      <LanyardIdCard />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Side: Identity, Cinematic Typography, Magnetic CTAs */}
          <motion.div
            style={
              prefersReduced
                ? undefined
                : { y: heroTextY, opacity: heroTextOpacity }
            }
            className="lg:col-span-7"
          >
            <motion.div
              variants={staggerContainer}
              initial={prefersReduced ? false : "hidden"}
              animate="visible"
            >
              {/* Availability Indicator & Engineering Identity Label */}
              <motion.div
                variants={fadeInUp}
                className="mb-5 flex flex-wrap items-center gap-3"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#34d399]/30 bg-[#110707]/85 px-3.5 py-1.5 text-[11px] font-medium text-[#FFFFFF] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#34d399] shadow-[0_0_8px_#34d399]" />
                  {PROFILE.availabilityLabel}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF4D61]">
                  {PROFILE.heroTopLabel}
                </span>
              </motion.div>

              {/* Name & Professional Title */}
              <motion.div variants={fadeInUp} className="mb-4">
                <p className="font-display text-2xl tracking-[0.14em] text-[#FFFFFF] sm:text-3xl">
                  {PROFILE.displayName.toUpperCase()}
                </p>
                <p className="mt-1 text-sm font-medium tracking-wide text-[#B8AEB0] sm:text-base">
                  <span className="relative font-semibold text-[#FF2438]">
                    AI/ML Engineer
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#FF2438] via-[#FF4D61] to-transparent"
                    />
                  </span>{" "}
                  <span className="text-[#766B6D]">|</span> Machine Learning
                  Researcher <span className="text-[#766B6D]">|</span> Python
                  Developer
                </p>
              </motion.div>

              {/* Main Cinematic Headline */}
              <motion.h1
                variants={fadeInUp}
                className="font-display text-[3.4rem] leading-[0.88] tracking-[0.04em] text-[#FFFFFF] sm:text-[5.2rem] xl:text-[6.5rem]"
              >
                <span className="block">{PROFILE.heroHeadingLines[0]}</span>
                <span className="block bg-gradient-to-r from-[#FFFFFF] via-[#FF2438] to-[#FF4D61] bg-clip-text text-transparent drop-shadow-[0_0_34px_rgba(255,36,56,0.34)]">
                  {PROFILE.heroHeadingLines[1]}
                </span>
              </motion.h1>

              {/* Supporting Line & Short Description */}
              <motion.p
                variants={fadeInUp}
                className="mt-5 max-w-xl text-base font-medium leading-relaxed text-[#FFFFFF]/90 sm:text-lg"
              >
                {PROFILE.heroSubheading}
              </motion.p>

              <motion.p
                variants={fadeInUp}
                className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#B8AEB0] sm:text-base"
              >
                {PROFILE.heroSupportingText}
              </motion.p>

              {/* CTA Buttons: Explore Projects, Resume, GitHub, LinkedIn */}
              <motion.div
                variants={fadeInUp}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <GlowButton href="#projects" variant="primary">
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" />
                </GlowButton>

                <ResumeButton available={resumeAvailable} variant="secondary" />

                <GlowButton
                  href={PROFILE.githubUrl}
                  external
                  variant="ghost"
                  aria-label="Visit Shaik Abdul Malik GitHub profile"
                >
                  <Github className="h-4 w-4 text-[#FF4D61]" />
                  <span>GitHub</span>
                </GlowButton>

                <GlowButton
                  href={PROFILE.linkedinUrl}
                  external
                  variant="ghost"
                  aria-label="Visit Shaik Abdul Malik LinkedIn profile"
                >
                  <Linkedin className="h-4 w-4 text-[#FF4D61]" />
                  <span>LinkedIn</span>
                </GlowButton>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6, ease: EASE_CINEMATIC }}
        className="absolute bottom-7 left-8 hidden items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-[#B8AEB0] transition hover:text-[#FFFFFF] lg:flex"
      >
        <span className="flex h-8 w-5 justify-center rounded-full border border-white/25 p-1">
          <motion.span
            animate={prefersReduced ? undefined : { y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-[#FF2438]"
          />
        </span>
        <span>Scroll to explore</span>
      </motion.a>
    </section>
  );
}
