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

interface PersistentCinematicCharacterProps {
  mainImageAvailable: boolean;
  profileImageAvailable: boolean;
}

const DEFAULT_STOPS = [0, 0.16, 0.32, 0.48, 0.64, 0.78, 0.96];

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
      // Smoothstep easing for continuous, reversible camera motion
      const eased = t * t * (3 - 2 * t);
      return values[i] + (values[i + 1] - values[i]) * eased;
    }
  }
  return values[last];
}

export function PersistentCinematicCharacter({
  mainImageAvailable,
  profileImageAvailable,
}: PersistentCinematicCharacterProps) {
  const prefersReduced = useReducedMotion();
  const stopsRef = useRef<number[]>(DEFAULT_STOPS);
  const [isDesktop, setIsDesktop] = useState(true);
  const isDesktopRef = useRef(true);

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
        "experience",
        "projects",
        "skills",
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
    const t2 = window.setTimeout(measure, 1100);
    window.addEventListener("resize", measure);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll();
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.35,
    restDelta: 0.0002,
  });

  // Mouse subtle parallax (desktop pointer only, zero React re-renders)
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

  const mouseShiftX = useTransform(smoothMouseX, [-0.5, 0.5], [-14, 14]);
  const mouseShiftY = useTransform(smoothMouseY, [-0.5, 0.5], [-9, 9]);

  // Reference-video-matched continuous camera keyframes:
  // [0: Hero (wide upper-body), 1: About (zoom in), 2: Experience (giant right close-up), 3: Projects (extreme sunglasses close-up), 4: Skills (chin/collar close-up), 5: Research (angled close-up), 6: Contact (wide upper-body return)]
  const bgScale = useTransform(smoothScroll, (v) =>
    sampleStops(
      v,
      stopsRef.current,
      isDesktopRef.current
        ? [0.84, 1.48, 2.08, 2.46, 1.95, 1.65, 0.92]
        : [0.95, 1.38, 1.85, 2.15, 1.75, 1.52, 0.98]
    )
  );

  const bgXVw = useTransform(smoothScroll, (v) =>
    sampleStops(
      v,
      stopsRef.current,
      isDesktopRef.current
        ? [15, 3, 18, -4, -9, 12, 14]
        : [0, 3, 8, -4, -6, 5, 0]
    )
  );

  const bgYVh = useTransform(smoothScroll, (v) =>
    sampleStops(
      v,
      stopsRef.current,
      isDesktopRef.current
        ? [4, -2, -6, -2, -16, -5, 3]
        : [-4, -2, -5, -1, -12, -4, 0]
    )
  );

  const bgRotate = useTransform(smoothScroll, (v) =>
    sampleStops(
      v,
      stopsRef.current,
      isDesktopRef.current
        ? [0, -1.2, 1.6, -1.0, 1.2, -0.8, 0]
        : [0, -0.6, 0.8, -0.5, 0.6, -0.4, 0]
    )
  );

  const bgX = useMotionTemplate`${bgXVw}vw`;
  const bgY = useMotionTemplate`${bgYVh}vh`;

  // Keep portrait vividly visible (0.62 - 0.96) like the reference video!
  const portraitOpacity = useTransform(smoothScroll, (v) =>
    sampleStops(v, stopsRef.current, [0.96, 0.78, 0.72, 0.68, 0.64, 0.7, 0.92])
  );

  // Subtle dark readability scrim (never crushes portrait to black)
  const scrimOpacity = useTransform(smoothScroll, (v) =>
    sampleStops(v, stopsRef.current, [0.16, 0.34, 0.38, 0.42, 0.42, 0.36, 0.22])
  );

  // Secondary profile silhouette echo (strong in Hero & Contact)
  const echoOpacity = useTransform(smoothScroll, (v) =>
    sampleStops(v, stopsRef.current, [0.36, 0.16, 0.1, 0.08, 0.08, 0.16, 0.3])
  );
  const echoXVw = useTransform(smoothScroll, (v) =>
    sampleStops(v, stopsRef.current, [29, 22, 26, 10, -14, -10, 26])
  );
  const echoX = useMotionTemplate`${echoXVw}vw`;

  // Crimson rim glow intensity
  const rimGlowOpacity = useTransform(smoothScroll, (v) =>
    sampleStops(v, stopsRef.current, [0.85, 0.68, 0.65, 0.6, 0.58, 0.72, 0.85])
  );

  // Orbital Earth & satellite silhouette (Hero & NRSC Research)
  const orbitalOpacity = useTransform(smoothScroll, (v) =>
    sampleStops(v, stopsRef.current, [0.65, 0.16, 0.08, 0.06, 0.08, 0.48, 0.18])
  );

  const mainSrc = mainImageAvailable
    ? "/images/malik-character-main.jpg"
    : "/images/malik-hero-portrait.jpg";
  const profileSrc = profileImageAvailable
    ? "/images/malik-character-profile.jpg"
    : mainSrc;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {/* Orbital Earth & Satellite Silhouette */}
      <motion.div
        style={prefersReduced ? { opacity: 0.35 } : { opacity: orbitalOpacity }}
        className="absolute inset-0 hidden lg:block"
      >
        <div className="absolute -left-48 -top-56 h-[560px] w-[760px] rounded-full border border-sky-400/15 bg-[radial-gradient(circle_at_70%_70%,rgba(56,189,248,0.12),rgba(255,30,45,0.08)_45%,transparent_72%)] blur-xl" />
        <svg
          viewBox="0 0 180 110"
          className="absolute left-[26%] top-[9%] h-24 w-40 opacity-50 drop-shadow-[0_0_18px_rgba(255,30,45,0.3)]"
        >
          <g stroke="#B8AEB0" strokeWidth="1" fill="rgba(17,7,7,0.85)">
            <rect
              x="14"
              y="28"
              width="48"
              height="20"
              rx="2"
              transform="rotate(-18 38 38)"
            />
            <rect
              x="118"
              y="54"
              width="48"
              height="20"
              rx="2"
              transform="rotate(-18 142 64)"
            />
            <rect x="74" y="38" width="32" height="24" rx="4" stroke="#FF1E2D" />
            <circle cx="90" cy="50" r="5" fill="#FF1E2D" fillOpacity="0.65" />
          </g>
        </svg>
      </motion.div>

      {/* Secondary three-quarter profile depth silhouette */}
      <motion.div
        style={
          prefersReduced
            ? { opacity: 0.16 }
            : {
                x: echoX,
                opacity: echoOpacity,
              }
        }
        className="absolute inset-0 hidden items-center justify-center lg:flex"
      >
        <div className="relative h-[88vh] w-[62vh] overflow-hidden rounded-full [mask-image:radial-gradient(ellipse_at_center,black_34%,transparent_72%)]">
          <Image
            src={profileSrc}
            alt=""
            fill
            priority
            sizes="60vh"
            className="object-cover object-top brightness-90 contrast-110"
          />
        </div>
      </motion.div>

      {/* GIANT SCROLL-DRIVEN CINEMATIC CHARACTER LAYER */}
      <motion.div
        id="malik-scroll-character"
        style={
          prefersReduced
            ? { opacity: 0.55 }
            : {
                scale: bgScale,
                x: bgX,
                y: bgY,
                rotate: bgRotate,
                opacity: portraitOpacity,
                transformOrigin: isDesktop ? "50% 34%" : "50% 28%",
              }
        }
        className="absolute inset-0 will-change-transform"
      >
        <motion.div
          style={
            prefersReduced || !isDesktop
              ? undefined
              : { x: mouseShiftX, y: mouseShiftY }
          }
          className="relative h-full w-full"
        >
          <Image
            src={mainSrc}
            alt={`${PROFILE.displayName} — AI/ML Engineer`}
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-[50%_18%] [mask-image:linear-gradient(90deg,transparent_0%,black_14%,black_86%,transparent_100%)]"
          />
        </motion.div>
      </motion.div>

      {/* Crimson atmospheric rim glow */}
      <motion.div
        style={prefersReduced ? { opacity: 0.45 } : { opacity: rimGlowOpacity }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_60%_36%,rgba(255,30,45,0.24)_0%,rgba(255,77,97,0.1)_34%,rgba(91,7,18,0.14)_58%,transparent_82%)] mix-blend-screen"
      />

      {/* Directional readability vignette (keeps left text sharp without darkening face) */}
      <div
        className="absolute inset-0"
        style={{
          background: isDesktop
            ? "linear-gradient(90deg, rgba(8,3,3,0.88) 0%, rgba(8,3,3,0.52) 40%, rgba(8,3,3,0.08) 72%, rgba(8,3,3,0.28) 100%)"
            : "linear-gradient(180deg, rgba(8,3,3,0.32) 0%, rgba(8,3,3,0.5) 55%, rgba(8,3,3,0.88) 100%)",
        }}
      />

      {/* Balanced scroll-linked scrim */}
      <motion.div
        style={prefersReduced ? { opacity: 0.38 } : { opacity: scrimOpacity }}
        className="absolute inset-0 bg-[#080303]"
      />

      {/* Subtle bottom edge blend */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080303] to-transparent" />
    </div>
  );
}
