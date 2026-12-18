"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Award, ExternalLink, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EXPERIENCES } from "@/data/experience";
import { EASE_CINEMATIC } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

interface AchievementsSectionProps {
  availableCertificates: Record<string, string>;
}

export function AchievementsSection({
  availableCertificates,
}: AchievementsSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section id="achievements" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 / Education & Credentials"
          title="ACADEMIC FOUNDATION & CERTIFICATES"
          accentNote="verified credentials"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Education Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
            className="lg:col-span-5"
          >
            <GlassCard className="h-full border-[#ff1e2d]/30 p-6 sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#ff1e2d]/35 bg-[#ff1e2d]/10 text-[#ff1e2d]">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ff1e2d]">
                    Education
                  </p>
                  <h3 className="font-display text-2xl tracking-wider text-[#f5f5f5]">
                    B.TECH COMPUTER SCIENCE ENGINEERING
                  </h3>
                </div>
              </div>

              <dl className="space-y-4 border-t border-white/10 pt-5">
                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-[#6d6467]">
                    Specialization
                  </dt>
                  <dd className="mt-1 text-base font-medium text-[#f5f5f5]">
                    {PROFILE.education.specialization}
                  </dd>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/10 bg-[#0a0404]/75 p-3.5">
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#6d6467]">
                      Graduation
                    </dt>
                    <dd className="mt-1 font-display text-3xl text-[#f5f5f5]">
                      {PROFILE.education.graduation}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#0a0404]/75 p-3.5">
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-[#6d6467]">
                      CGPA
                    </dt>
                    <dd className="mt-1 font-display text-3xl text-[#34d399]">
                      {PROFILE.education.cgpa}
                    </dd>
                  </div>
                </div>

                <div>
                  <dt className="text-xs uppercase tracking-[0.18em] text-[#6d6467]">
                    Location
                  </dt>
                  <dd className="mt-1 text-sm text-[#9b9295]">
                    {PROFILE.location}
                  </dd>
                </div>
              </dl>
            </GlassCard>
          </motion.div>

          {/* Verified Internship Credentials */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {EXPERIENCES.map((exp, idx) => {
              const certHref = availableCertificates[exp.id];
              return (
                <motion.div
                  key={exp.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: EASE_CINEMATIC,
                  }}
                  className={idx === 0 ? "sm:col-span-2" : ""}
                >
                  <GlassCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#ff1e2d]/30 bg-[#ff1e2d]/10 text-[#ff1e2d]">
                            <Award className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ff1e2d]">
                              {exp.shortOrg}
                            </p>
                            <h4 className="text-base font-semibold text-[#f5f5f5]">
                              {exp.role}
                            </h4>
                          </div>
                        </div>
                        <ShieldCheck className="h-4 w-4 shrink-0 text-[#34d399]" />
                      </div>

                      <p className="mt-3 text-xs text-[#9b9295]">
                        Organization: {exp.organization}
                      </p>
                      <p className="mt-1 text-xs text-[#6d6467]">
                        Period: {exp.period}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                      <span className="text-[11px] text-[#9b9295]">
                        {certHref
                          ? "Certificate file verified"
                          : "Verified internship record"}
                      </span>

                      {certHref && (
                        <a
                          href={certHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#ff1e2d]/40 bg-[#ff1e2d]/10 px-3 py-1 text-xs font-medium text-[#f5f5f5] transition hover:bg-[#ff1e2d]/20"
                        >
                          <span>Open Certificate</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

