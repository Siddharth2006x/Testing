/**
 * Central, editable personal data.
 *
 * NOTHING in this file is invented. Fields that were not supplied are left
 * empty on purpose and the UI hides the related element instead of faking it.
 */

export type Profile = {
  fullName: string;
  displayName: string;
  professionalTitle: string;
  secondaryTitle: string;
  specialisation: string;
  location: string;
  tagline: string;
  identity: string;
  availability: string;
  /** Set your professional address, e.g. "hello@yourdomain.com". Empty = hidden. */
  email: string;
  /** Put your CV at /public/cv.pdf and set "/cv.pdf" here to reveal the download button. */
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
  specialisation: "Artificial Intelligence & Machine Learning",
  location: "Mettupalayam, Coimbatore, Tamil Nadu, India",
  tagline: "Engineering Intelligence. Building the Future.",
  identity: "AI Engineer & Technology Enthusiast",
  availability: "Open to internships, collaborations and learning opportunities",
  email: "",
  cvUrl: "",

  hero: {
    eyebrow: "AI & ML Student",
    heading: "Siddharth",
    subheading: "AI & Machine Learning Student",
    description:
      "I'm passionate about building intelligent systems, developing innovative software solutions, and exploring the future of Artificial Intelligence and technology.",
    primaryCta: { label: "Explore My Projects", href: "#projects" },
    secondaryCta: { label: "Let's Connect", href: "#contact" },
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

export type SocialLink = {
  id: "github" | "linkedin" | "leetcode" | "mail";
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
    id: "leetcode",
    label: "LeetCode",
    handle: "Siddusiddharth",
    href: "https://leetcode.com/u/Siddusiddharth/",
  },
];

export const footer = {
  identity: "AI & ML Student | Software Developer | AI Automation Enthusiast",
  tagline: "Engineering Intelligence. Building the Future.",
  note: "Designed with curiosity. Built with technology.",
};
