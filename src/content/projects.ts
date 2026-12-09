/**
 * PORTFOLIO
 * Shipped projects carry a live URL and real screenshots. Entries with
 * `placeholder: true` are concept stand-ins (visibly labelled, noindex)
 * to be replaced with approved work before launch. No invented metrics.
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
  /** Live URL for shipped work. */
  url?: string;
  /** Real screenshots in /public/images/work (hero 16:10, detail 16:10, mobile 390×844). */
  images?: { hero: string; detail: string; mobile: string };
  /** Fallback generated visual for concept entries. */
  motif: ProjectMotif;
  /** True only for concept entries that must be replaced before launch. */
  placeholder: boolean;
  overview: string;
  challenge: string;
  approach: string;
  solution: string;
};

const shots = (key: string) => ({
  hero: `/images/work/${key}-hero.webp`,
  detail: `/images/work/${key}-detail.webp`,
  mobile: `/images/work/${key}-mobile.webp`,
});

export const projects: Project[] = [
  {
    slug: "aurum",
    index: "01",
    name: "Aurum",
    discipline: "Luxury car rental · Dubai",
    summary: "A cinematic rental house website where the fleet is browsed like a night drive through the city.",
    services: ["UI / UX", "3D / WebGL Experiences", "Web Development"],
    technology: ["WebGL", "Scroll choreography", "Responsive build"],
    url: "https://candid-hamster-f12d9c.netlify.app/",
    images: shots("candid"),
    motif: "arcs",
    placeholder: false,
    overview:
      "Aurum rents supercars, grand tourers and chauffeured flagships in Dubai, delivered to a hotel, villa or the airport.",
    challenge:
      "Make a rental service feel like the experience it sells: premium, nocturnal and effortless, while keeping booking one step away.",
    approach:
      "An editorial, after-dark art direction with an interactive showroom: visitors browse the fleet directly, model by model.",
    solution:
      "A WebGL-driven site with a browsable fleet, a three-step booking process and a direct reservation path from every car.",
  },
  {
    slug: "vensa-one",
    index: "02",
    name: "Vensa One",
    discipline: "Landmark tower · Real estate",
    summary: "A scroll-driven 3D presentation of a 28-storey, 130-metre landmark tower.",
    services: ["3D / WebGL Experiences", "Web Development"],
    technology: ["Three.js / WebGL", "Scroll storytelling", "Responsive build"],
    url: "https://www.vensaone.com/",
    images: shots("vensaone"),
    motif: "terrain",
    placeholder: false,
    overview:
      "Vensa One is a 28-storey, 130-metre tower offering Grade 'A' spaces. The site introduces the building before it is experienced in person.",
    challenge:
      "Communicate the scale, design intent and quality of a building that visitors cannot yet walk through.",
    approach:
      "Let the tower lead: a 3D model explored by scrolling, with the project story revealed alongside it.",
    solution:
      "An interactive tower presentation that pairs the 3D building with concise chapters on the project and its spaces.",
  },
  {
    slug: "venus-aurelia",
    index: "03",
    name: "Venus Aurelia 105",
    discipline: "Yacht configurator · 3D",
    summary: "A 32-metre hybrid motor yacht in real-time 3D, with hull and accent finishes that change live.",
    services: ["3D / WebGL Experiences", "Digital Products", "UI / UX"],
    technology: ["Three.js / WebGL", "Real-time configurator", "Multilingual"],
    url: "https://venusaurelia.com/en",
    images: shots("venusaurelia"),
    motif: "grid",
    placeholder: false,
    overview:
      "The Venus Aurelia 105 is a 32-metre hybrid motor yacht for ten guests: silent on electric power in harbour, 26 knots at sea.",
    challenge:
      "Present a bespoke vessel online in a way that matches the craftsmanship of the yacht itself, and invite configuration.",
    approach:
      "Treat the website as a guided tour: silhouette, exterior, aboard, atelier and specification, each as its own chapter.",
    solution:
      "A real-time 3D experience with a live atelier where hull and accent finishes can be changed, plus a full specification.",
  },
  {
    slug: "wedding-documentary-events",
    index: "04",
    name: "Wedding Documentary Events",
    discipline: "Décor & event studio · India",
    summary: "An editorial website for a full-service wedding décor and event styling studio.",
    services: ["UI / UX", "Web Development"],
    technology: ["Next.js", "Responsive build", "Enquiry flow"],
    url: "https://weddingdocumentaryevents.vercel.app/",
    images: shots("wedding"),
    motif: "nodes",
    placeholder: false,
    overview:
      "Wedding Documentary Events designs and curates wedding décor and experiences, from engagement to reception, across India and destinations worldwide.",
    challenge:
      "Show the craft behind each celebration and turn interest into enquiries, without losing the emotion of real weddings.",
    approach:
      "An editorial structure that moves from philosophy to services, real work, concepts and process, ending in a clear enquiry.",
    solution:
      "A responsive site that presents the studio's principles, services and real weddings, with an enquiry path on every page.",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
