"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion, useScroll } from "framer-motion";

interface CinematicCharacterCanvasProps {
  frameCount: number;
  framePrefix?: string;
  frameExtension?: string;
}

export function CinematicCharacterCanvas({
  frameCount,
  framePrefix = "/assets/frames/frame_",
  frameExtension = ".jpg",
}: CinematicCharacterCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || frameCount <= 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    let rafId = 0;
    let lastDrawnIndex = -1;
    let currentFrameIndex = 0;
    const images: (HTMLImageElement | null)[] = new Array(frameCount).fill(null);

    const padIndex = (n: number) => String(n + 1).padStart(3, "0");

    const drawFrame = (index: number) => {
      const clamped = Math.max(0, Math.min(frameCount - 1, index));
      let img = images[clamped];
      // Fall back to nearest already-loaded frame during progressive load
      if (!img || !img.complete || img.naturalWidth === 0) {
        for (let offset = 1; offset < frameCount; offset++) {
          const prev = images[clamped - offset];
          if (prev && prev.complete && prev.naturalWidth > 0) {
            img = prev;
            break;
          }
        }
      }
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.width / dpr;
      const ch = canvas.height / dpr;
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = cw / ch;

      let drawW = cw;
      let drawH = ch;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasAspect > imgAspect) {
        drawW = cw;
        drawH = cw / imgAspect;
        offsetY = (ch - drawH) * 0.25;
      } else {
        drawH = ch;
        drawW = ch * imgAspect;
        offsetX = (cw - drawW) * 0.5;
      }

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      lastDrawnIndex = clamped;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnIndex = -1;
      drawFrame(currentFrameIndex);
    };

    // Progressive preload: frame 0 first, then remaining frames
    const loadFrame = (idx: number) => {
      if (disposed || idx >= frameCount) return;
      const img = new window.Image();
      img.decoding = "async";
      img.src = `${framePrefix}${padIndex(idx)}${frameExtension}`;
      img.onload = () => {
        if (disposed) return;
        images[idx] = img;
        if (idx === currentFrameIndex || lastDrawnIndex === -1) {
          drawFrame(currentFrameIndex);
        }
      };
    };

    loadFrame(0);
    for (let i = 1; i < frameCount; i++) {
      loadFrame(i);
    }

    resize();

    const unsubscribe = scrollYProgress.on("change", (progress) => {
      if (prefersReduced) return;
      const targetIndex = Math.round(progress * (frameCount - 1));
      if (targetIndex === currentFrameIndex && lastDrawnIndex === targetIndex) {
        return;
      }
      currentFrameIndex = targetIndex;
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          if (!disposed) drawFrame(currentFrameIndex);
        });
      }
    });

    window.addEventListener("resize", resize);
    return () => {
      disposed = true;
      unsubscribe();
      window.removeEventListener("resize", resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [frameCount, framePrefix, frameExtension, prefersReduced, scrollYProgress]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden bg-[#0a0404]"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0404]/85 via-[#0a0404]/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0404] to-transparent" />
    </div>
  );
}

