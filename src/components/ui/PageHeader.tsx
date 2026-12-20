import type { ReactNode } from "react";

import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type PageHeaderProps = {
  /** Small tracked label above the title, e.g. "Skills and technologies". */
  eyebrow: string;
  /** Rendered in the engraved serif face — the cinematic page title. */
  title: string;
  /** Supporting line under the title. */
  description?: string;
  /** Buttons, links or metadata chips. */
  actions?: ReactNode;
  /** Optional 3D or illustrative slot beside the copy on large screens. */
  visual?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

/**
 * The opening band of every route.
 *
 * It deliberately shares one rhythm across the whole site: the same top
 * spacing that clears the floating navigation, the same eyebrow treatment and
 * the same serif title scale, so navigating between pages feels like moving
 * within one object rather than loading unrelated documents.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  visual,
  align = "left",
  className,
}: PageHeaderProps) {
  const hasVisual = Boolean(visual);
  const centered = align === "center";

  return (
    <header
      className={cn(
        "relative mx-auto w-full max-w-[86rem] px-4 pt-32 sm:px-6 sm:pt-36 lg:pt-40",
        className,
      )}
    >
      <div
        className={cn(
          "grid items-center gap-10",
          hasVisual && "lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-14",
        )}
      >
        <div
          className={cn(
            "flex flex-col gap-5",
            centered && "items-center text-center",
          )}
        >
          <Reveal className="flex flex-col gap-5">
            <span className="inline-flex w-fit items-center gap-2.5 font-mono text-[0.66rem] font-medium tracking-[0.34em] text-gold-light/85 uppercase">
              <span aria-hidden className="h-px w-6 bg-gold/70" />
              {eyebrow}
            </span>

            <h1 className="font-serif text-[2.6rem] leading-[1.02] font-semibold text-balance sm:text-6xl lg:text-[4.3rem]">
              <span className="text-gradient">{title}</span>
            </h1>

            {description ? (
              <p
                className={cn(
                  "max-w-2xl text-[0.95rem] leading-relaxed text-muted sm:text-lg",
                  centered && "mx-auto",
                )}
              >
                {description}
              </p>
            ) : null}
          </Reveal>

          {actions ? (
            <Reveal
              delay={0.08}
              className={cn(
                "flex flex-wrap items-center gap-3",
                centered && "justify-center",
              )}
            >
              {actions}
            </Reveal>
          ) : null}
        </div>

        {hasVisual ? (
          <div className="relative h-[16rem] sm:h-[20rem] lg:h-[26rem]">
            {visual}
          </div>
        ) : null}
      </div>
    </header>
  );
}
