import type { ReactElement, ReactNode } from "react";

/**
 * Hand-authored technology logo marks.
 *
 * These are simplified, flat-vector interpretations of widely recognised
 * developer-technology logos — NOT official artwork, and not sourced from any
 * icon library or remote asset. Every mark is drawn inline on a 48×48 grid
 * using the technology's public brand colour(s) so it stays legible on the
 * dark smoked-glass tile it sits in. Concept marks with no public brand mark
 * (ML / AI / data / automation) are rendered in the metallic-gold accent so
 * they belong to this design language.
 *
 * The surrounding card supplies the accessible text label, so each mark is
 * purely decorative (`aria-hidden`).
 */

const FONT = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";

/** Metallic gold used for the concept glyphs that have no brand-mark owner. */
const GOLD = "#D9A928";
const GOLD_LIGHT = "#F1CB63";

export type TechLogoName =
  | "c"
  | "cpp"
  | "java"
  | "python"
  | "javascript"
  | "html5"
  | "css3"
  | "react"
  | "mysql"
  | "firebase"
  | "sql"
  | "git"
  | "github"
  | "vscode"
  | "androidstudio"
  | "arduino"
  | "esp32"
  | "machinelearning"
  | "ai"
  | "dataanalytics"
  | "automation";

const marks: Record<TechLogoName, ReactNode> = {
  /* --- Typographic marks on a brand-coloured tile ---------------------- */

  c: (
    <g>
      <rect x="6" y="6" width="36" height="36" rx="9" fill="#00599C" />
      <text
        x="24"
        y="24"
        fill="#FFFFFF"
        fontFamily={FONT}
        fontSize="26"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
      >
        C
      </text>
    </g>
  ),

  cpp: (
    <g>
      <rect x="6" y="6" width="36" height="36" rx="9" fill="#00599C" />
      <text
        x="24"
        y="24"
        fill="#FFFFFF"
        fontFamily={FONT}
        fontSize="15"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
      >
        C++
      </text>
    </g>
  ),

  javascript: (
    <g>
      <rect x="6" y="6" width="36" height="36" rx="9" fill="#F7DF1E" />
      <text
        x="25"
        y="26"
        fill="#000000"
        fontFamily={FONT}
        fontSize="19"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
      >
        JS
      </text>
    </g>
  ),

  /* --- Java: simplified coffee cup (orange) with blue steam ------------ */

  java: (
    <g>
      <ellipse cx="24" cy="40" rx="14" ry="2.4" fill="#E76F00" />
      <path
        d="M35 21 C39.8 21.6 39.8 29.4 35 30"
        fill="none"
        stroke="#E76F00"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M13 18 H35 L32.6 33.4 C32.2 36.1 30.1 38 27.4 38 H20.6 C17.9 38 15.8 36.1 15.4 33.4 Z"
        fill="#E76F00"
      />
      <path
        d="M19 5 C16.5 8.5 21.5 11 19 14.5"
        fill="none"
        stroke="#5382A1"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M29 5 C26.5 8.5 31.5 11 29 14.5"
        fill="none"
        stroke="#5382A1"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </g>
  ),

  /* --- Python: two-tone interlocking blocks with eyes ------------------ */

  python: (
    <g>
      <rect x="5" y="4" width="22" height="22" rx="7" fill="#3776AB" />
      <rect x="9" y="18" width="8" height="12" rx="3" fill="#3776AB" />
      <rect x="31" y="18" width="8" height="12" rx="3" fill="#FFD43B" />
      <rect x="21" y="22" width="22" height="22" rx="7" fill="#FFD43B" />
      <circle cx="12" cy="11" r="2.2" fill="#FFD43B" />
      <circle cx="36" cy="37" r="2.2" fill="#3776AB" />
    </g>
  ),

  /* --- HTML5 / CSS3: angled shield with a bold numeral ----------------- */

  html5: (
    <g>
      <path d="M8 5 H40 L36.7 40.5 L24 44 L11.3 40.5 Z" fill="#E34F26" />
      <path d="M24 5 H40 L36.7 40.5 L24 44 Z" fill="#F16529" />
      <text
        x="24"
        y="24"
        fill="#FFFFFF"
        fontFamily={FONT}
        fontSize="22"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
      >
        5
      </text>
    </g>
  ),

  css3: (
    <g>
      <path d="M8 5 H40 L36.7 40.5 L24 44 L11.3 40.5 Z" fill="#1572B6" />
      <path d="M24 5 H40 L36.7 40.5 L24 44 Z" fill="#33A9DC" />
      <text
        x="24"
        y="24"
        fill="#FFFFFF"
        fontFamily={FONT}
        fontSize="22"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
      >
        3
      </text>
    </g>
  ),

  /* --- React: nucleus with three orbiting ellipses --------------------- */

  react: (
    <g>
      <g fill="none" stroke="#61DAFB" strokeWidth="2.4">
        <ellipse cx="24" cy="24" rx="18" ry="7" />
        <ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" />
        <ellipse
          cx="24"
          cy="24"
          rx="18"
          ry="7"
          transform="rotate(120 24 24)"
        />
      </g>
      <circle cx="24" cy="24" r="4" fill="#61DAFB" />
    </g>
  ),

  /* --- MySQL: wordmark plate (teal + orange) --------------------------- */

  mysql: (
    <g>
      <rect x="6" y="6" width="36" height="36" rx="9" fill="#00758F" />
      <text
        x="24"
        y="24"
        fontFamily={FONT}
        fontSize="11"
        fontWeight="700"
        textAnchor="middle"
        dominantBaseline="central"
      >
        <tspan fill="#FFFFFF">My</tspan>
        <tspan fill="#F29111">SQL</tspan>
      </text>
    </g>
  ),

  /* --- Firebase: angular two-tone flame -------------------------------- */

  firebase: (
    <g>
      <path d="M23.5 4 L30.5 19 L40.5 13 L24 44 L7.5 35 Z" fill="#FFCA28" />
      <path d="M23.5 4 L7.5 35 L24 44 Z" fill="#F57C00" />
    </g>
  ),

  /* --- SQL: stacked database cylinder ---------------------------------- */

  sql: (
    <g>
      <path
        d="M10 13 V35 C10 38 16.3 40.5 24 40.5 C31.7 40.5 38 38 38 35 V13 Z"
        fill="#4479A1"
      />
      <ellipse cx="24" cy="13" rx="14" ry="5.5" fill="#5B9BD5" />
      <path
        d="M10 24 C10 27 16.3 29.5 24 29.5 C31.7 29.5 38 27 38 24"
        fill="none"
        stroke="#5B9BD5"
        strokeWidth="1.8"
        strokeOpacity="0.7"
      />
    </g>
  ),

  /* --- Git: diamond with a branch graph -------------------------------- */

  git: (
    <g>
      <path d="M24 5 L43 24 L24 43 L5 24 Z" fill="#F05032" />
      <g fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round">
        <path d="M24 16 V32" />
        <path d="M24 24 H32" />
      </g>
      <circle cx="24" cy="16" r="3.4" fill="#FFFFFF" />
      <circle cx="24" cy="32" r="3.4" fill="#FFFFFF" />
      <circle cx="33.5" cy="24" r="3.4" fill="#FFFFFF" />
    </g>
  ),

  /* --- GitHub: simplified octocat silhouette --------------------------- */

  github: (
    <path
      transform="scale(2)"
      fill="#E6E6E6"
      d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
    />
  ),

  /* --- VS Code: angular folded-ribbon monogram ------------------------- */

  vscode: (
    <g fill="#22A7F0">
      <path d="M36 4 L10 24 L36 44 L44 39 V9 Z" />
      <path d="M10 24 L4 19.5 V28.5 Z" />
    </g>
  ),

  /* --- Android Studio: robot head -------------------------------------- */

  androidstudio: (
    <g>
      <path d="M12 28 A12 12 0 0 1 36 28 Z" fill="#3DDC84" />
      <path
        d="M16.5 17.5 L13 12.5 M31.5 17.5 L35 12.5"
        fill="none"
        stroke="#3DDC84"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="18.5" cy="24" r="2" fill="#FFFFFF" />
      <circle cx="29.5" cy="24" r="2" fill="#FFFFFF" />
    </g>
  ),

  /* --- Arduino: infinity loop with + / − ------------------------------- */

  arduino: (
    <g>
      <g fill="none" stroke="#00979D" strokeWidth="3">
        <circle cx="15" cy="24" r="9" />
        <circle cx="33" cy="24" r="9" />
      </g>
      <g
        fill="none"
        stroke="#00979D"
        strokeWidth="2.4"
        strokeLinecap="round"
      >
        <path d="M29.5 24 H36.5 M33 20.5 V27.5" />
        <path d="M11.5 24 H18.5" />
      </g>
    </g>
  ),

  /* --- ESP32: chip outline with pins and an antenna -------------------- */

  esp32: (
    <g
      fill="none"
      stroke="#E7352C"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="12" y="16" width="24" height="18" rx="3" />
      <path d="M8 21 H12 M8 25 H12 M8 29 H12" />
      <path d="M36 21 H40 M36 25 H40 M36 29 H40" />
      <path d="M24 16 V12" />
      <path d="M20 12 Q24 4 28 12" />
      <path d="M16 12 Q24 -1 32 12" />
    </g>
  ),

  /* --- Concept marks (metallic gold) ----------------------------------- */

  machinelearning: (
    <g
      fill="none"
      stroke={GOLD}
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M24 9 C19 5 10 7 9.5 15 C5.5 17 5.5 24 9.5 26 C9 33 15 38 21 36 C22.5 39.5 26 39.5 27.5 36 C33.5 38 39.5 33 39 26 C43 24 43 17 39 15 C38.5 7 29 5 24 9 Z" />
      <path d="M24 9 V36" strokeWidth="2" />
      <path d="M18 16 Q22 18 19.5 23" strokeWidth="1.8" />
      <path d="M30 16 Q26 18 28.5 23" strokeWidth="1.8" />
      <path d="M20 31 Q24 29 28 31" strokeWidth="1.8" />
    </g>
  ),

  ai: (
    <g>
      <g stroke={GOLD} strokeWidth="1.6" strokeOpacity="0.55">
        <path d="M11 14 L24 19 M11 14 L24 29" />
        <path d="M11 24 L24 19 M11 24 L24 29" />
        <path d="M11 34 L24 19 M11 34 L24 29" />
        <path d="M24 19 L37 24 M24 29 L37 24" />
      </g>
      <g fill={GOLD}>
        <circle cx="11" cy="14" r="3" />
        <circle cx="11" cy="24" r="3" />
        <circle cx="11" cy="34" r="3" />
        <circle cx="24" cy="19" r="3" />
        <circle cx="24" cy="29" r="3" />
        <circle cx="37" cy="24" r="3.4" />
      </g>
    </g>
  ),

  dataanalytics: (
    <g>
      <g fill={GOLD}>
        <rect x="10" y="26" width="6" height="12" rx="1.5" />
        <rect x="20" y="20" width="6" height="18" rx="1.5" />
        <rect x="30" y="14" width="6" height="24" rx="1.5" />
      </g>
      <path
        d="M13 22 L23 16 L33 10"
        fill="none"
        stroke={GOLD_LIGHT}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="33" cy="10" r="2.4" fill={GOLD_LIGHT} />
    </g>
  ),

  automation: (
    <g>
      <g stroke={GOLD} strokeWidth="3" strokeLinecap="round">
        <path d="M27.5 24 H33" />
        <path d="M25.6 28.6 L29.5 32.5" />
        <path d="M21 30.5 V36" />
        <path d="M16.4 28.6 L12.5 32.5" />
        <path d="M14.5 24 H9" />
        <path d="M16.4 19.4 L12.5 15.5" />
        <path d="M21 17.5 V12" />
        <path d="M25.6 19.4 L29.5 15.5" />
      </g>
      <circle
        cx="21"
        cy="24"
        r="7"
        fill="none"
        stroke={GOLD}
        strokeWidth="2.6"
      />
      <circle cx="21" cy="24" r="2.6" fill={GOLD} />
      <g
        fill="none"
        stroke={GOLD}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M33 24 H42.5" />
        <path d="M39 20.5 L43 24 L39 27.5" />
      </g>
    </g>
  ),
};

export function TechLogo({
  name,
  className,
}: {
  name: TechLogoName;
  className?: string;
}): ReactElement {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden
      focusable={false}
    >
      {marks[name]}
    </svg>
  );
}
