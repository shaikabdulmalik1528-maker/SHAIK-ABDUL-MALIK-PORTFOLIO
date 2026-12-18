"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface TrailPoint {
  x: number;
  y: number;
  alpha: number;
  radius: number;
  crimson: boolean;
}

export function GlobalMouseEffects() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const isCoarsePointer =
      typeof window !== "undefined" &&
      (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768);
    if (isCoarsePointer) return;

    const spotlightEl = spotlightRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") ?? null;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let targetX = width / 2;
    let targetY = height / 3;
    let currentX = targetX;
    let currentY = targetY;
    let visible = false;
    let rafId = 0;
    const trail: TrailPoint[] = [];
    let lastTrailAt = 0;

    const resize = () => {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;

      const now = performance.now();
      if (now - lastTrailAt > 24) {
        lastTrailAt = now;
        trail.push({
          x: e.clientX,
          y: e.clientY,
          alpha: 0.42,
          radius: 3.2,
          crimson: trail.length % 3 !== 0,
        });
        if (trail.length > 14) {
          trail.shift();
        }
      }
    };

    const handlePointerLeave = () => {
      visible = false;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;

      if (spotlightEl) {
        spotlightEl.style.opacity = visible ? "1" : "0";
        spotlightEl.style.transform = `translate3d(${currentX - 280}px, ${
          currentY - 280
        }px, 0)`;
      }

      if (ctx && canvas) {
        ctx.clearRect(0, 0, width, height);
        for (let i = trail.length - 1; i >= 0; i--) {
          const p = trail[i];
          p.alpha *= 0.9;
          p.radius *= 0.96;
          if (p.alpha < 0.02) {
            trail.splice(i, 1);
            continue;
          }
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3.5);
          if (p.crimson) {
            grad.addColorStop(0, `rgba(255, 36, 56, ${p.alpha})`);
            grad.addColorStop(1, "rgba(255, 36, 56, 0)");
          } else {
            grad.addColorStop(0, `rgba(255, 255, 255, ${p.alpha * 0.7})`);
            grad.addColorStop(1, "rgba(255, 255, 255, 0)");
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.5, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden md:block"
    >
      {/* Subtle global crimson spotlight */}
      <div
        ref={spotlightRef}
        className="h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 36, 56, 0.085) 0%, rgba(91, 7, 18, 0.04) 40%, transparent 70%)",
        }}
      />
      {/* Minimal fading particle trail */}
      <canvas ref={canvasRef} className="fixed inset-0 h-full w-full" />
    </div>
  );
}

