import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  /** Stronger surface + border, for primary panels. */
  variant?: "soft" | "strong";
  /** Adds the cyan hover border/glow transition. */
  interactive?: boolean;
  as?: "div" | "article" | "li" | "section";
};

export function GlassCard({
  children,
  className,
  variant = "soft",
  interactive = false,
  as: Tag = "div",
}: GlassCardProps) {
  return (
    <Tag
      className={cn(
        "relative overflow-hidden rounded-3xl",
        variant === "strong" ? "glass-strong" : "glass",
        interactive && "glass-hover",
        className,
      )}
    >
      {/* top hairline highlight */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-cyan/50 to-transparent opacity-70"
      />
      {children}
    </Tag>
  );
}
