import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The five glass materials from the design system. They share one lighting
 * model but differ in transparency, blur depth and how metallic the edge is,
 * so no two surfaces read as the same material.
 */
export type GlassMaterial =
  | "crystal"
  | "frosted"
  | "liquid"
  | "smoked"
  | "metal";

const materialClass: Record<GlassMaterial, string> = {
  crystal: "glass-crystal",
  frosted: "glass-frosted",
  liquid: "glass-liquid",
  smoked: "glass-smoked",
  metal: "glass-metal",
};

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  material?: GlassMaterial;
  /** Lifts and lights up under the pointer. */
  interactive?: boolean;
  as?: "div" | "article" | "li" | "section";
};

/**
 * The canonical glass panel.
 *
 * The material itself (translucent body, backdrop blur, specular edge and
 * refractive rim) lives in `globals.css` so it applies to every glass surface;
 * this component is the composable wrapper that picks the right material.
 */
export function GlassCard({
  children,
  className,
  material = "frosted",
  interactive = false,
  as: Tag = "div",
}: GlassCardProps) {
  return (
    <Tag
      className={cn(
        "relative overflow-hidden rounded-3xl",
        materialClass[material],
        interactive && "glass-hover",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
