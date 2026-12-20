import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  /** Denser surface for primary panels; softer for secondary content. */
  variant?: "soft" | "strong";
  /** Lifts and lights up under the pointer. */
  interactive?: boolean;
  as?: "div" | "article" | "li" | "section";
};

/**
 * The canonical Liquid Glass panel.
 *
 * The material itself (translucent body, backdrop blur, specular edge and
 * refractive rim) lives in `globals.css` so it applies to every glass surface;
 * this component is the composable wrapper that picks the right variants.
 */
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
      {children}
    </Tag>
  );
}
