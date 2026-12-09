export type Capability = {
  id: string;
  index: string;
  title: string;
  summary: string;
  /** Which plate of the 3D engine stack represents this capability (0 = top). */
  layer: number;
  deliverables: string[];
};

export const capabilities: Capability[] = [
  {
    id: "web-development",
    index: "01",
    title: "Web Development",
    summary: "High-performance websites and web applications, engineered on modern frameworks.",
    layer: 3,
    deliverables: ["Marketing & editorial sites", "Web applications", "Headless CMS integration", "Performance & accessibility"],
  },
  {
    id: "ui-ux",
    index: "02",
    title: "UI / UX",
    summary: "Interfaces and product flows designed for clarity, from first sketch to design system.",
    layer: 0,
    deliverables: ["Product strategy", "Interface design", "Prototyping", "Design systems"],
  },
  {
    id: "digital-products",
    index: "03",
    title: "Digital Products",
    summary: "Platforms and tools taken from concept to launch, structured to grow with their users.",
    layer: 2,
    deliverables: ["Product definition", "MVP builds", "Dashboards & portals", "Iteration after launch"],
  },
  {
    id: "3d-webgl",
    index: "04",
    title: "3D / WebGL Experiences",
    summary: "Real-time 3D and scroll-driven storytelling that runs natively in the browser.",
    layer: 1,
    deliverables: ["Interactive 3D scenes", "Product configurators", "Scroll choreography", "Creative development"],
  },
  {
    id: "ai-automation",
    index: "05",
    title: "AI & Automation",
    summary: "Practical AI features and automated workflows, integrated into real products.",
    layer: 4,
    deliverables: ["AI-assisted features", "Workflow automation", "Internal tooling", "Integrations & APIs"],
  },
];

export const pillars = ["Design", "Build", "Scale"] as const;

export const technology = [
  "Next.js",
  "React",
  "TypeScript",
  "Three.js / WebGL",
  "GSAP",
  "Node.js",
  "Tailwind CSS",
  "Figma",
] as const;
