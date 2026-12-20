"use client";

import { useCallback, useRef, type MouseEvent, type ReactNode } from "react";

import { Icon, type IconName } from "@/components/ui/Icon";
import { cn, prefersReducedMotion } from "@/lib/utils";

type Variant = "primary" | "glass" | "ghost";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  size?: "md" | "lg";
  icon?: IconName;
  iconPosition?: "left" | "right";
  className?: string;
  external?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  /** Magnetic travel in pixels. 0 disables the effect. */
  strength?: number;
};

/**
 * Buttons are pieces of glass too: a translucent body, a specular highlight
 * along the lit edge, an inner shadow for thickness and a slow sheen sweep.
 */
const variants: Record<Variant, string> = {
  primary: cn(
    "sheen-sweep text-white",
    "border border-white/25",
    "bg-[linear-gradient(142deg,rgba(72,146,255,0.92)_0%,rgba(47,123,255,0.82)_42%,rgba(56,225,255,0.62)_100%)]",
    "backdrop-blur-xl",
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.48),inset_0_-10px_22px_-12px_rgba(2,16,48,0.9),0_18px_46px_-18px_rgba(47,123,255,0.9)]",
    "hover:border-white/40",
    "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.58),inset_0_-10px_22px_-12px_rgba(2,16,48,0.85),0_24px_64px_-18px_rgba(56,225,255,0.75)]",
  ),
  glass: cn(
    "glass glass-hover text-white/92",
    "hover:text-white",
  ),
  ghost: cn(
    "text-muted border border-transparent",
    "hover:text-white hover:border-white/12 hover:bg-white/[0.05]",
  ),
};

const sizes = {
  md: "h-11 px-5 text-[0.86rem] gap-2",
  lg: "h-12 px-6 text-[0.92rem] gap-2.5 sm:h-[3.4rem] sm:px-7",
};

const iconSizes = {
  md: "size-4",
  lg: "size-[1.1rem]",
};

/**
 * CTA with a restrained magnetic pull. The visual content shifts a few pixels
 * toward the pointer; the hit area itself never moves, so it stays reliable.
 */
export function MagneticButton({
  children,
  href,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  className,
  external = false,
  disabled = false,
  ariaLabel,
  strength = 7,
}: Props) {
  const contentRef = useRef<HTMLSpanElement>(null);
  const rootRef = useRef<HTMLElement>(null);

  const handleMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      const node = contentRef.current;
      if (!node || strength === 0 || prefersReducedMotion()) return;

      const rect = event.currentTarget.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;

      node.style.transition = "transform 160ms ease-out";
      node.style.transform = `translate3d(${px * strength * 2}px, ${py * strength}px, 0)`;

      // Light travels across the glass as the pointer moves.
      rootRef.current?.style.setProperty("--sheen-x", `${(px + 0.5) * 100}%`);
      rootRef.current?.style.setProperty(
        "--sheen-y",
        `${(py + 0.5) * 100}%`,
      );
    },
    [strength],
  );

  const handleLeave = useCallback(() => {
    const node = contentRef.current;
    if (!node) return;
    node.style.transition = "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)";
    node.style.transform = "translate3d(0, 0, 0)";
  }, []);

  const content = (
    <>
      {icon && iconPosition === "left" ? (
        <Icon name={icon} className={cn(iconSizes[size], "shrink-0")} />
      ) : null}
      <span className="whitespace-nowrap">{children}</span>
      {icon && iconPosition === "right" ? (
        <Icon
          name={icon}
          className={cn(
            iconSizes[size],
            "shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5",
          )}
        />
      ) : null}
    </>
  );

  const sharedClass = cn(
    "group/btn relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium",
    "transition-[border-color,color,box-shadow,transform] duration-300 will-change-transform",
    "hover:-translate-y-0.5 active:translate-y-0",
    sizes[size],
    variants[variant],
    disabled && "pointer-events-none opacity-50",
    className,
  );

  const inner = (
    <span
      ref={contentRef}
      className="relative z-10 flex items-center justify-center"
      style={{ gap: "inherit" }}
    >
      {content}
    </span>
  );

  if (href) {
    return (
      <a
        ref={rootRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        aria-label={ariaLabel}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        className={sharedClass}
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={rootRef as React.RefObject<HTMLButtonElement>}
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={sharedClass}
    >
      {inner}
    </button>
  );
}
