export type EducationEntry = {
  id: string;
  qualification: string;
  institution: string;
  period: string;
  location?: string;
  detail: string;
  /** Only verified academic figures are listed. */
  result?: { label: string; value: string };
  status: "current" | "completed";
  icon: string;
};

export const education: EducationEntry[] = [
  {
    id: "be-ai-ml",
    qualification: "B.E. Artificial Intelligence & Machine Learning",
    institution: "KGiSL Institute of Technology",
    period: "2024 – 2028",
    detail:
      "Bachelor of Engineering specialising in Artificial Intelligence and Machine Learning, covering programming, data analytics, machine learning and intelligent system design.",
    result: { label: "Current CGPA", value: "7.8" },
    status: "current",
    icon: "brain",
  },
  {
    id: "diploma-ece",
    qualification: "Diploma — Electronics & Communication Engineering",
    institution: "Nanjiah Lingammal Polytechnic College",
    period: "2022 – 2025",
    detail:
      "Diploma in Electronics and Communication Engineering — foundations in electronics, communication systems and embedded hardware.",
    result: { label: "Diploma Percentage", value: "74%" },
    status: "completed",
    icon: "cpu",
  },
  {
    id: "sslc",
    qualification: "SSLC — Secondary School Education",
    institution: "Mahajana Higher Secondary School",
    period: "2021 – 2022",
    detail:
      "Completed secondary school education, the foundation for the engineering pathway that followed.",
    result: { label: "SSLC Percentage", value: "57%" },
    status: "completed",
    icon: "graduation",
  },
];
