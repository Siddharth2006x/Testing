import { achievements } from "@/data/achievements";
import { education } from "@/data/education";

export type JourneyKind = "education" | "professional";

export type JourneyEntry = {
  id: string;
  kind: JourneyKind;
  /** Badge shown on the right of each timeline card. */
  kindLabel: string;
  period: string;
  title: string;
  institution: string;
  detail: string;
  icon: string;
  /** Verified academic figure, when one exists. */
  result?: { label: string; value: string };
  /** Sorted ascending by this key — start year of the entry. */
  sortKey: number;
};

const kindLabels: Record<JourneyKind, string> = {
  education: "Education",
  professional: "Professional Learning",
};

const sortKeys: Record<string, number> = {
  sslc: 2021,
  "diploma-ece": 2022,
  "ibm-skillsbuild": 2023.5,
  "be-ai-ml": 2024,
  "botkov-training": 2026.5,
};

/**
 * One chronological timeline assembled from the verified education and
 * achievement records — no separate copy of the content lives here.
 */
export const journey: JourneyEntry[] = [
  ...education.map((entry) => ({
    id: entry.id,
    kind: "education" as const,
    kindLabel: kindLabels.education,
    period: entry.period,
    title: entry.qualification,
    institution: entry.institution,
    detail: entry.detail,
    icon: entry.icon,
    result: entry.result,
    sortKey: sortKeys[entry.id] ?? 0,
  })),
  ...achievements.map((entry) => ({
    id: entry.id,
    kind: "professional" as const,
    kindLabel: kindLabels.professional,
    period: entry.period ?? "Date not recorded",
    title: entry.title,
    institution: entry.issuer ?? "",
    detail: entry.description,
    icon: entry.kind === "certification" ? "award" : "bot",
    sortKey: sortKeys[entry.id] ?? 0,
  })),
].sort((a, b) => a.sortKey - b.sortKey);

export const educationEntries = journey.filter((entry) => entry.kind === "education");
export const professionalEntries = journey.filter(
  (entry) => entry.kind === "professional",
);

export const journeyNote =
  "Every entry above is a verified academic record or a completed learning experience. No professional employment history is listed because none has been undertaken yet.";
