"use client";

import Link from "next/link";
import { useCallback, useRef, type MouseEvent, type ReactNode } from "react";

import { Icon, type IconName } from "@/components/ui/Icon";
import { cn, prefersReducedMotion } from "@/lib/utils";

/**
 * The three button tiers from the design system:
 *
 *   primary    metallic golden glass — the one unambiguous call to action
 *   secondary  transparent smoked glass with a subtle golden border
 *   tertiary   minimal text with an animated golden underline
 *
 * Gold is spent here on purpose: these are the elements the visitor is meant
 * to act on, so they are the only places a full gold fill is allowed.
 */
type Variant = "primary" | "secondary" | "tertiary";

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
  download?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  /** Magnetic travel in pixels. 0 disables the effect. */
  strength?: number;
};

const variants: Record<Variant, string> = {
  primary: cn(
    "sheen-sweep text-obsidian font-semibold",
    "border border-gold-light/70",
    "bg-[linear-gradient(142deg,#fbe7a4_0%,#f8d77a_22%,#d9a928_58%,#a87f14_100%)]",
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.72),inset_0_-10px_22px_-12px_rgba(74,52,4,0.72),0_16px_40px_-18px_rgba(217,169,40,0.85)]",
    "hover:border-gold-light",
    "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-10px_22px_-12px_rgba(74,52,4,0.6),0_22px_56px_-16px_rgba(255,201,74,0.9)]",
  ),
  secondary: cn(
    "glass-smoked glass-hover text-fg/92",
    "hover:text-white",
  ),
  tertiary: cn(
    "gold-underline rounded-none border-transparent bg-transparent px-1 text-muted",
    "hover:text-gold-light",
  ),
};

const sizes = {
  md: "h-11 px-5 text-[0.86rem] gap-2",
  lg: "h-12 px-6 text-[0.92rem] gap-2.5 sm:h-[3.4rem] sm:px-7",
};

const tertiarySizes = {
  md: "h-8 px-1 text-[0.86rem] gap-2",
  lg: "h-10 px-1 text-[0.92rem] gap-2.5",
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
  download = false,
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

  const isTertiary = variant === "tertiary";

  const sharedClass = cn(
    "group/btn relative inline-flex items-center justify-center overflow-hidden font-medium",
    isTertiary ? "rounded-sm" : "rounded-full",
    "transition-[border-color,color,box-shadow,transform] duration-300 will-change-transform",
    !isTertiary && "hover:-translate-y-0.5 active:translate-y-0",
    isTertiary ? tertiarySizes[size] : sizes[size],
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
    /*
      Internal routes go through `next/link` so the router owns the base path
      and the trailing slash. A bare anchor would drop the repository prefix on
      a GitHub Pages deployment and land on a 404.
    */
    if (!external && href.startsWith("/")) {
      return (
        <Link
          ref={rootRef as React.RefObject<HTMLAnchorElement>}
          href={href}
          aria-label={ariaLabel}
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          download={download || undefined}
          className={sharedClass}
          onClick={onClick}
        >
          {inner}
        </Link>
      );
    }

    return (
      <a
        ref={rootRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        aria-label={ariaLabel}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        download={download || undefined}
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
