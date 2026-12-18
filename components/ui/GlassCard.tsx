import React from "react";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "./SpotlightCard";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlight?: boolean;
  hoverGlow?: boolean;
}

export function GlassCard({
  children,
  className,
  spotlight = true,
  hoverGlow = true,
  ...props
}: GlassCardProps) {
  return (
    <SpotlightCard
      enableSpotlight={spotlight}
      className={cn(
        "p-6",
        hoverGlow &&
          "hover:border-[#ff1e2d]/30 hover:shadow-[0_14px_40px_rgba(255,30,45,0.12)]",
        className
      )}
      {...props}
    >
      {children}
    </SpotlightCard>
  );
}

