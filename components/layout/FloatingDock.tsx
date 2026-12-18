"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Home,
  User,
  Briefcase,
  Cpu,
  Satellite,
  Sparkles,
  Mail,
} from "lucide-react";

interface DockItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const DOCK_ITEMS: DockItem[] = [
  { id: "home", label: "Home", href: "#home", icon: Home },
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  { id: "projects", label: "Projects", href: "#projects", icon: Cpu },
  { id: "research", label: "Research", href: "#research", icon: Satellite },
  { id: "skills", label: "Skills", href: "#skills", icon: Sparkles },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
];

export function FloatingDock() {
  const prefersReduced = useReducedMotion();
  const [activeSection, setActiveSection] = useState<string>("home");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const sectionIds = DOCK_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 z-40 hidden justify-center px-3 sm:flex"
      style={{ bottom: "max(1rem, env(safe-area-inset-bottom))" }}
    >
      <nav
        aria-label="Floating Section Dock"
        className="glass-surface pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl border border-white/12 bg-[#080303]/85 px-2.5 py-2 shadow-[0_16px_44px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:gap-1.5 sm:px-3"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeSection;
          const isHovered = hoveredId === item.id;

          return (
            <motion.a
              key={item.id}
              href={item.href}
              aria-label={item.label}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              animate={
                prefersReduced
                  ? undefined
                  : {
                      scale: isHovered ? 1.1 : 1,
                      y: isHovered ? -3 : 0,
                    }
              }
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className={`group relative flex shrink-0 items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2438] sm:px-3 ${
                isActive ? "text-white" : "text-[#B8AEB0] hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="dock-active-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-xl border border-[#FF2438]/55 bg-[#FF2438]/20 shadow-[0_0_18px_rgba(255,36,56,0.28)]"
                />
              )}
              <Icon
                className={`relative z-10 h-4 w-4 shrink-0 ${
                  isActive ? "text-[#FF4D61]" : ""
                }`}
              />
              <span className="relative z-10 hidden lg:inline">
                {item.label}
              </span>
              {/* Compact tooltip on medium screens */}
              <span className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 rounded-md border border-white/10 bg-[#110707] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-white opacity-0 transition-opacity group-hover:opacity-100 md:block lg:hidden">
                {item.label}
              </span>
            </motion.a>
          );
        })}
      </nav>
    </div>
  );
}
