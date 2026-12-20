"use client";

import {
  GithubMark,
  LeetCodeMark,
  LinkedinMark,
} from "@/components/ui/BrandIcons";
import { socials } from "@/data/profile";

const icons = {
  github: GithubMark,
  linkedin: LinkedinMark,
  leetcode: LeetCodeMark,
} as const;

type Props = {
  className?: string;
  orientation?: "vertical" | "horizontal";
};

export function SocialRail({ className, orientation = "vertical" }: Props) {
  const isVertical = orientation === "vertical";

  return (
    <ul
      className={`flex items-center ${isVertical ? "flex-col gap-3" : "flex-row gap-3"} ${className ?? ""}`}
    >
      {isVertical ? (
        <li
          aria-hidden
          className="mb-1 h-16 w-px bg-linear-to-b from-transparent via-cyan/50 to-transparent"
        />
      ) : null}

      {socials.map((social) => {
        const Mark = icons[social.id as keyof typeof icons];
        return (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`${social.label} — ${social.handle} (opens in a new tab)`}
              title={social.label}
              className="group grid size-11 place-items-center rounded-full border border-white/10 bg-white/[0.045] text-muted backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/45 hover:text-cyan"
            >
              <Mark className="size-[1.05rem]" />
            </a>
          </li>
        );
      })}

      {isVertical ? (
        <li
          aria-hidden
          className="mt-1 h-16 w-px bg-linear-to-t from-transparent via-cyan/50 to-transparent"
        />
      ) : null}
    </ul>
  );
}
