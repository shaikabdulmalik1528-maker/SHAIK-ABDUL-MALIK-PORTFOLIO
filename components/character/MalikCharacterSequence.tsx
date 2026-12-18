"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { PROFILE } from "@/data/profile";

interface MalikCharacterSequenceProps {
  totalFrames?: number;
  frameBasePath?: string;
  frameExtension?: "png" | "jpg" | "webp";
  fallbackImage?: string;
}

const DEFAULT_STOPS = [0, 0.14, 0.28, 0.42, 0.58, 0.78, 0.96];

function computeStrictMonotonicStops(raw: number[]): number[] {
  const result: number[] = [];
  for (let i = 0; i < raw.length; i++) {
    const clamped = Math.max(0, Math.min(1, raw[i]));
    if (i === 0) {
      result.push(0);
    } else {
      const prev = result[i - 1];
      result.push(clamped <= prev ? Math.min(1, prev + 0.02) : clamped);
    }
  }
  return result;
}

function sampleStops(progress: number, stops: number[], values: number[]): number {
  if (progress <= stops[0]) return values[0];
  const last = stops.length - 1;
  if (progress >= stops[last]) return values[last];

  for (let i = 0; i < last; i++) {
    const start = stops[i];
    const end = stops[i + 1];
    if (progress >= start && progress <= end) {
      const span = Math.max(0.0001, end - start);
      const t = (progress - start) / span;
      const eased = t * t * (3 - 2 * t);
      return values[i] + (values[i + 1] - values[i]) * eased;
    }
  }
  return values[last];
}

function padFrameNumber(oneBasedIndex: number): string {
  return String(oneBasedIndex).padStart(4, "0");
}

export function MalikCharacterSequence({
  totalFrames = 197,
  frameBasePath = "/animations/malik",
  frameExtension = "png",
  fallbackImage = "/animations/malik/frame_0001.png",
}: MalikCharacterSequenceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const stopsRef = useRef<number[]>(DEFAULT_STOPS);
  const isDesktopRef = useRef(true);
  const [isDesktop, setIsDesktop] = useState(true);
  const [hasLoadedCanvasFrame, setHasLoadedCanvasFrame] = useState(false);

  // Measure real section scroll stops so camera framing aligns with every section
  useEffect(() => {
    const measure = () => {
      const desktop = window.innerWidth >= 1024;
      isDesktopRef.current = desktop;
      setIsDesktop(desktop);

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const ids = [
        "home",
        "about",
        "capabilities",
        "experience",
        "projects",
        "research",
        "contact",
      ];
      const raw = ids.map((id, idx) => {
        if (idx === 0) return 0;
        const el = document.getElementById(id);
        if (!el) return DEFAULT_STOPS[idx];
        const targetOffset =
          id === "contact"
            ? el.offsetTop - window.innerHeight * 0.22
            : el.offsetTop - window.innerHeight * 0.1;
        return Math.max(0, Math.min(1, targetOffset / maxScroll));
      });
      stopsRef.current = computeStrictMonotonicStops(raw);
    };

    measure();
    const t1 = window.setTimeout(measure, 300);
    const t2 = window.setTimeout(measure, 1000);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
    restDelta: 0.0002,
  });

  // 2.5D depth-aware pointer parallax & perspective tilt on desktop
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothMouseX = useSpring(pointerX, { stiffness: 120, damping: 24 });
  const smoothMouseY = useSpring(pointerY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (prefersReduced || !isDesktop) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointerX.set(e.clientX / window.innerWidth - 0.5);
      pointerY.set(e.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [prefersReduced, isDesktop, pointerX, pointerY]);

  const mouseShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [-16, 16]);
  const mouseShiftY = useTransform(smoothMouseY, [-0.5, 0.5], [-10, 10]);
  const mouseTiltY = useTransform(smoothMouseX, [-0.5, 0.5], [-3.5, 3.5]);
  const mouseTiltX = useTransform(smoothMouseY, [-0.5, 0.5], [2.5, -2.5]);
  const bgHaloShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [10, -10]);
  const bgHaloShiftY = useTransform(smoothMouseY, [-0.5, 0.5], [8, -8]);

  // Camera framing across:
  // [0: Hero, 1: About, 2: Capabilities, 3: Experience, 4: Projects, 5: Research, 6: Contact]
  const stageScale = useTransform(smoothProgress, (v) =>
    sampleStops(
      v,
      stopsRef.current,
      isDesktopRef.current
        ? [1.02, 1.18, 1.12, 1.24, 1.15, 1.32, 1.04]
        : [0.96, 1.08, 1.04, 1.12, 1.06, 1.18, 0.96]
    )
  );

  const stageXVw = useTransform(smoothProgress, (v) =>
    sampleStops(
      v,
      stopsRef.current,
      isDesktopRef.current
        ? [16, 6, -14, 18, 0, 14, 16]
        : [0, 2, -3, 4, 0, 3, 0]
    )
  );

  const stageYVh = useTransform(smoothProgress, (v) =>
    sampleStops(
      v,
      stopsRef.current,
      isDesktopRef.current
        ? [2, -1, 1, -2, 0, -3, 1]
        : [-3, 0, 0, -1, 0, -1, 0]
    )
  );

  const stageX = useMotionTemplate`${stageXVw}vw`;
  const stageY = useMotionTemplate`${stageYVh}vh`;

  const stageOpacity = useTransform(smoothProgress, (v) =>
    sampleStops(v, stopsRef.current, [0.98, 0.84, 0.72, 0.78, 0.7, 0.76, 0.94])
  );

  const scrimOpacity = useTransform(smoothProgress, (v) =>
    sampleStops(v, stopsRef.current, [0.12, 0.34, 0.4, 0.38, 0.44, 0.36, 0.18])
  );

  const rimGlowOpacity = useTransform(smoothProgress, (v) =>
    sampleStops(v, stopsRef.current, [0.88, 0.68, 0.56, 0.64, 0.58, 0.72, 0.86])
  );

  // Progressive & nearby-window frame preloader + rAF Canvas renderer
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || totalFrames <= 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let disposed = false;
    let rafId = 0;
    let lastDrawnIndex = -1;
    let targetFrameIndex = 0;
    const maxIndex = totalFrames - 1;
    const frames: (HTMLImageElement | null)[] = new Array(totalFrames).fill(null);
    const loadingIndexes = new Set<number>();
    let markedReady = false;

    const findBestLoadedImage = (idx: number): HTMLImageElement | null => {
      const exact = frames[idx];
      if (exact && exact.complete && exact.naturalWidth > 0) return exact;
      for (let offset = 1; offset < totalFrames; offset++) {
        const prevIdx = idx - offset;
        if (prevIdx >= 0) {
          const prev = frames[prevIdx];
          if (prev && prev.complete && prev.naturalWidth > 0) return prev;
        }
        const nextIdx = idx + offset;
        if (nextIdx < totalFrames) {
          const next = frames[nextIdx];
          if (next && next.complete && next.naturalWidth > 0) return next;
        }
      }
      return null;
    };

    const drawFrame = (idx: number) => {
      const clamped = Math.min(maxIndex, Math.max(0, idx));
      const img = findBestLoadedImage(clamped);
      if (!img) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.width / dpr;
      const ch = canvas.height / dpr;
      if (cw <= 0 || ch <= 0) return;

      const srcW = img.naturalWidth;
      const srcH = img.naturalHeight;
      const srcAspect = srcW / srcH;
      const canvasAspect = cw / ch;

      let drawW = cw;
      let drawH = ch;
      let destX = 0;
      let destY = 0;

      if (canvasAspect > srcAspect) {
        drawH = ch * 0.98;
        drawW = drawH * srcAspect;
        destX = (cw - drawW) * 0.5;
        destY = (ch - drawH) * 0.5;
      } else {
        drawW = cw;
        drawH = cw / srcAspect;
        destX = 0;
        destY = (ch - drawH) * 0.28;
      }

      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, 0, 0, srcW, srcH, destX, destY, drawW, drawH);
      canvas.dataset.frame = String(clamped + 1);
      lastDrawnIndex = clamped;
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastDrawnIndex = -1;
      drawFrame(targetFrameIndex);
    };

    const loadSingleFrame = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (
          disposed ||
          idx < 0 ||
          idx > maxIndex ||
          frames[idx] ||
          loadingIndexes.has(idx)
        ) {
          resolve();
          return;
        }
        loadingIndexes.add(idx);
        const img = new window.Image();
        img.decoding = "async";
        img.src = `${frameBasePath}/frame_${padFrameNumber(idx + 1)}.${frameExtension}`;
        img.onload = () => {
          loadingIndexes.delete(idx);
          if (disposed) {
            resolve();
            return;
          }
          frames[idx] = img;
          if (!markedReady) {
            markedReady = true;
            setHasLoadedCanvasFrame(true);
          }
          if (
            idx === targetFrameIndex ||
            lastDrawnIndex === -1 ||
            Math.abs(idx - targetFrameIndex) <= 3
          ) {
            drawFrame(targetFrameIndex);
          }
          resolve();
        };
        img.onerror = () => {
          loadingIndexes.delete(idx);
          resolve();
        };
      });

    // Prioritize nearby frames around the active scroll position
    const preloadNearby = (centerIdx: number) => {
      const radius = window.innerWidth < 1024 ? 6 : 12;
      for (let d = 0; d <= radius; d++) {
        void loadSingleFrame(centerIdx + d);
        if (d > 0) void loadSingleFrame(centerIdx - d);
      }
    };

    // Progressive preload: frame 0 -> milestone keyframes -> remaining batches
    const preloadSequence = async () => {
      await loadSingleFrame(0);
      if (disposed) return;

      const priorityIndexes: number[] = [];
      for (let i = 10; i < totalFrames; i += 10) {
        priorityIndexes.push(i);
      }
      priorityIndexes.push(maxIndex);
      await Promise.all(priorityIndexes.map((idx) => loadSingleFrame(idx)));

      const batchSize = window.innerWidth < 1024 ? 4 : 8;
      const remaining: number[] = [];
      for (let i = 1; i < totalFrames; i++) {
        if (!frames[i]) remaining.push(i);
      }

      for (let start = 0; start < remaining.length; start += batchSize) {
        if (disposed) break;
        const slice = remaining.slice(start, start + batchSize);
        await Promise.all(slice.map((idx) => loadSingleFrame(idx)));
      }
    };

    resizeCanvas();
    void preloadSequence();

    const unsubscribe = smoothProgress.on("change", (scrollProgress) => {
      if (prefersReduced) return;
      const frameIndex = Math.min(
        maxIndex,
        Math.max(0, Math.floor(scrollProgress * maxIndex))
      );
      if (frameIndex === targetFrameIndex && lastDrawnIndex === frameIndex) {
        return;
      }
      targetFrameIndex = frameIndex;
      preloadNearby(targetFrameIndex);
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          if (!disposed) {
            drawFrame(targetFrameIndex);
          }
        });
      }
    });

    window.addEventListener("resize", resizeCanvas);
    return () => {
      disposed = true;
      unsubscribe();
      window.removeEventListener("resize", resizeCanvas);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [frameBasePath, frameExtension, prefersReduced, smoothProgress, totalFrames]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden bg-[#0a0404]"
    >
      {/* Background depth rim-light halo with counter-parallax */}
      <motion.div
        style={
          prefersReduced
            ? { opacity: 0.55 }
            : { x: stageX, y: stageY, opacity: rimGlowOpacity }
        }
        className="absolute inset-0 hidden items-center justify-center lg:flex"
      >
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { x: bgHaloShiftX, y: bgHaloShiftY }
          }
          className="h-[580px] w-[580px] rounded-full border border-[#ff1e2d]/40 bg-[radial-gradient(circle,rgba(255,30,45,0.22)_0%,rgba(91,7,18,0.1)_48%,transparent_72%)] shadow-[0_0_120px_rgba(255,30,45,0.25)]"
        />
      </motion.div>

      {/* Scroll-driven 197-frame 2.5D Canvas Stage */}
      <motion.div
        id="malik-scroll-character"
        data-testid="malik-character-sequence"
        style={
          prefersReduced
            ? { opacity: 0.72 }
            : {
                x: stageX,
                y: stageY,
                scale: stageScale,
                opacity: stageOpacity,
                perspective: 1200,
              }
        }
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          style={
            prefersReduced || !isDesktop
              ? undefined
              : {
                  x: mouseShiftX,
                  y: mouseShiftY,
                  rotateY: mouseTiltY,
                  rotateX: mouseTiltX,
                }
          }
          className="relative h-full w-full drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)] [mask-image:radial-gradient(ellipse_78%_88%_at_50%_48%,black_56%,transparent_97%)]"
        >
          {!hasLoadedCanvasFrame && (
            <Image
              src={fallbackImage}
              alt={`${PROFILE.displayName} — AI/ML Engineer`}
              fill
              priority
              sizes="100vw"
              className="object-contain object-center"
            />
          )}

          <canvas ref={canvasRef} className="block h-full w-full" />
        </motion.div>
      </motion.div>

      {/* Left-to-right directional readability gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: isDesktop
            ? "linear-gradient(90deg, rgba(10,4,4,0.92) 0%, rgba(10,4,4,0.56) 40%, rgba(10,4,4,0.06) 72%, rgba(10,4,4,0.32) 100%)"
            : "linear-gradient(180deg, rgba(10,4,4,0.32) 0%, rgba(10,4,4,0.56) 55%, rgba(10,4,4,0.9) 100%)",
        }}
      />

      {/* Balanced scroll-linked readability scrim */}
      <motion.div
        style={prefersReduced ? { opacity: 0.35 } : { opacity: scrimOpacity }}
        className="absolute inset-0 bg-[#0a0404]"
      />

      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0a0404] to-transparent" />
    </div>
  );
}
