import type { Metadata } from "next";
import { PageHero } from "@/components/page/PageHero";
import { SceneDirector } from "@/components/scenes/SceneDirector";
import { ProjectRow } from "@/components/sections/ProjectRow";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Reveals } from "@/components/ui/Reveals";
import { Marquee } from "@/components/ui/Marquee";
import { PageMotion } from "@/components/scenes/PageMotion";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected work from ALJAZEER Studio: websites, web applications and interactive digital experiences.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <SceneDirector preset="work" />
      <PageHero
        index="W"
        label="Work"
        title="Selected work"
        intro="Websites, product experiences and real-time 3D, designed and engineered end to end."
      />
      <section aria-label="Projects" className="relative z-10 pb-32">
        <div className="container-x flex flex-col gap-28 md:gap-40">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} id={`project-${i}`} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </section>
      <Marquee words={["Websites", "Products", "Real-time 3D"]} className="relative z-10 pb-24 md:pb-36" />
      <ContactCTA index="—" />
      <Reveals />
      <PageMotion />
    </>
  );
}
