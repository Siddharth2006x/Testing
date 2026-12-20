import type { TechLogoName } from "@/components/ui/TechLogo";

export type SkillItem = {
  name: string;
  /** Hand-authored mark from `ui/TechLogo`. */
  logo: TechLogoName;
};

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  icon: string;
  items: SkillItem[];
};

/**
 * Only verified skills are listed. There are deliberately no proficiency
 * percentages or star ratings — none were supplied, and inventing them would
 * misrepresent ability.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    description: "Core languages used for problem solving and application development.",
    icon: "code",
    items: [
      { name: "C", logo: "c" },
      { name: "C++", logo: "cpp" },
      { name: "Java", logo: "java" },
      { name: "Python", logo: "python" },
      { name: "JavaScript", logo: "javascript" },
    ],
  },
  {
    id: "web",
    title: "Web Development",
    description: "Building interfaces and modern React-based applications.",
    icon: "layout",
    items: [
      { name: "HTML5", logo: "html5" },
      { name: "CSS3", logo: "css3" },
      { name: "JavaScript", logo: "javascript" },
      { name: "React", logo: "react" },
    ],
  },
  {
    id: "ai-ml",
    title: "Artificial Intelligence",
    description: "Academic and self-directed study in intelligent systems.",
    icon: "brain",
    items: [
      { name: "Machine Learning", logo: "machinelearning" },
      { name: "AI", logo: "ai" },
      { name: "Data Analytics", logo: "dataanalytics" },
      { name: "AI Automation", logo: "automation" },
    ],
  },
  {
    id: "database",
    title: "Database Technologies",
    description: "Storing, querying and syncing application data.",
    icon: "database",
    items: [
      { name: "MySQL", logo: "mysql" },
      { name: "Firebase", logo: "firebase" },
      { name: "SQL", logo: "sql" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    description: "Day-to-day tooling for building and shipping code.",
    icon: "wrench",
    items: [
      { name: "Git", logo: "git" },
      { name: "GitHub", logo: "github" },
      { name: "VS Code", logo: "vscode" },
      { name: "Android Studio", logo: "androidstudio" },
    ],
  },
  {
    id: "hardware",
    title: "Hardware & Embedded",
    description: "Prototyping physical computing projects.",
    icon: "cpu",
    items: [
      { name: "Arduino", logo: "arduino" },
      { name: "ESP32", logo: "esp32" },
    ],
  },
];

/** Areas of active exploration — listed honestly as interests, not as skills. */
export const exploringAreas: { id: string; label: string; icon: string }[] = [
  { id: "robotics", label: "Robotics", icon: "cpu" },
  { id: "network-security", label: "Network Security", icon: "shield" },
  { id: "ethical-hacking", label: "Ethical Hacking fundamentals", icon: "terminal" },
  { id: "ai-agents", label: "AI Agents", icon: "bot" },
  { id: "llms", label: "Large Language Model concepts", icon: "message" },
  { id: "nextjs", label: "Next.js fundamentals", icon: "layers" },
  { id: "software-automation", label: "Software Automation", icon: "workflow" },
  { id: "arduino-ide", label: "Arduino IDE", icon: "wrench" },
];

export const skillsNote =
  "Every entry above reflects study, coursework or hands-on project work. No proficiency scores are published because none have been formally assessed.";
