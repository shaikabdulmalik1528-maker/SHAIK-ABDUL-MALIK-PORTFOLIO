"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillsVisualization } from "./SkillsVisualization";

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Technical Arsenal"
          title="THE INTELLIGENCE STACK"
          accentNote="tools used & explored"
          description="Core machine learning, computer vision, data science, and Python engineering capabilities applied across research and real-world builds."
        />
        <SkillsVisualization />
      </div>
    </section>
  );
}

