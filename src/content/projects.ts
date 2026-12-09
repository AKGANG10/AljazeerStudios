/**
 * PLACEHOLDER PORTFOLIO
 * These are concept projects used to demonstrate the work layouts.
 * They are not real clients and carry no results. Replace with approved
 * case studies before launch; `placeholder` drives the visible label.
 */

export type ProjectMotif = "arcs" | "terrain" | "grid" | "nodes";

export type Project = {
  slug: string;
  index: string;
  name: string;
  discipline: string;
  summary: string;
  services: string[];
  technology: string[];
  motif: ProjectMotif;
  placeholder: true;
  overview: string;
  challenge: string;
  approach: string;
  solution: string;
};

export const projects: Project[] = [
  {
    slug: "meridian",
    index: "01",
    name: "Meridian",
    discipline: "Web application",
    summary: "A data-dense financial workspace, reorganised around a calm, legible interface.",
    services: ["UI / UX", "Web Development"],
    technology: ["Next.js", "TypeScript", "Design system"],
    motif: "arcs",
    placeholder: true,
    overview:
      "Concept brief: a web application where people monitor and act on complex financial information every day.",
    challenge:
      "Dense information competes for attention. The interface has to stay fast and readable while data volume grows.",
    approach:
      "Map the core decisions users make, then design the information hierarchy around them before drawing a single screen.",
    solution:
      "A modular component system with strict typographic rules, progressive disclosure and keyboard-first interactions.",
  },
  {
    slug: "halcyon",
    index: "02",
    name: "Halcyon",
    discipline: "Immersive brand experience",
    summary: "A scroll-driven 3D narrative that lets a physical product be explored in the browser.",
    services: ["3D / WebGL Experiences", "Web Development"],
    technology: ["Three.js", "React Three Fiber", "GSAP"],
    motif: "terrain",
    placeholder: true,
    overview:
      "Concept brief: a launch site where a physical product is presented as an explorable real-time scene.",
    challenge:
      "Real-time 3D must feel cinematic on a high-end desktop and still load quickly on a mid-range phone.",
    approach:
      "One coherent scene, choreographed by scroll, with geometry and effects scaled to each device's capability.",
    solution:
      "A single WebGL world with adaptive resolution, a reduced mobile scene and a full HTML fallback for every message.",
  },
  {
    slug: "kestrel",
    index: "03",
    name: "Kestrel",
    discipline: "Commerce platform",
    summary: "A headless storefront built for speed, with an editorial layer for storytelling.",
    services: ["Digital Products", "UI / UX"],
    technology: ["Next.js", "Headless commerce", "Edge rendering"],
    motif: "grid",
    placeholder: true,
    overview:
      "Concept brief: a commerce platform that combines product catalogue performance with editorial content.",
    challenge:
      "Editorial ambition usually slows commerce down. Both need to coexist without compromising checkout.",
    approach:
      "Separate the content model from the catalogue, and design templates that share one grid and type system.",
    solution:
      "A headless architecture with statically prerendered pages, streamed personalisation and a flexible story builder.",
  },
  {
    slug: "atlas",
    index: "04",
    name: "Atlas",
    discipline: "Operations tool + automation",
    summary: "An internal operations dashboard where repetitive work is handled by automated flows.",
    services: ["AI & Automation", "Web Development"],
    technology: ["TypeScript", "Workflow automation", "LLM integration"],
    motif: "nodes",
    placeholder: true,
    overview:
      "Concept brief: an internal tool that brings scattered operational tasks into one place and automates the routine ones.",
    challenge:
      "Automation must stay transparent. Teams need to see, approve and override what the system does.",
    approach:
      "Model each workflow as visible steps, with human checkpoints where judgement matters.",
    solution:
      "A dashboard of auditable automated flows, with AI-assisted triage that always explains its suggestions.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
