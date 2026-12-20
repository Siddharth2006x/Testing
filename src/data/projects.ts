export type ProjectCategory =
  | "ai-ml"
  | "software"
  | "web"
  | "automation"
  | "undocumented";

export type ProjectStatus =
  | "In Development"
  | "Concept / Development"
  | "Live Project"
  | "Documentation Pending";

/**
 * The reusable case-study body. Every field here is either taken directly from
 * supplied project information or is a factual statement about the project's
 * current state — nothing is invented to fill a template.
 */
export type CaseStudy = {
  overview: string;
  problem: string;
  objectives: string[];
  solution: string;
  features: string[];
  architecture: string;
  implementation: string;
  /** Honest statement of where the work currently stands. */
  outcomes: string[];
};

export type Project = {
  id: string;
  index: string;
  title: string;
  /** Short line under the title on the detail page. */
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  summary: string;
  stack: string[];
  status: ProjectStatus;
  /** Why the project is in this state — always shown, never hidden. */
  statusNote: string;
  /** Repository link — only present when a real repository exists. */
  repo?: string;
  /** Live link — only present when a real deployment exists. */
  live?: string;
  /** Present only when verified detail exists. */
  caseStudy?: CaseStudy;
  /**
   * Shown instead of a case study when no verified detail has been supplied.
   * The entry stays listed and explicitly unembellished.
   */
  pendingNote?: string;
};

export const projectCategories: {
  id: "all" | ProjectCategory;
  label: string;
}[] = [
  { id: "all", label: "All Work" },
  { id: "ai-ml", label: "AI / ML" },
  { id: "software", label: "Software" },
  { id: "web", label: "Web" },
  { id: "automation", label: "Automation" },
  { id: "undocumented", label: "Documentation Pending" },
];

export const projects: Project[] = [
  {
    id: "jarvis",
    index: "01",
    title: "J.A.R.V.I.S.",
    subtitle: "An AI-powered personal assistant inspired by futuristic intelligent systems.",
    category: "automation",
    categoryLabel: "Artificial Intelligence / Intelligent Automation",
    summary:
      "An AI-powered personal assistant inspired by futuristic intelligent systems.",
    stack: ["Python", "FastAPI", "Ollama", "LLMs", "JavaScript"],
    status: "In Development",
    statusNote:
      "Actively being built — the features described are the project goal, not shipped functionality.",
    caseStudy: {
      overview:
        "J.A.R.V.I.S. is an AI-powered personal assistant project inspired by futuristic intelligent systems. The aim is a conversational assistant that understands natural language, reasons over a request, interacts with software on the machine and automates everyday digital workflows.",
      problem:
        "Everyday digital work is a long chain of small manual steps — opening the right application, finding the right file, moving data between tools. Those steps are individually trivial and collectively expensive, and they are exactly the kind of repetitive work a language model can orchestrate if it is given the right tools and a reliable interface.",
      objectives: [
        "Understand natural-language requests rather than fixed commands.",
        "Reason about a request and decide which action should follow.",
        "Call tools that operate real software instead of only replying with text.",
        "Keep the model local so the assistant works without a hosted dependency.",
        "Expose a clean API so desktop and web clients can share one brain.",
      ],
      solution:
        "The assistant is split into a FastAPI service that owns conversation state, model access and tool dispatch, and thin clients that only render the conversation. Language models run locally through Ollama, and a tool layer sits between the model and the operating system so the model requests an action while the service decides how it is executed.",
      features: [
        "Conversational natural-language interaction",
        "Local model execution via Ollama",
        "Tool-calling for software and workflow automation",
        "API layer designed for desktop and web clients",
      ],
      architecture:
        "A client speaks to a FastAPI service over HTTP. The service holds the conversation and the tool registry, streams a response from a locally hosted model through Ollama, interprets any tool request the model emits, executes it in a controlled layer, and feeds the result back into the conversation before the answer is returned.",
      implementation:
        "Work is organised around the request lifecycle: receive, plan, act, respond. The model is kept behind an interface so a different runtime can be substituted without touching the tool layer, and the tool layer is deliberately narrow — each tool does one thing and declares the shape of its input so the model's request can be validated before anything runs.",
      outcomes: [
        "The API surface and the conversation flow are working and the architecture is settled.",
        "The remaining work is breadth: more tools, better planning and a finished desktop client.",
        "Nothing here is presented as shipped — this is an in-progress build.",
      ],
    },
  },
  {
    id: "recycleconnect",
    index: "02",
    title: "RecycleConnect",
    subtitle: "E-waste management with QR-based recycling verification.",
    category: "software",
    categoryLabel: "Full-Stack Application / Sustainability Technology",
    summary:
      "An e-waste management application concept with QR-based recycling verification.",
    stack: ["Kotlin", "Jetpack Compose", "Material 3"],
    status: "Concept / Development",
    statusNote: "A concept under development — not a released application.",
    caseStudy: {
      overview:
        "RecycleConnect is an e-waste management application concept designed to help people identify electronic waste, discover verified recycling centres and keep a digital record of what they recycled, with QR-based verification tying a record to a real hand-over.",
      problem:
        "Electronic waste is routinely thrown away with household rubbish because the two things a person needs are both missing: certainty about what counts as e-waste and where it can actually be taken. Even when someone does the right thing, nothing records it, so there is no way to show that a device was recycled rather than dumped.",
      objectives: [
        "Help a user work out whether an item is electronic waste and how it should be handled.",
        "Surface recycling centres that have actually been verified.",
        "Create a durable digital record of each recycled device.",
        "Verify a hand-over with a QR code instead of an honour system.",
      ],
      solution:
        "The application combines a guidance flow for identifying e-waste, a directory of verified recycling centres and a personal record of recycled items. A QR code generated at the point of hand-over links the physical device to its digital record, so the entry is evidence of a real transaction rather than a self-reported claim.",
      features: [
        "E-waste identification guidance",
        "Discovery of verified recycling centres",
        "Digital recycling record keeping",
        "QR-based verification flow",
      ],
      architecture:
        "An Android application built with Kotlin and Jetpack Compose on Material 3, with the record and directory data held in a backend that the verification flow can trust. The QR code carries only an identifier; the record itself stays server-side so it cannot be forged by editing the code.",
      implementation:
        "The UI is fully declarative Compose, split into a guidance flow, a centre directory and the record list. The verification flow is the core of the app: a centre scans the generated code, the backend marks the matching record as verified, and both sides see the updated state.",
      outcomes: [
        "A working concept with the flows and the data model defined.",
        "Development is ongoing and the application has not been released.",
        "The concept is documented here as it stands rather than as a finished product.",
      ],
    },
  },
  {
    id: "skyozark",
    index: "03",
    title: "SkyOzark",
    subtitle: "A premium, immersive web experience.",
    category: "web",
    categoryLabel: "Web Development / Digital Experience",
    summary:
      "A modern digital website project focused on premium visual design and immersive interfaces.",
    stack: ["Next.js", "React", "TypeScript", "Three.js", "GSAP"],
    status: "Live Project",
    statusNote: "Published website project.",
    repo: "https://github.com/Siddharth2006x/skyozark",
    live: "https://skyozark.com/",
    caseStudy: {
      overview:
        "SkyOzark is a modern digital website project focused on premium visual design, immersive interfaces, interactive elements and advanced frontend experiences. It is a published site, not a concept.",
      problem:
        "Most websites that need to feel premium are built by stacking templates on top of templates, and the result reads as generic. The bar for this project was set deliberately high: the visuals had to carry the brand on their own, and the interaction had to feel engineered rather than configured.",
      objectives: [
        "Reach editorial-grade visual quality with no template feel.",
        "Make the interface itself the experience, not a frame around the content.",
        "Use motion to guide attention rather than to decorate.",
        "Keep the frontend architecture performant enough to justify the visuals.",
      ],
      solution:
        "The site is built as a React and Next.js frontend with a TypeScript codebase, Three.js for the spatial and dimensional elements and GSAP for scroll-driven choreography. Animation is treated as part of the layout, so the page is composed around the movement instead of the movement being bolted on afterwards.",
      features: [
        "Premium editorial-grade visual design",
        "Immersive interactive interface elements",
        "Advanced frontend animation work",
        "Performance-conscious frontend architecture",
      ],
      architecture:
        "A Next.js application with a component-per-section structure. Long-running animation lives in GSAP timelines tied to scroll rather than to React re-renders, and the heavier visual work is isolated so it can be deferred without blocking the first paint.",
      implementation:
        "Sections are composed as self-contained components, each owning its own timeline and cleanup. Shared easing, spacing and type scale are centralised so every section feels like part of the same object, and interactive elements are built on the same primitives rather than being hand-tuned per instance.",
      outcomes: [
        "The site is live and publicly available.",
        "The interface, animation system and visual language all shipped as designed.",
        "Both the source and the running site are linked from this page.",
      ],
    },
  },
  {
    id: "portfolio",
    index: "04",
    title: "Portfolio — Beyond The Code",
    subtitle: "This site: a cinematic 3D portfolio with a real design system.",
    category: "web",
    categoryLabel: "Creative Development / 3D Web Design",
    summary:
      "This site — an immersive 3D portfolio built with React Three Fiber and GSAP.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "React Three Fiber",
      "GSAP",
    ],
    status: "Live Project",
    statusNote:
      "Continuously iterated on as new work is completed and deployed to GitHub Pages.",
    repo: "https://github.com/Siddharth2006x/Testing",
    caseStudy: {
      overview:
        "This portfolio is itself one of the projects — a multi-page site built around an obsidian and metallic gold material system, with procedural 3D built from primitives rather than downloaded models.",
      problem:
        "A portfolio has to do two contradictory things at once: demonstrate craft and stay out of the way of the content. Anything that looks like a purchased template undermines the first goal, and anything heavy enough to be impressive usually damages the second.",
      objectives: [
        "Build a real material system instead of a single repeated glass effect.",
        "Generate every 3D element procedurally — no imported models or HDRIs.",
        "Make every page genuinely static-exportable and deployable to GitHub Pages.",
        "Scale the experience down honestly on weak hardware instead of failing.",
      ],
      solution:
        "The design system is defined once at the token layer, and the five glass materials all repaint a single shared specular and refractive rim. The 3D layer is procedural — spheres, lattices, particles and rings generated from code — and is loaded behind a capability check that swaps in a CSS-only stand-in when WebGL is unavailable.",
      features: [
        "Five distinct glass materials built on one shared lighting model",
        "Procedural neural sphere, glass artefacts and particle fields in React Three Fiber",
        "Scroll-driven reveals with GSAP ScrollTrigger and Lenis smooth scrolling",
        "Full reduced-motion support with a static, CSS-only fallback",
        "Multi-page static export that deploys to GitHub Pages",
      ],
      architecture:
        "Next.js App Router with a static export. Data lives in typed modules under src/data so content and presentation stay separate. The 3D layer sits behind CanvasFrame, which mounts the canvas only when it scrolls into view and caps device pixel ratio by capability tier.",
      implementation:
        "Every 3D object is written with Three.js primitives and canvas-generated textures, and every texture is disposed on unmount. Animation runs in useFrame against a shared pointer module rather than React state, so pointer and scroll input never trigger a re-render. Reduced-motion visitors get the full page without any of the motion.",
      outcomes: [
        "The site is deployed and publicly accessible via GitHub Pages.",
        "All pages are static-exported, with real routes rather than anchor navigation.",
        "The source repository is public and linked from this page.",
      ],
    },
  },
  {
    id: "2i2c",
    index: "05",
    title: "2I2C",
    subtitle: "Project entry — verified detail not yet supplied.",
    category: "undocumented",
    categoryLabel: "Documentation Pending",
    summary:
      "Listed as one of my projects. No verified description, stack or outcome has been supplied yet, so none is published here.",
    stack: [],
    status: "Documentation Pending",
    statusNote:
      "This entry is intentionally left unembellished until the real project details are added.",
    pendingNote:
      "I have deliberately not written a description, feature list or technology stack for this project, because none has been provided and inventing one would misrepresent the work. Add the real details to src/data/projects.ts and this page will fill itself in.",
  },
  {
    id: "pickora",
    index: "06",
    title: "PICKORA",
    subtitle: "Project entry — verified detail not yet supplied.",
    category: "undocumented",
    categoryLabel: "Documentation Pending",
    summary:
      "Listed as one of my projects. No verified description, stack or outcome has been supplied yet, so none is published here.",
    stack: [],
    status: "Documentation Pending",
    statusNote:
      "This entry is intentionally left unembellished until the real project details are added.",
    pendingNote:
      "I have deliberately not written a description, feature list or technology stack for this project, because none has been provided and inventing one would misrepresent the work. Add the real details to src/data/projects.ts and this page will fill itself in.",
  },
];

export const documentedProjects = projects.filter(
  (project) => project.status !== "Documentation Pending",
);

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

/** The next and previous project, for the case-study footer navigation. */
export function getAdjacentProjects(id: string): {
  previous: Project | undefined;
  next: Project | undefined;
} {
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: projects[index - 1],
    next: projects[index + 1],
  };
}
