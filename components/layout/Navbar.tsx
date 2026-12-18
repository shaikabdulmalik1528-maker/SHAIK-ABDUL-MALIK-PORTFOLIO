"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Magnetic } from "@/components/ui/Magnetic";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "research", label: "Research", href: "#research" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const { scrollYProgress } = useScroll();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const elements = NAV_LINKS.map((link) =>
      document.getElementById(link.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.06] bg-[#080303]/80 backdrop-blur-xl">
      {/* Thin crimson scroll progress indicator */}
      {!prefersReduced && (
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-[2px] origin-left bg-gradient-to-r from-[#5B0712] via-[#FF1E2D] to-[#FF4D61]"
        />
      )}

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Magnetic strength={0.16}>
          <a
            href="#home"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E2D]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#FF1E2D]/55 bg-[#110707] font-display text-lg tracking-wider text-white transition group-hover:border-[#FF1E2D] group-hover:shadow-[0_0_16px_rgba(255,30,45,0.45)]">
              M
            </span>
            <span className="font-display text-xl tracking-[0.2em] text-white">
              {PROFILE.shortName}
            </span>
          </a>
        </Magnetic>

        {/* Desktop links with active crimson indicator */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.href}>
                <Magnetic strength={0.12}>
                  <a
                    href={item.href}
                    className={`relative rounded-lg px-3 py-2 text-xs font-medium uppercase tracking-[0.16em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF1E2D] ${
                      isActive
                        ? "text-[#FF4D61]"
                        : "text-[#B8AEB0] hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-x-2 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#FF1E2D] to-[#FF4D61] shadow-[0_0_10px_#FF1E2D]"
                      />
                    )}
                  </a>
                </Magnetic>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#110707] text-white md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#080303]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <ul className="space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-4 py-2.5 text-sm font-medium uppercase tracking-[0.16em] transition ${
                      isActive
                        ? "bg-[#FF1E2D]/15 text-[#FF4D61]"
                        : "text-[#B8AEB0] hover:bg-[#FF1E2D]/10 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
