"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  RefreshCw,
  ExternalLink,
  Code2,
  FolderGit2,
  AlertCircle,
} from "lucide-react";
import { GitHubShowcaseData } from "@/lib/github";
import { PROFILE } from "@/data/profile";
import { EASE_CINEMATIC } from "@/lib/motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { GlowButton } from "@/components/ui/GlowButton";

interface GitHubShowcaseProps {
  initialData: GitHubShowcaseData;
}

export function GitHubShowcase({ initialData }: GitHubShowcaseProps) {
  const [data, setData] = useState<GitHubShowcaseData>(initialData);
  const [refreshing, setRefreshing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const handleRefresh = async () => {
    setRefreshing(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/github", { cache: "no-store" });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const nextData = (await res.json()) as GitHubShowcaseData;
      setData(nextData);
    } catch {
      setErrorMsg("Could not refresh GitHub data right now.");
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <section id="github" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="06 / Open Source & Code"
            title="GITHUB ENGINEERING ACTIVITY"
            accentNote="repositories & code"
            description="Public GitHub repositories and open-source ML implementations, synced via the official GitHub REST API with graceful fallback."
            className="mb-6"
          />

          <div className="mb-8 flex items-center gap-3">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#120809] px-4 py-2.5 text-xs font-medium text-[#f5f5f5] transition hover:border-[#ff1e2d]/50 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-[#ff1e2d] ${
                  refreshing ? "animate-spin" : ""
                }`}
              />
              <span>{refreshing ? "Syncing..." : "Live Refresh"}</span>
            </button>
          </div>
        </div>

        {(errorMsg || data.note) && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-white/10 bg-[#120809]/90 px-4 py-3 text-xs text-[#9b9295]">
            <AlertCircle className="h-4 w-4 shrink-0 text-[#ff1e2d]" />
            <span>{errorMsg ?? data.note}</span>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Profile Card */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: EASE_CINEMATIC }}
            className="lg:col-span-4"
          >
            <GlassCard className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#34d399]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" />
                    {data.source === "live" ? "Live GitHub API" : "Curated Fallback"}
                  </span>
                  <Github className="h-5 w-5 text-[#9b9295]" />
                </div>

                <div className="flex items-center gap-4">
                  {data.profile?.avatar_url ? (
                    <Image
                      src={data.profile.avatar_url}
                      alt={data.profile.login}
                      width={64}
                      height={64}
                      className="rounded-2xl border border-[#ff1e2d]/40 object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ff1e2d]/40 bg-[#19070a] font-display text-2xl tracking-wider text-[#f5f5f5]">
                      SAM
                    </div>
                  )}

                  <div className="min-w-0">
                    <h3 className="truncate font-display text-2xl tracking-wider text-[#f5f5f5]">
                      {data.profile?.name || PROFILE.fullName}
                    </h3>
                    <p className="truncate text-xs text-[#ff1e2d]">
                      @{data.profile?.login || PROFILE.githubUsername}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#9b9295]">
                  {data.profile?.bio ||
                    "AI/ML Engineer, Machine Learning Researcher & Python Developer building intelligent applications and scientific ML workflows."}
                </p>

                {data.profile && (
                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-[#0a0404]/70 p-3.5 text-center">
                    <div>
                      <p className="font-display text-2xl text-[#f5f5f5]">
                        {data.profile.public_repos}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#6d6467]">
                        Public Repos
                      </p>
                    </div>
                    <div>
                      <p className="font-display text-2xl text-[#f5f5f5]">
                        {data.profile.followers}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#6d6467]">
                        Followers
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-2.5">
                <GlowButton
                  href={PROFILE.githubUrl}
                  external
                  variant="secondary"
                  className="w-full py-2.5 text-xs"
                >
                  <Github className="h-4 w-4 text-[#FF4D61]" />
                  <span>GitHub Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </GlowButton>

                <div className="grid grid-cols-2 gap-2.5">
                  <GlowButton
                    href={PROFILE.linkedinUrl}
                    external
                    variant="ghost"
                    className="w-full py-2 text-xs"
                  >
                    <Linkedin className="h-3.5 w-3.5 text-[#FF4D61]" />
                    <span>LinkedIn</span>
                  </GlowButton>
                  <GlowButton
                    href={`mailto:${PROFILE.email}`}
                    variant="ghost"
                    className="w-full py-2 text-xs"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#FF4D61]" />
                    <span>Email</span>
                  </GlowButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Repository Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {data.repos.length === 0 ? (
              <GlassCard className="col-span-full flex items-center justify-center p-10 text-sm text-[#9b9295]">
                No public repositories returned. Visit GitHub directly to inspect
                repositories.
              </GlassCard>
            ) : (
              data.repos.map((repo, idx) => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.05,
                    ease: EASE_CINEMATIC,
                  }}
                  className="block h-full"
                >
                  <GlassCard className="flex h-full flex-col justify-between p-5 transition hover:border-[#ff1e2d]/40">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <FolderGit2 className="h-4 w-4 shrink-0 text-[#ff1e2d]" />
                          <h4 className="font-semibold text-[#f5f5f5]">
                            {repo.name}
                          </h4>
                        </div>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#6d6467]" />
                      </div>

                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#9b9295]">
                        {repo.description ||
                          "Machine learning & Python engineering repository."}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3 text-[11px] text-[#9b9295]">
                      <span className="inline-flex items-center gap-1.5">
                        <Code2 className="h-3.5 w-3.5 text-[#ff1e2d]" />
                        {repo.language || "Python / AI"}
                      </span>
                      {repo.updated_at && (
                        <span className="text-[#6d6467]">
                          Updated {new Date(repo.updated_at).toLocaleDateString("en-US", {
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      )}
                    </div>
                  </GlassCard>
                </motion.a>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

