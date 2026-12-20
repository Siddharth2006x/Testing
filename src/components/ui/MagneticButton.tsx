"use client";

import { useCallback, useRef, type MouseEvent, type ReactNode } from "react";

import { Icon, type IconName } from "@/components/ui/Icon";
import { cn, prefersReducedMotion } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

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

const variants: Record<Variant, string> = {
  primary:
    "text-white border border-electric/55 bg-linear-to-r from-electric/85 via-electric/70 to-cyan/60 shadow-[0_18px_45px_-20px_rgba(47,123,255,0.95)] hover:border-cyan/70 hover:shadow-[0_22px_60px_-18px_rgba(56,225,255,0.8)]",
  outline:
    "text-white/90 border border-white/12 bg-white/[0.045] backdrop-blur-md hover:border-cyan/45 hover:text-white hover:bg-white/[0.075]",
  ghost:
    "text-muted border border-transparent hover:text-white hover:border-white/10 hover:bg-white/[0.04]",
};

const sizes = {
  md: "h-11 px-5 text-[0.86rem] gap-2",
  lg: "h-12 px-6 text-[0.92rem] gap-2.5 sm:h-[3.35rem] sm:px-7",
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

  const handleMove = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      const node = contentRef.current;
      if (!node || strength === 0 || prefersReducedMotion()) return;
      const rect = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.transition = "transform 160ms ease-out";
      node.style.transform = `translate3d(${x * strength * 2}px, ${y * strength}px, 0)`;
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
    "group/btn relative inline-flex items-center justify-center overflow-hidden rounded-full font-medium transition-[background-color,border-color,color,box-shadow,transform] duration-300 will-change-transform",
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
