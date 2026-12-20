export type LabArea = {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** Relative weight used for the illustrative node cluster size. */
  weight: number;
};

/**
 * Areas of interest shown in the AI Lab. The 3D visualisation is illustrative
 * and is explicitly not presented as a running model.
 */
export const labAreas: LabArea[] = [
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    description: "Foundations of intelligent systems, search, reasoning and knowledge representation.",
    icon: "brain",
    weight: 1,
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    description: "Supervised and unsupervised learning, model evaluation and practical pipelines.",
    icon: "chart",
    weight: 0.95,
  },
  {
    id: "large-language-models",
    title: "Large Language Models",
    description: "How modern language models are trained, prompted and integrated into products.",
    icon: "message",
    weight: 0.9,
  },
  {
    id: "intelligent-agents",
    title: "Intelligent Agents",
    description: "Agent architectures, tool use, planning loops and autonomous task execution.",
    icon: "bot",
    weight: 0.85,
  },
  {
    id: "ai-automation",
    title: "AI Automation",
    description: "Wiring models into workflows so real, repetitive work happens automatically.",
    icon: "workflow",
    weight: 0.8,
  },
  {
    id: "robotics",
    title: "Robotics",
    description: "Bridging software intelligence with sensors, actuators and embedded control.",
    icon: "cpu",
    weight: 0.7,
  },
  {
    id: "computer-vision",
    title: "Computer Vision",
    description: "Image understanding, feature extraction and visual model deployment.",
    icon: "eye",
    weight: 0.75,
  },
];

export const labDisclaimer =
  "The visualisation on this page is an illustrative, generative 3D network built with React Three Fiber. It is a design artefact, not a running AI model or live dataset.";
