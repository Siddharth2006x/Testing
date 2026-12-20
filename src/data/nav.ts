export type NavItem = {
  id: string;
  label: string;
  /** Real route. The static export sets `trailingSlash: true`, so Next handles
   *  the base path and the trailing slash for us. */
  href: string;
  /** One-line orientation shown in the mobile menu. */
  description: string;
};

/**
 * Primary information architecture. Each entry is a genuine document — there
 * are no anchor-only "sections pretending to be pages" here.
 */
export const navItems: NavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    description: "The opening statement",
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    description: "Beyond the code",
  },
  {
    id: "skills",
    label: "Skills",
    href: "/skills",
    description: "Technical arsenal",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects",
    description: "Selected works",
  },
  {
    id: "experience",
    label: "Experience",
    href: "/experience",
    description: "Education and learning",
  },
  {
    id: "certifications",
    label: "Certifications",
    href: "/certifications",
    description: "Achievements and recognition",
  },
  {
    id: "resume",
    label: "Resume",
    href: "/resume",
    description: "Professional profile",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    description: "Start a conversation",
  },
];

/** Path helper so every internal link stays consistent with the route table. */
export function projectPath(id: string): string {
  return `/projects/${id}`;
}
