import type { SVGProps } from "react";

/**
 * Lucide dropped brand icons in v1, so the social marks are hand-rolled here.
 * They share the same 24×24 grid and stroke/fill conventions as the rest of
 * the icon set.
 */

const base = {
  viewBox: "0 0 24 24",
  width: 20,
  height: 20,
  "aria-hidden": true,
  focusable: false,
} as const;

export function GithubMark({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...base}
      fill="currentColor"
      className={className}
      {...props}
      role="img"
      aria-label="GitHub"
    >
      <path d="M12 1.75a10.25 10.25 0 0 0-3.24 19.97c.51.1.7-.22.7-.49v-1.9c-2.85.62-3.45-1.2-3.45-1.2-.47-1.19-1.14-1.5-1.14-1.5-.93-.64.07-.63.07-.63 1.03.07 1.57 1.06 1.57 1.06.92 1.56 2.4 1.11 2.98.85.1-.66.36-1.11.65-1.37-2.27-.26-4.66-1.14-4.66-5.06 0-1.12.4-2.03 1.05-2.75-.11-.26-.46-1.3.1-2.71 0 0 .86-.28 2.81 1.05a9.7 9.7 0 0 1 5.12 0c1.95-1.33 2.8-1.05 2.8-1.05.57 1.41.21 2.45.11 2.71.66.72 1.05 1.63 1.05 2.75 0 3.93-2.4 4.8-4.68 5.05.37.32.7.94.7 1.9v2.82c0 .27.19.6.71.49A10.25 10.25 0 0 0 12 1.75Z" />
    </svg>
  );
}

export function LinkedinMark({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...base}
      fill="currentColor"
      className={className}
      {...props}
      role="img"
      aria-label="LinkedIn"
    >
      <path d="M6.94 5.5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.4 8.98h3.2v11.27H3.4V8.98Zm5.55 0h3.06v1.54h.05c.43-.78 1.47-1.6 3.03-1.6 3.24 0 3.84 2.05 3.84 4.72v6.61h-3.2v-5.86c0-1.4-.03-3.2-1.98-3.2-1.98 0-2.28 1.52-2.28 3.1v5.96h-3.2V8.98Z" />
    </svg>
  );
}

export function LeetCodeMark({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...base}
      fill="currentColor"
      className={className}
      {...props}
      role="img"
      aria-label="LeetCode"
    >
      <path d="M13.94 2.2a1.16 1.16 0 0 1 1.65 1.64l-2.5 2.5 3.2 3.2a1.16 1.16 0 0 1-1.64 1.65l-2.51-2.5-3.9 3.9a2.4 2.4 0 0 0 0 3.39l3.9 3.9 2.51-2.5a1.16 1.16 0 1 1 1.64 1.64l-2.5 2.5a2.4 2.4 0 0 1-3.39 0l-3.9-3.9a4.72 4.72 0 0 1 0-6.68l3.9-3.9 1.79-1.79Zm-2.7 6.2a1.16 1.16 0 0 1 1.64 1.65l-.42.42a1.16 1.16 0 1 1-1.64-1.64l.42-.43Z" />
      <path d="M15.6 16.1a1.16 1.16 0 0 1 1.64 0l1.2 1.2a1.16 1.16 0 0 1-1.64 1.65l-1.2-1.2a1.16 1.16 0 0 1 0-1.65Z" />
    </svg>
  );
}

export function InstagramMark({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...base}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
      role="img"
      aria-label="Instagram"
    >
      <rect x="3" y="3" width="18" height="18" rx="5.2" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.2" cy="6.8" r="1.05" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const brandIcons = {
  github: GithubMark,
  linkedin: LinkedinMark,
  instagram: InstagramMark,
  leetcode: LeetCodeMark,
} as const;

export type BrandIconName = keyof typeof brandIcons;
