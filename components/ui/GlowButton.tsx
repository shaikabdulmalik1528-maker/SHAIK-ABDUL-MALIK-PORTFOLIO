"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "secondary" | "ghost";

interface BaseProps {
  variant?: Variant;
  className?: string;
  magnetic?: boolean;
  children: React.ReactNode;
}

type ButtonProps = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type AnchorProps = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-[#FF2438] to-[#5B0712] text-[#FFFFFF] border border-[#FF4D61]/60 shadow-[0_0_26px_rgba(255,36,56,0.32)] hover:shadow-[0_0_36px_rgba(255,36,56,0.52)] hover:brightness-110",
  secondary:
    "bg-[#110707]/85 text-[#FFFFFF] border border-white/15 backdrop-blur-md hover:border-[#FF2438]/65 hover:bg-[#FF2438]/12 hover:shadow-[0_0_24px_rgba(255,36,56,0.2)]",
  ghost:
    "bg-transparent text-[#B8AEB0] border border-white/12 hover:text-[#FFFFFF] hover:border-[#FF2438]/40 hover:bg-white/[0.04]",
};

export function GlowButton(props: ButtonProps | AnchorProps) {
  const prefersReduced = useReducedMotion();
  const variant = props.variant ?? "primary";
  const enableMagnetic = props.magnetic ?? true;

  const sharedClass = cn(
    "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF2438] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080303] disabled:opacity-50 disabled:pointer-events-none",
    variantClasses[variant],
    props.className
  );

  const motionProps = prefersReduced
    ? {}
    : {
        whileHover: { y: -2 },
        whileTap: { scale: 0.98 },
        transition: { duration: 0.18 },
      };

  const wrapMagnetic = (node: React.ReactNode) =>
    enableMagnetic ? <Magnetic>{node}</Magnetic> : node;

  if (typeof props.href === "string") {
    const { href, external, children, ...rest } = props;
    delete (rest as { className?: string }).className;
    delete (rest as { variant?: Variant }).variant;
    delete (rest as { magnetic?: boolean }).magnetic;

    const isDownload = Boolean((rest as { download?: unknown }).download);
    const shouldOpenNewTab = Boolean(
      !isDownload && (external || href.startsWith("http"))
    );

    if (
      external ||
      isDownload ||
      href.startsWith("http") ||
      href.startsWith("mailto:")
    ) {
      return wrapMagnetic(
        <motion.a
          href={href}
          target={shouldOpenNewTab ? "_blank" : undefined}
          rel={shouldOpenNewTab ? "noopener noreferrer" : undefined}
          className={sharedClass}
          {...motionProps}
          {...(rest as Record<string, unknown>)}
        >
          {children}
        </motion.a>
      );
    }

    return wrapMagnetic(
      <motion.div className="inline-flex" {...motionProps}>
        <Link href={href} className={sharedClass}>
          {children}
        </Link>
      </motion.div>
    );
  }

  const { children, ...buttonRest } = props;
  delete (buttonRest as { className?: string }).className;
  delete (buttonRest as { variant?: Variant }).variant;
  delete (buttonRest as { magnetic?: boolean }).magnetic;

  return wrapMagnetic(
    <motion.button
      className={sharedClass}
      {...motionProps}
      {...(buttonRest as Record<string, unknown>)}
    >
      {children}
    </motion.button>
  );
}
