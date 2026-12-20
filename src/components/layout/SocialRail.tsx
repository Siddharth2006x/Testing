"use client";

import { brandIcons } from "@/components/ui/BrandIcons";
import { markSocials } from "@/data/profile";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  orientation?: "vertical" | "horizontal";
  /** Adds the platform name under each mark — used on the contact page. */
  showLabels?: boolean;
};

/**
 * Social links.
 *
 * On the contact page the marks are larger and labelled; everywhere else they
 * render as a compact rail. The mark, the accessible name and the visible
 * label all come from the same social record, so a new profile only has to be
 * added once.
 */
export function SocialRail({
  className,
  orientation = "vertical",
  showLabels = false,
}: Props) {
  const isVertical = orientation === "vertical" && !showLabels;

  if (showLabels) {
    return (
      <ul className={cn("flex flex-wrap items-start gap-4", className)}>
        {markSocials.map((social) => {
          const Mark = brandIcons[social.id as keyof typeof brandIcons];
          return (
            <li key={social.id} className="flex flex-col items-center gap-2">
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${social.label} — ${social.handle} (opens in a new tab)`}
                className="glass-liquid glass-hover grid size-14 place-items-center rounded-2xl text-gold-light/90 transition-colors duration-300 hover:text-gold-light"
              >
                <Mark className="size-[1.35rem]" />
              </a>
              <span className="text-[0.72rem] text-muted">{social.label}</span>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <ul
      className={cn(
        "flex items-center",
        isVertical ? "flex-col gap-3" : "flex-row gap-3",
        className,
      )}
    >
      {isVertical ? (
        <li
          aria-hidden
          className="mb-1 h-16 w-px bg-linear-to-b from-transparent via-gold/50 to-transparent"
        />
      ) : null}

      {markSocials.map((social) => {
        const Mark = brandIcons[social.id as keyof typeof brandIcons];
        return (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${social.label} — ${social.handle} (opens in a new tab)`}
              title={social.label}
              className="glass glass-hover group grid size-11 place-items-center rounded-full text-muted transition-colors duration-300 hover:text-gold-light"
            >
              <Mark className="size-[1.05rem]" />
            </a>
          </li>
        );
      })}

      {isVertical ? (
        <li
          aria-hidden
          className="mt-1 h-16 w-px bg-linear-to-t from-transparent via-gold/50 to-transparent"
        />
      ) : null}
    </ul>
  );
}
