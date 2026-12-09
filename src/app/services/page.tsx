import type { Metadata } from "next";
import { PageHero } from "@/components/page/PageHero";
import { SceneDirector } from "@/components/scenes/SceneDirector";
import { ProcessList } from "@/components/sections/Process";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveals } from "@/components/ui/Reveals";
import { Marquee } from "@/components/ui/Marquee";
import { PageMotion } from "@/components/scenes/PageMotion";
import { capabilities } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, UI/UX, digital products, 3D/WebGL experiences and AI & automation, designed and engineered by ALJAZEER Studio.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <SceneDirector preset="services" />
      <PageHero
        index="S"
        label="Services"
        title="Design, build, scale"
        intro="Five disciplines, one team. Every project is designed and engineered under the same roof, from first sketch to production."
      />

      <section aria-label="Service list" className="relative z-10 pb-24 md:pb-36">
        <ol className="container-x border-t border-line">
          {capabilities.map((c, i) => (
            <li key={c.id} id={`service-${i}`} data-reveal className="service-row group border-b border-line">
              <div className="grid gap-6 py-10 transition-[padding] duration-700 ease-[var(--ease-out)] md:grid-cols-12 md:py-14 md:group-hover:pl-6">
                <span className="label text-accent md:col-span-1">{c.index}</span>
                <h2 className="font-display text-h2 uppercase transition-colors duration-500 group-hover:text-accent md:col-span-6">
                  {c.title}
                </h2>
                <div className="md:col-span-4 md:col-start-9">
                  <p className="text-lead">{c.summary}</p>
                  <ul className="mt-6 space-y-2 border-t border-line pt-6">
                    {c.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-3 text-muted">
                        <span aria-hidden className="h-px w-4 bg-line-strong transition-all duration-500 group-hover:w-6 group-hover:bg-accent" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <Marquee words={["Design", "Build", "Scale"]} className="relative z-10 pb-24 md:pb-36" />

      <section id="services-process" aria-labelledby="process-heading" className="relative z-10 pb-28 md:pb-40">
        <div className="container-x">
          <SectionLabel index="P">Process</SectionLabel>
          <h2 id="process-heading" className="font-display mb-16 mt-10 text-h2 uppercase">
            How projects move
          </h2>
          <ProcessList />
        </div>
      </section>

      <ContactCTA index="—" />
      <Reveals />
      <PageMotion />
    </>
  );
}
