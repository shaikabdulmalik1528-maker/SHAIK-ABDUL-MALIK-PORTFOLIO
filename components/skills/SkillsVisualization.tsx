"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Code2, Database, Layers, Wrench, Terminal } from "lucide-react";
import { SKILL_CATEGORIES, SkillCategory } from "@/data/skills";
import { EASE_CINEMATIC } from "@/lib/motion";
import { GlassCard } from "@/components/ui/GlassCard";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "ai-ml": Cpu,
  programming: Code2,
  "ml-tools": Wrench,
  "backend-web": Layers,
  frontend: Layers,
  "data-science": Database,
  "engineering-tools": Terminal,
};

export function SkillsVisualization() {
  const prefersReduced = useReducedMotion();
  const [activeSkill, setActiveSkill] = useState<{
    category: string;
    name: string;
    context: string;
  }>({
    category: SKILL_CATEGORIES[0].title,
    name: SKILL_CATEGORIES[0].skills[0].name,
    context: SKILL_CATEGORIES[0].skills[0].context,
  });

  const handleSelect = (
    cat: SkillCategory,
    skill: { name: string; context: string }
  ) => {
    setActiveSkill({
      category: cat.title,
      name: skill.name,
      context: skill.context,
    });
  };

  return (
    <div className="space-y-8">
      {/* Interactive constellation detail banner */}
      <GlassCard className="border-[#FF2438]/30 bg-gradient-to-r from-[#170609]/90 via-[#110707]/85 to-[#080303]/90 p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#FF4D61]">
              Active Node • {activeSkill.category}
            </p>
            <h3 className="mt-1 font-display text-3xl tracking-wider text-white">
              {activeSkill.name}
            </h3>
            <p className="mt-1 text-sm text-[#B8AEB0]">{activeSkill.context}</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#B8AEB0]">
            <span className="h-2 w-2 rounded-full bg-[#34d399]" />
            <span>Hover or select any capability node to inspect usage</span>
          </div>
        </div>
      </GlassCard>

      {/* Category grid */}
      <div className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Cpu;
          return (
            <motion.div
              key={category.id}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: EASE_CINEMATIC,
              }}
            >
              <GlassCard className="flex h-full flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#FF2438]/35 bg-[#FF2438]/12 text-[#FF4D61]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl tracking-wider text-white">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#766B6D]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4 h-[1px] w-full bg-gradient-to-r from-[#FF2438]/40 via-white/10 to-transparent" />

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const isActive = activeSkill.name === skill.name;
                      return (
                        <button
                          key={skill.name}
                          type="button"
                          onMouseEnter={() => handleSelect(category, skill)}
                          onFocus={() => handleSelect(category, skill)}
                          onClick={() => handleSelect(category, skill)}
                          className={`rounded-xl border px-3 py-1.5 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2438] ${
                            isActive
                              ? "border-[#FF2438] bg-[#FF2438]/20 text-white shadow-[0_0_16px_rgba(255,36,56,0.28)]"
                              : "border-white/10 bg-white/[0.03] text-[#B8AEB0] hover:border-[#FF2438]/45 hover:text-white"
                          }`}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p className="mt-5 border-t border-white/[0.06] pt-3 text-[11px] uppercase tracking-[0.18em] text-[#766B6D]">
                  {category.skills.length} Applied Technologies
                </p>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
