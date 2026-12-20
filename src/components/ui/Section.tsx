import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionProps = {
  id: string;
  children: ReactNode;
  className?: string;
  /** Accessible name for the section landmark. */
  label?: string;
  labelledBy?: string;
};

export function Section({
  id,
  children,
  className,
  label,
  labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      aria-labelledby={labelledBy}
      className={cn(
        "relative mx-auto w-full max-w-[86rem] scroll-mt-28 px-5 py-16 sm:px-6 md:py-24 lg:py-28",
        className,
      )}
    >
      {children}
    </section>
  );
}
