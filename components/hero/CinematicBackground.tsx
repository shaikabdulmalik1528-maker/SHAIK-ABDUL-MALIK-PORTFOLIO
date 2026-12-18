"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  crimson: boolean;
}

interface CinematicBackgroundProps {
  fixed?: boolean;
}

export function CinematicBackground({ fixed = false }: CinematicBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = width < 768;
      const count = prefersReduced ? 16 : isMobile ? 22 : 44;
      particles = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.2 - 0.04,
        radius: Math.random() * 1.4 + 0.65,
        alpha: Math.random() * 0.4 + 0.14,
        crimson: idx % 3 === 0,
      }));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const maxDist = width < 768 ? 80 : 125;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.crimson
          ? `rgba(255, 30, 45, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.42})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle =
              p.crimson || q.crimson
                ? `rgba(255, 30, 45, ${lineAlpha * 1.4})`
                : `rgba(255, 255, 255, ${lineAlpha * 0.5})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    setup();
    drawFrame();

    window.addEventListener("resize", setup);
    return () => {
      window.removeEventListener("resize", setup);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none ${
        fixed ? "fixed inset-0 z-[6]" : "absolute inset-0"
      } overflow-hidden`}
    >
      <div className="absolute -top-40 right-1/4 h-[520px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(255,30,45,0.14)_0%,rgba(91,7,18,0.08)_46%,transparent_72%)] blur-3xl" />
      <div className="absolute bottom-0 left-0 h-[360px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(91,7,18,0.14)_0%,transparent_70%)] blur-3xl" />
      <div className="bg-obsidian-grid absolute inset-0 bg-[size:56px_56px] opacity-35 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
