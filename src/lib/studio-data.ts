
export type ServiceIconKey =
    | "compass"
    | "sofa"
    | "building"
    | "hammer"
    | "ruler"
    | "wallet"
    | "layers"
    | "clipboard"
    | "message"
    | "leaf"
    | "map";

export interface ServicePillar {
    id: string;
    title: string;
    href: string;
    icon: ServiceIconKey;
    description: string;
    image: string;
}

export interface StudioProject {
    slug: string;
    title: string;
    category: string;
    image: string;
    alt: string;
    description: string;
}

export interface StudioCredential {
    value: string;
    label: string;
    detail: string;
}

export interface StudioPrinciple {
    eyebrow: string;
    title: string;
    description: string;
}

export interface StudioStage {
    number: string;
    title: string;
    description: string;
}

// ---------------------------------------------
// STUDIO INFORMATION
// ---------------------------------------------

export const STUDIO_INFO = {
    displayName: "SkyOzark",

    tagline: "Designing Spaces That Inspire Living.",

    description:
        "SkyOzark is an architecture, interior design, and construction studio dedicated to creating thoughtful spaces that combine modern design, timeless elegance, and functional living.",

    shortLocation: "Chennai, India",
};

// ---------------------------------------------
// SERVICES
// ---------------------------------------------

export const SERVICE_PILLARS = [
    {
        id: "architecture",
        title: "Architecture",
        href: "/services/architecture",
        icon: "compass",
        description:
            "Context-led architecture that brings clarity, proportion, and a lasting connection to place.",
        image: "/images/arch-villa.jpg",
    },
    {
        id: "interior-design",
        title: "Interior Design",
        href: "/services/interior-design",
        icon: "sofa",
        description:
            "Considered interiors shaped by natural materials, thoughtful light, and the rhythms of everyday life.",
        image: "/images/interior-living.jpg",
    },
    {
        id: "construction",
        title: "Construction",
        href: "/services/construction",
        icon: "building",
        description:
            "Careful coordination and quality-minded execution that carry design intent through to completion.",
        image: "/images/arch-commercial.jpg",
    },
    {
        id: "renovation",
        title: "Renovation",
        href: "/services/renovation",
        icon: "hammer",
        description:
            "A sensitive renewal of existing spaces, balancing what is worth keeping with what can work better.",
        image: "/images/interior-kitchen.jpg",
    },
] satisfies ServicePillar[];

export const REFERENCE_SERVICES: ServicePillar[] = [
    {
        id: "architectural-design",
        title: "Architectural Design",
        href: "/services/architectural-design",
        icon: "compass",
        description:
            "Developing exterior form and architectural character in step with function, context, and interior planning.",
        image: "/images/arch-villa.jpg",
    },
    {
        id: "space-planning",
        title: "Space Planning",
        href: "/services/space-planning",
        icon: "ruler",
        description:
            "Organizing layouts around usable flow, proportions, natural light, ventilation, and day-to-day needs.",
        image: "/images/interior-living.jpg",
    },
    {
        id: "residential-interiors",
        title: "Residential Interiors",
        href: "/services/residential-interiors",
        icon: "sofa",
        description:
            "Shaping comfortable, functional homes around the routines, priorities, and character of the people who live there.",
        image: "/images/interior-kitchen.jpg",
    },
    {
        id: "commercial-interiors",
        title: "Commercial Interiors",
        href: "/services/commercial-interiors",
        icon: "building",
        description:
            "Creating work environments that support focus, business identity, and a welcoming everyday experience.",
        image: "/images/arch-commercial.jpg",
    },
    {
        id: "budget-planning",
        title: "Budget Planning",
        href: "/services/budget-planning",
        icon: "wallet",
        description:
            "Making cost priorities visible early so design choices remain practical and achievable throughout delivery.",
        image: "/images/interior-kitchen.jpg",
    },
    {
        id: "material-selection",
        title: "Material Selection",
        href: "/services/material-selection",
        icon: "layers",
        description:
            "Choosing finishes with attention to their intended use, durability, comfort, and ongoing care.",
        image: "/images/interior-living.jpg",
    },
    {
        id: "execution-coordination",
        title: "Execution Coordination",
        href: "/services/execution-coordination",
        icon: "clipboard",
        description:
            "Coordinating design intent with site work through regular review, clear drawings, and quality checks.",
        image: "/images/arch-commercial.jpg",
    },
    {
        id: "client-guidance",
        title: "Client Guidance",
        href: "/services/client-guidance",
        icon: "message",
        description:
            "Keeping communication and decisions clear so clients can participate confidently at every stage.",
        image: "/images/interior-living.jpg",
    },
    {
        id: "urban-planning",
        title: "Urban Planning",
        href: "/services/urban-planning",
        icon: "map",
        description:
            "Discussing planning needs that connect individual projects with their wider site and surroundings.",
        image: "/images/arch-commercial.jpg",
    },
    {
        id: "sustainable-design",
        title: "Sustainable Design",
        href: "/services/sustainable-design",
        icon: "leaf",
        description:
            "Considering long-term use, material choices, and environmental responsibility as part of design decisions.",
        image: "/images/arch-villa.jpg",
    },
    {
        id: "consultation",
        title: "Consultation",
        href: "/services/consultation",
        icon: "message",
        description:
            "An early conversation to clarify the brief, practical priorities, and possible next steps for a project.",
        image: "/images/interior-kitchen.jpg",
    },
];

export const ALL_SERVICES: ServicePillar[] = [
    ...SERVICE_PILLARS,
    ...REFERENCE_SERVICES,
];

export const STUDIO_PROJECTS: StudioProject[] = [
    {
        slug: "architecture-in-the-landscape",
        title: "Architecture in the Landscape",
        category: "Residential · Concept study",
        image: "/images/arch-villa.jpg",
        alt: "Contemporary residence nestled into a natural landscape",
        description:
            "A calm, contemporary residence shaped around its landscape, with generous glazing and a warm relationship between inside and out.",
    },
    {
        slug: "a-study-in-warmth",
        title: "A Study in Warmth",
        category: "Interiors · Concept study",
        image: "/images/interior-kitchen.jpg",
        alt: "Warm contemporary interior with natural materials",
        description:
            "An interior study in tactile materials, soft natural light, and a quiet palette designed to make daily rituals feel considered.",
    },
    {
        slug: "modern-workspaces",
        title: "Modern Workspaces",
        category: "Architecture · Concept study",
        image: "/images/arch-commercial.jpg",
        alt: "Contemporary commercial architecture",
        description:
            "A flexible workspace concept balancing a clear architectural identity with the comfort and focus of its occupants.",
    },
];

export const REFERENCE_PORTFOLIO_OVERVIEW = {
    studies: 6,
    imageViews: 18,
    projects: [
        {
            title: "Urban Sanctuary",
            location: "Chennai, Tamil Nadu",
            imageViews: 2,
        },
        {
            title: "Modern Haven",
            location: "Chennai, Tamil Nadu",
            imageViews: 3,
        },
        {
            title: "Project Alpha",
            location: "Bangalore, Karnataka",
            imageViews: 3,
        },
        {
            title: "Project Beta",
            location: "Bangalore, Karnataka",
            imageViews: 5,
        },
        {
            title: "Project Gamma",
            location: "Bangalore, Karnataka",
            imageViews: 2,
        },
        {
            title: "Hilltop Retreat",
            location: "Yercaud, Tamil Nadu",
            imageViews: 3,
        },
    ],
    locations: [
        { name: "Chennai, Tamil Nadu", studies: 2, imageViews: 5 },
        { name: "Bengaluru, Karnataka", studies: 3, imageViews: 10 },
        { name: "Yercaud, Tamil Nadu", studies: 1, imageViews: 3 },
    ],
};

// ---------------------------------------------
// STUDIO CREDENTIALS
// ---------------------------------------------

export const STUDIO_CREDENTIALS: StudioCredential[] = [
    {
        value: "01",
        label: "Thoughtful Design",
        detail: "Spaces shaped around people",
    },
    {
        value: "02",
        label: "Modern Architecture",
        detail: "A balance of form and function",
    },
    {
        value: "03",
        label: "Interior Excellence",
        detail: "Details that elevate everyday living",
    },
];

// ---------------------------------------------
// STUDIO PRINCIPLES
// ---------------------------------------------

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
    {
        eyebrow: "01 / DESIGN",
        title: "Purposeful Spaces",
        description:
            "Every space begins with understanding how people live, work, and interact. We create thoughtful designs that bring comfort, functionality, and meaning together.",
    },
    {
        eyebrow: "02 / CRAFT",
        title: "Attention to Detail",
        description:
            "We believe great design is found in the details. From material selection to spatial planning, every element contributes to a cohesive and refined experience.",
    },
    {
        eyebrow: "03 / VISION",
        title: "Timeless Architecture",
        description:
            "Our approach combines contemporary ideas with timeless principles to create spaces that remain relevant, beautiful, and functional for years to come.",
    },
];

export const STUDIO_PROCESS: StudioStage[] = [
    {
        number: "01",
        title: "Discovery",
        description:
            "We begin by understanding your goals, priorities, and the way you want the space to work.",
    },
    {
        number: "02",
        title: "Site & Brief",
        description:
            "We shape the brief around the site, its context, practical needs, and project constraints.",
    },
    {
        number: "03",
        title: "Concept Design",
        description:
            "We explore spatial ideas, proportions, and material directions to establish a clear vision.",
    },
    {
        number: "04",
        title: "Design Development",
        description:
            "We refine the selected direction into coordinated details, finishes, and buildable decisions.",
    },
    {
        number: "05",
        title: "Build Coordination",
        description:
            "We coordinate design intent with the people and practical decisions involved in delivery.",
    },
    {
        number: "06",
        title: "Review & Handover",
        description:
            "We review the finished work with you and bring the project to a considered close.",
    },
];

export const REFERENCE_DESIGN_PROCESS: StudioStage[] = [
    {
        number: "01",
        title: "Everyday Needs",
        description:
            "Start by understanding how people use their spaces, including daily routines, work, movement, and practical requirements.",
    },
    {
        number: "02",
        title: "Reading the Space",
        description:
            "Review the site's proportions, light, ventilation, circulation, constraints, and opportunities before shaping a response.",
    },
    {
        number: "03",
        title: "Cost Clarity",
        description:
            "Set priorities and discuss costs early, using the budget to guide realistic design decisions rather than as an afterthought.",
    },
    {
        number: "04",
        title: "Functional Design",
        description:
            "Balance visual choices with storage, usability, maintenance, and the long-term life of the finished space.",
    },
    {
        number: "05",
        title: "Materials & Details",
        description:
            "Select materials and finishes for their intended use, durability, comfort, and relationship to the overall design.",
    },
    {
        number: "06",
        title: "On-Site Coordination",
        description:
            "Stay connected to execution so the built work remains aligned with drawings, decisions, and the agreed quality.",
    },
    {
        number: "07",
        title: "Open Collaboration",
        description:
            "Keep communication active and help clients make informed decisions as the project develops.",
    },
    {
        number: "08",
        title: "Useful Outcomes",
        description:
            "Measure success by how well the completed space supports everyday life, not only by its first impression.",
    },
];

export const REFERENCE_PRINCIPLES: StudioPrinciple[] = [
    {
        eyebrow: "01 / PLANNING",
        title: "Practical Planning",
        description:
            "Shape a clear brief and realistic layout that responds to immediate needs as well as future use.",
    },
    {
        eyebrow: "02 / TRANSPARENCY",
        title: "Budget Clarity",
        description:
            "Make cost expectations visible early and keep them connected to design choices as the work progresses.",
    },
    {
        eyebrow: "03 / DESIGN",
        title: "Design Sensibility",
        description:
            "Bring aesthetic judgement together with an understanding of how people actually occupy a space.",
    },
    {
        eyebrow: "04 / DELIVERY",
        title: "Hands-on Execution",
        description:
            "Stay involved through delivery to support consistency between the design intent and the built result.",
    },
];

export const REFERENCE_STUDIO_HIGHLIGHTS = [
    { value: "2025", label: "Year established" },
    { value: "200+", label: "Projects" },
    { value: "98%", label: "Client satisfaction" },
    { value: "Zero carbon", label: "Projects noted" },
    { value: "25+", label: "Awards" },
    { value: "Decades", label: "Combined team experience" },
];

export const REFERENCE_CLIENT_THEMES = [
    {
        title: "Functional, considered outcomes",
        description:
            "The published feedback emphasizes designs that feel attractive while still fitting clients' practical needs and ways of living.",
    },
    {
        title: "Creative, communicative collaboration",
        description:
            "Several reviews highlight helpful ideas, responsive communication, and a smooth experience through project decisions.",
    },
    {
        title: "Care from planning to delivery",
        description:
            "Client comments also mention attention to detail, dependable execution, and support through completion.",
    },
];

export const REFERENCE_TEAM_ROLES = [
    {
        number: "01",
        title: "Design Direction",
        description:
            "Guides architectural and interior concepts, planning, material choices, and the balance between use, appearance, and budget.",
        responsibilities: [
            "Set architectural and interior design direction",
            "Coordinate plans, elevations, and interior layouts",
            "Guide material strategy and design decisions",
            "Balance function, aesthetics, and budget",
            "Review key stages from concept through site coordination",
        ],
        approach:
            "Prioritize usability, longevity, and buildability over short-lived trends.",
        focus:
            "Clear communication, considered planning, and coherent design decisions.",
    },
    {
        number: "02",
        title: "Project Coordination",
        description:
            "Connects client conversations, documentation, design decisions, and the handoff into project execution.",
        responsibilities: [
            "Support the process through client interaction",
            "Maintain project documentation and coordination",
            "Connect design work with execution stages",
            "Provide clear communication and follow-up",
            "Maintain continuity across project phases",
        ],
        approach:
            "Connect design concepts to practical implementation through organized coordination.",
        focus:
            "Consistent updates and continuity throughout the design journey.",
    },
    {
        number: "03",
        title: "Financial Management",
        description:
            "Supports budget planning, billing schedules, expense tracking, and clear cost communication.",
        responsibilities: [
            "Coordinate project budgets and billing schedules",
            "Track expenses and maintain cost visibility",
            "Support transparent financial decisions",
            "Keep cost control connected to project priorities",
            "Help reduce budget uncertainty",
        ],
        approach:
            "Treat financial clarity as part of good project planning and delivery.",
        focus:
            "Transparent costs and practical resource decisions.",
    },
    {
        number: "04",
        title: "Site Supervision",
        description:
            "Coordinates measurements, vendors, workmanship, and the translation of drawings into built work.",
        responsibilities: [
            "Check that drawings are accurately followed on site",
            "Monitor site progress and measurements",
            "Coordinate with vendors and craftspeople",
            "Support quality checks and resolve site issues",
            "Keep construction progress aligned with design intent",
        ],
        approach:
            "Stay involved on site so design decisions carry through into the built space.",
        focus:
            "Quality, accurate execution, and consistent design intent.",
    },
];
