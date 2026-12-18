"use client";

import React from "react";
import { Download, Eye } from "lucide-react";
import { GlowButton } from "./GlowButton";

interface ResumeButtonProps {
  available?: boolean;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}

export function ResumeButton({
  available = true,
  variant = "secondary",
  className,
}: ResumeButtonProps) {
  const downloadHref = available ? "/api/resume" : "/resume.pdf";

  return (
    <div className="inline-flex flex-wrap items-center gap-3">
      <GlowButton
        href={downloadHref}
        download="Shaik_Abdul_Malik_Resume.pdf"
        variant={variant}
        aria-label="Download Shaik Abdul Malik Resume PDF"
        className={className}
      >
        <Download className="h-4 w-4 text-[#FF4D61]" />
        <span>Download Resume</span>
      </GlowButton>

      <GlowButton
        href="/resume.pdf"
        external
        variant="ghost"
        aria-label="View Shaik Abdul Malik Resume PDF in a new tab"
        className={className}
      >
        <Eye className="h-4 w-4 text-[#FF4D61]" />
        <span>View Resume</span>
      </GlowButton>
    </div>
  );
}
