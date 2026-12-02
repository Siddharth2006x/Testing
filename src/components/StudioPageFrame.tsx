import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LiquidAtmosphere } from "@/components/LiquidAtmosphere";

interface StudioPageFrameProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children: ReactNode;
}

export function StudioPageFrame({
  eyebrow,
  title,
  description,
  children,
}: StudioPageFrameProps) {
  return (
    <div className="studio-page-surface relative isolate min-h-screen overflow-hidden bg-obsidian px-5 pb-20 pt-28 text-ivory sm:px-8 sm:pt-36">
      <LiquidAtmosphere />
      <div className="relative z-10 mx-auto max-w-7xl">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 text-xs text-stone transition-colors hover:text-ivory"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Home
        </Link>
        <header className="mb-10 mt-8 max-w-3xl sm:mb-14">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze sm:text-[11px]">
            {eyebrow}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.08] sm:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-stone sm:text-base">
            {description}
          </p>
        </header>
        {children}
      </div>
    </div>
  );
}
