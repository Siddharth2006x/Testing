/**
 * Central, editable personal data.
 *
 * NOTHING in this file is invented. Fields that were not supplied are left
 * empty on purpose and the UI states that plainly instead of faking it.
 */

export type Profile = {
  fullName: string;
  displayName: string;
  professionalTitle: string;
  secondaryTitle: string;
  /** The line shown under the name on the hero. */
  roles: string[];
  specialisation: string;
  location: string;
  /** The brand statement that anchors the whole site. */
  brandStatement: string;
  brandSupport: string;
  identity: string;
  availability: string;
  /** Published professional address. */
  email: string;
  /**
   * A published CV file. Empty on purpose — no PDF has been supplied, and the
   * resume page offers a genuine print-to-PDF export instead of a dead link.
   */
  cvUrl: string;
  hero: {
    eyebrow: string;
    heading: string;
    subheading: string;
    description: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
  };
  about: {
    intro: string;
    paragraphs: string[];
    focusAreas: { title: string; description: string }[];
  };
  careerObjective: string;
};

export const profile: Profile = {
  fullName: "Siddharth P",
  displayName: "Siddharth",
  professionalTitle: "AI & ML Student",
  secondaryTitle: "Software Developer",
  roles: [
    "AI & Machine Learning Student",
    "Software Developer",
    "AI Automation Enthusiast",
  ],
  specialisation: "Artificial Intelligence & Machine Learning",
  location: "Mettupalayam, Coimbatore, Tamil Nadu, India",
  brandStatement: "Beyond The Code.",
  brandSupport:
    "Turning ideas into intelligent solutions through code, creativity and technology.",
  identity: "AI & ML Student | Software Developer | AI Automation Enthusiast",
  availability: "Open to internships, collaborations and learning opportunities",
  email: "siddharth2006x@gmail.com",
  cvUrl: "",

  hero: {
    eyebrow: "Welcome to my world",
    heading: "Hi, I'm Siddharth P.",
    subheading: "AI & Machine Learning Student",
    description:
      "Turning ideas into intelligent solutions through code, creativity and technology.",
    primaryCta: { label: "Explore My Work", href: "/projects" },
    secondaryCta: { label: "Download Resume", href: "/resume" },
  },

  about: {
    intro:
      "Third-year B.E. student specialising in Artificial Intelligence and Machine Learning, focused on turning ideas into practical, working technology.",
    paragraphs: [
      "I'm Siddharth P, a third-year Bachelor of Engineering student specialising in Artificial Intelligence and Machine Learning at KGiSL Institute of Technology.",
      "I am passionate about Artificial Intelligence, Machine Learning, software development, intelligent automation, robotics and emerging technologies.",
      "My interests include developing intelligent applications, building AI-powered solutions, exploring Large Language Models and creating innovative software products.",
      "I enjoy transforming ideas into practical technology solutions through programming, experimentation and continuous learning.",
      "My long-term ambition is to build advanced intelligent systems capable of understanding natural language, reasoning, automating complex workflows and interacting with real-world applications.",
      "I believe in continuous learning, creative problem-solving and building technology that makes a meaningful difference.",
    ],
    focusAreas: [
      {
        title: "Intelligent Systems",
        description:
          "Artificial Intelligence and Machine Learning foundations applied to real application problems.",
      },
      {
        title: "Software Development",
        description:
          "Programming, web development and modern React-based application delivery.",
      },
      {
        title: "AI Automation",
        description:
          "Exploring intelligent automation, AI agents and LLM-based workflows.",
      },
      {
        title: "Hardware & Embedded",
        description:
          "Arduino and ESP32 experimentation bridging software with physical systems.",
      },
    ],
  },

  careerObjective:
    "To become an accomplished AI and Machine Learning Engineer by developing intelligent applications, advanced automation systems and innovative software products. I aim to combine engineering knowledge, creativity and emerging technologies to solve real-world problems and build impactful technology solutions.",
};

/** What I am working towards — shown on the About page. */
export const ambitionStatement = {
  title: "Aspiring AI Entrepreneur",
  body: "The long-term goal is not just to write software but to build products around it — intelligent systems that understand natural language, reason about a problem, automate the work around it and meet people where they already are.",
};

export type SocialId = "github" | "linkedin" | "instagram" | "leetcode" | "mail";

export type SocialLink = {
  id: SocialId;
  label: string;
  handle: string;
  href: string;
};

export const socials: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "Siddharth2006x",
    href: "https://github.com/Siddharth2006x",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Siddharth P",
    href: "https://www.linkedin.com/in/siddharth-p-14386a2a5/",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "siddharth2006x",
    href: "https://www.instagram.com/siddharth2006x/",
  },
  {
    id: "leetcode",
    label: "LeetCode",
    handle: "Siddusiddharth",
    href: "https://leetcode.com/u/Siddusiddharth/",
  },
];

/** Socials that carry a platform mark; email is handled separately. */
export const markSocials = socials.filter((social) => social.id !== "mail");

export const footer = {
  identity: "AI & ML Student | Software Developer | AI Automation Enthusiast",
  brandStatement: "Beyond The Code.",
  note: "Designed with curiosity. Built with technology.",
};
