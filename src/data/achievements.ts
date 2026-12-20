export type AchievementKind =
  | "certification"
  | "training"
  | "workshop"
  | "internship"
  | "event";

export type Achievement = {
  id: string;
  kind: AchievementKind;
  title: string;
  issuer?: string;
  period?: string;
  description: string;
  tags: string[];
  /** Add a certificate / proof URL to turn this into a verified link. */
  credentialUrl?: string;
};

/**
 * Verified entries only. Where a credential link has not been supplied the
 * card states so explicitly instead of showing a dead button.
 */
export const achievements: Achievement[] = [
  {
    id: "ibm-skillsbuild",
    kind: "certification",
    title: "IBM SkillsBuild — Certifications & Learning Tracks",
    issuer: "IBM SkillsBuild",
    period: "August 2023",
    description:
      "Completed learning tracks and certifications across the following areas on the IBM SkillsBuild platform.",
    tags: ["Emerging Technologies", "Data Analytics", "Artificial Intelligence", "Cybersecurity"],
  },
  {
    id: "botkov-training",
    kind: "training",
    title: "Training / Learning Experience",
    issuer: "Botkov.ai",
    period: "June 2026",
    description:
      "Training and learning experience focused on applied AI and emerging technology practice.",
    tags: ["Artificial Intelligence", "Applied Learning"],
  },
];

export const achievementKindLabels: Record<AchievementKind, string> = {
  certification: "Certification",
  training: "Training",
  workshop: "Workshop",
  internship: "Internship",
  event: "Technical Event",
};

/** Empty sections are rendered as an editable structure, never faked. */
export const achievementsEmptyNote =
  "No further entries have been added yet. Internships, workshops and technical events will be listed here once they are completed and verified.";
