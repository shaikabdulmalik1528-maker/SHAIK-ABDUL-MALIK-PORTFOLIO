"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Copy,
  Check,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { EASE_CINEMATIC } from "@/lib/motion";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";
import { ResumeButton } from "@/components/ui/ResumeButton";

interface ContactSectionProps {
  resumeAvailable: boolean;
}

export function ContactSection({ resumeAvailable }: ContactSectionProps) {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mailto
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="relative py-20 pb-32 sm:py-28 sm:pb-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: EASE_CINEMATIC }}
          className="lg:w-[66%]"
        >
          <GlassCard className="relative overflow-hidden border-[#FF1E2D]/30 bg-gradient-to-br from-[#19070a]/88 via-[#110707]/85 to-[#080303]/92 p-7 sm:p-11">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(255,30,45,0.2),transparent_70%)] blur-2xl"
            />

            <div className="relative z-10">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#ff1e2d]">
                08 / Contact & Connect
              </p>

              <h2 className="mt-3 font-display text-4xl tracking-wider text-[#f5f5f5] sm:text-6xl">
                LET&apos;S BUILD SOMETHING INTELLIGENT.
              </h2>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#9b9295] sm:text-lg">
                Open to AI/ML opportunities, research collaborations,
                internships, and innovative engineering projects.
              </p>

              {/* Direct contact info strip */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0a0404]/80 p-4">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#6d6467]">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-1 block truncate text-sm font-medium text-[#f5f5f5] transition hover:text-[#ff1e2d]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-[#9b9295] transition hover:border-[#ff1e2d]/40 hover:text-[#f5f5f5]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#34d399]" />
                        <span className="text-[#34d399]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0a0404]/80 p-4">
                  <MapPin className="h-5 w-5 shrink-0 text-[#ff1e2d]" />
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-[#6d6467]">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#f5f5f5]">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-8 flex flex-wrap gap-3.5">
                <GlowButton
                  href={`mailto:${PROFILE.email}?subject=AI%2FML%20Opportunity%20-%20Shaik%20Abdul%20Malik`}
                  variant="primary"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Email</span>
                </GlowButton>

                <GlowButton
                  href={PROFILE.linkedinUrl}
                  external
                  variant="secondary"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </GlowButton>

                <GlowButton
                  href={PROFILE.githubUrl}
                  external
                  variant="secondary"
                >
                  <Github className="h-4 w-4" />
                  <span>Explore GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </GlowButton>

                <ResumeButton available={resumeAvailable} variant="ghost" />
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}

