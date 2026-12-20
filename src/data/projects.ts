export type ProjectCategory = "ai-ml" | "software" | "web" | "automation";

export type ProjectStatus = "In Development" | "Concept / Development" | "Live Project";

export type Project = {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  summary: string;
  description: string;
  highlights: string[];
  stack: string[];
  status: ProjectStatus;
  statusNote: string;
  /** Repository link — only present when a real repository exists. */
  repo?: string;
  /** Live link — only present when a real deployment exists. */
  live?: string;
  /**
   * Optional path to your own concept artwork. Leave undefined to use the
   * generated placeholder — this site ships no third-party imagery.
   */
  preview?: string;
  previewCaption: string;
};

export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "ai-ml", label: "AI / ML" },
  { id: "software", label: "Software Development" },
  { id: "web", label: "Web Development" },
  { id: "automation", label: "Automation" },
];

export const projects: Project[] = [
  {
    id: "jarvis",
    index: "01",
    title: "JARVIS — AI Personal Assistant",
    category: "automation",
    categoryLabel: "Artificial Intelligence / Intelligent Automation",
    summary:
      "An AI-powered personal assistant inspired by futuristic intelligent systems.",
    description:
      "An AI-powered personal assistant project inspired by futuristic intelligent systems. The goal is to develop a conversational assistant capable of understanding natural language, reasoning, interacting with software and automating everyday digital workflows.",
    highlights: [
      "Conversational natural-language interaction",
      "Local model execution via Ollama",
      "Tool-calling for software and workflow automation",
      "API layer designed for desktop and web clients",
    ],
    stack: ["Python", "FastAPI", "Ollama", "LLMs", "JavaScript"],
    status: "In Development",
    statusNote:
      "Actively being built — features described are the project goal, not shipped functionality.",
    previewCaption: "Concept visual — illustrative only",
  },
  {
    id: "recycleconnect",
    index: "02",
    title: "RecycleConnect",
    category: "software",
    categoryLabel: "Full-Stack Application / Sustainability Technology",
    summary:
      "An e-waste management application concept with QR-based recycling verification.",
    description:
      "An e-waste management application concept designed to help users identify electronic waste, discover verified recycling centres and maintain digital recycling records with QR-based verification.",
    highlights: [
      "E-waste identification guidance",
      "Discovery of verified recycling centres",
      "Digital recycling record keeping",
      "QR-based verification flow",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3"],
    status: "Concept / Development",
    statusNote: "A concept under development — not a released application.",
    previewCaption: "Concept visual — illustrative only",
  },
  {
    id: "skyozark",
    index: "03",
    title: "SkyOzark",
    category: "web",
    categoryLabel: "Web Development / Digital Experience",
    summary:
      "A modern digital website project focused on premium visual design and immersive interfaces.",
    description:
      "A modern digital website project focused on premium visual design, immersive interfaces, interactive elements and advanced frontend experiences.",
    highlights: [
      "Premium editorial-grade visual design",
      "Immersive interactive interface elements",
      "Advanced frontend animation work",
      "Performance-conscious frontend architecture",
    ],
    stack: ["Next.js", "React", "TypeScript", "Three.js", "GSAP"],
    status: "Live Project",
    statusNote: "Published website project.",
    repo: "https://github.com/Siddharth2006x/skyozark",
    live: "https://skyozark.com/",
    previewCaption: "Concept visual — illustrative only",
  },
  {
    id: "portfolio",
    index: "04",
    title: "Personal Portfolio Website",
    category: "web",
    categoryLabel: "Creative Development / 3D Web Design",
    summary:
      "This site — an immersive 3D portfolio built with React Three Fiber and GSAP.",
    description:
      "An immersive personal portfolio showcasing technical skills, engineering projects, academic background and professional identity through interactive 3D graphics and futuristic UI design.",
    highlights: [
      "Procedural 3D neural processor built with React Three Fiber",
      "Scroll-driven cinematic section reveals with GSAP",
      "Interactive neural network visualisation in the AI Lab",
      "Accessible, reduced-motion aware and responsive throughout",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "GSAP",
    ],
    status: "In Development",
    statusNote: "Continuously iterated on as new work is completed.",
    previewCaption: "Concept visual — illustrative only",
  },
];
