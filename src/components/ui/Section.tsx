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
        "relative mx-auto w-full max-w-[80rem] scroll-mt-28 px-5 py-20 sm:px-8 md:py-28 lg:py-32",
        className,
      )}
    >
      {children}
    </section>
  );
}
