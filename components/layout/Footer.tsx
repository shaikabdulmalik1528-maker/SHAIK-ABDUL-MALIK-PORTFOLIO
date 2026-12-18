import React from "react";
import { PROFILE } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#080303]/90 pb-24 pt-10 text-xs text-[#766B6D] backdrop-blur-md sm:pb-28">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-lg tracking-widest text-white">
            {PROFILE.fullName}
          </p>
          <p className="mt-0.5 text-[#B8AEB0]">{PROFILE.primaryTagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-[#B8AEB0]">
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition hover:text-[#FF4D61]"
          >
            Email
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#FF4D61]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[#FF4D61]"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
