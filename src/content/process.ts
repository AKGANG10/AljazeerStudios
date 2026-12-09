export type ProcessStep = {
  index: string;
  title: string;
  summary: string;
};

export const process: ProcessStep[] = [
  {
    index: "01",
    title: "Discover",
    summary: "Goals, audience and constraints. We define what success looks like before anything is designed.",
  },
  {
    index: "02",
    title: "Design",
    summary: "Structure, interface and motion — prototyped early and tested against real content.",
  },
  {
    index: "03",
    title: "Engineer",
    summary: "Production-grade code that is fast, accessible and built to be maintained.",
  },
  {
    index: "04",
    title: "Launch",
    summary: "Performance, SEO and quality checks, then a controlled release.",
  },
  {
    index: "05",
    title: "Evolve",
    summary: "Measure, learn and iterate. A launch is the start of the product, not the end.",
  },
];
