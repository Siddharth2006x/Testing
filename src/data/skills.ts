export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** Rendered as an animated 3D accent colour in the skills scene. */
  accent: "electric" | "cyan" | "mint" | "violet";
  items: string[];
};

/**
 * Only verified skills are listed. No proficiency percentages or ratings are
 * shown because none were provided.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    description: "Core languages used for problem solving and application development.",
    icon: "code",
    accent: "electric",
    items: ["Python", "C", "C++", "Java", "JavaScript"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Academic and self-directed study in intelligent systems.",
    icon: "brain",
    accent: "cyan",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Analytics",
      "Intelligent Automation",
      "Large Language Model concepts",
    ],
  },
  {
    id: "web",
    title: "Web Development",
    description: "Building interfaces and modern React-based applications.",
    icon: "layout",
    accent: "mint",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React fundamentals",
      "Next.js fundamentals",
    ],
  },
  {
    id: "database",
    title: "Database Technologies",
    description: "Storing, querying and syncing application data.",
    icon: "database",
    accent: "violet",
    items: ["MySQL", "Firebase"],
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Day-to-day tooling for building and shipping code.",
    icon: "wrench",
    accent: "electric",
    items: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Android Studio",
      "Arduino IDE",
    ],
  },
  {
    id: "hardware",
    title: "Hardware & Embedded Systems",
    description: "Prototyping physical computing projects.",
    icon: "cpu",
    accent: "cyan",
    items: ["Arduino", "ESP32"],
  },
  {
    id: "interests",
    title: "Other Technical Interests",
    description: "Areas of active exploration and study.",
    icon: "compass",
    accent: "mint",
    items: [
      "Robotics",
      "Network Security",
      "Ethical Hacking fundamentals",
      "AI Agents",
      "Software Automation",
    ],
  },
];
