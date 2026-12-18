"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EASE_CINEMATIC, staggerContainer, fadeInUp } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { ProfileCard } from "./ProfileCard";

interface AboutSectionProps {
  hasPortrait: boolean;
}

export function AboutSection({ hasPortrait }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();

  const infoItems = [
    { label: "Degree", value: "B.Tech CSE — Artificial Intelligence & Machine Learning" },
    { label: "Graduation", value: PROFILE.education.graduation },
    { label: "CGPA", value: PROFILE.education.cgpa },
    { label: "Location", value: PROFILE.education.location },
    { label: "Focus Areas", value: "Applied AI Systems, Computer Vision, Geospatial ML Research" },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / Identity & Story"
          title={PROFILE.aboutHeading.toUpperCase()}
          accentNote="precision & curiosity"
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: Futuristic Profile Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
            className="lg:col-span-5"
          >
            <ProfileCard hasPortrait={hasPortrait} />
          </motion.div>

          {/* Right: Story, Info Card, Visual Journey */}
          <motion.div
            variants={staggerContainer}
            initial={prefersReduced ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="space-y-6 lg:col-span-7"
          >
            <motion.div variants={fadeInUp} className="space-y-4">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#B8AEB0] sm:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </motion.div>

            {/* Professional Information Card */}
            <motion.div variants={fadeInUp}>
              <GlassCard className="p-6">
                <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
                  <h3 className="font-display text-2xl tracking-wider text-white">
                    ACADEMIC & RESEARCH PROFILE
                  </h3>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#FF4D61]">
                    Verified
                  </span>
                </div>

                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {infoItems.map((item) => (
                    <div
                      key={item.label}
                      className={
                        item.label === "Focus Areas" || item.label === "Degree"
                          ? "sm:col-span-2"
                          : ""
                      }
                    >
                      <dt className="text-xs uppercase tracking-[0.2em] text-[#766B6D]">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-white sm:text-base">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </GlassCard>
            </motion.div>

            {/* Visual Journey: LEARN -> RESEARCH -> BUILD -> INNOVATE */}
            <motion.div variants={fadeInUp}>
              <GlassCard className="p-5 sm:p-6">
                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#B8AEB0]">
                  Engineering Journey
                </p>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  {PROFILE.journeySteps.map((step, idx) => (
                    <React.Fragment key={step}>
                      <span className="inline-flex items-center rounded-xl border border-[#FF2438]/35 bg-[#FF2438]/12 px-4 py-2 font-display text-xl tracking-widest text-white">
                        {step}
                      </span>
                      {idx < PROFILE.journeySteps.length - 1 && (
                        <ArrowRight
                          aria-hidden="true"
                          className="h-4 w-4 text-[#FF2438]"
                        />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
