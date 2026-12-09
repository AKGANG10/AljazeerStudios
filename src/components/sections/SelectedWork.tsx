import { projects } from "@/content/projects";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { ProjectRow } from "./ProjectRow";

/** Scene 04 — Selected work. The 3D world steps back so the compositions lead. */
export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative z-10 py-32 md:py-44">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-8">
            <SectionLabel index="04">Selected work</SectionLabel>
            <h2 id="work-title" data-reveal className="font-display mt-10 text-display uppercase">
              Selected
              <br />
              <span className="pl-[10vw]">work</span>
            </h2>
          </div>
          <p data-reveal className="self-end text-muted md:col-span-4">
            Concept projects that demonstrate how we present work. Approved case studies will replace them.
          </p>
        </div>

        <div className="mt-24 flex flex-col gap-28 md:mt-32 md:gap-40">
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} project={p} flip={i % 2 === 1} />
          ))}
        </div>

        <div className="mt-24 flex justify-end">
          <ArrowLink href="/work" variant="line">
            All work
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
