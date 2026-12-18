"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bot, X } from "lucide-react";
import { ChatWindow } from "./ChatWindow";

export function AskMalikAI() {
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  return (
    <>
      <AnimatePresence>
        {open && <ChatWindow onClose={() => setOpen(false)} />}
      </AnimatePresence>

      {/* Positioned cleanly above the mobile dock so it never overlaps dock icons */}
      <div className="fixed bottom-5 right-4 z-50 sm:bottom-6 sm:right-6">
        <motion.button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close Ask Malik AI" : "Open Ask Malik AI"}
          aria-expanded={open}
          whileHover={prefersReduced ? undefined : { scale: 1.05 }}
          whileTap={prefersReduced ? undefined : { scale: 0.96 }}
          className="group relative flex items-center gap-2.5 rounded-full border border-[#FF2438]/60 bg-gradient-to-r from-[#1b0609] to-[#080303] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_30px_rgba(255,36,56,0.35)] backdrop-blur-md transition hover:border-[#FF4D61] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2438]"
        >
          {!prefersReduced && !open && (
            <span
              aria-hidden="true"
              className="absolute -inset-0.5 animate-pulse rounded-full border border-[#FF2438]/40"
            />
          )}
          <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#FF2438] text-white">
            {open ? <X className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
          </span>
          <span className="relative hidden sm:inline">Ask Malik AI</span>
        </motion.button>
      </div>
    </>
  );
}
