import type { Metadata } from "next";
import { PageHero } from "@/components/page/PageHero";
import { SceneDirector } from "@/components/scenes/SceneDirector";
import { ProcessList } from "@/components/sections/Process";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveals } from "@/components/ui/Reveals";
import { capabilities, pillars } from "@/content/services";
import { Marquee } from "@/components/ui/Marquee";
import { ScrubWords } from "@/components/ui/ScrubWords";
import { PageMotion } from "@/components/scenes/PageMotion";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Studio",
  description: "ALJAZEER Studio's philosophy, capabilities and process.",
  alternates: { canonical: "/studio" },
};

const principles = [
  {
    title: "Design",
    body: "Clarity first. Structure, hierarchy and motion are designed to help people understand, not to decorate.",
  },
  {
    title: "Build",
    body: "Engineering is part of the design. We build fast, accessible and maintainable products on modern web standards.",
  },
  {
    title: "Scale",
    body: "Systems over one-offs. Components, content models and infrastructure are shaped to grow after launch.",
  },
];

export default function StudioPage() {
  return (
    <>
      <SceneDirector preset="studio" />
      <PageHero index="A" label="Studio" title="A digital engine" intro={site.description} />

      <section id="statement" aria-label="Statement" className="relative z-10 py-16 md:py-24">
        <div className="container-x">
          <p data-scrub-words className="max-w-5xl text-h2 font-medium tracking-[-0.02em]">
            <ScrubWords text={site.statement} />
          </p>
        </div>
      </section>

      <section id="philosophy" aria-labelledby="principles-heading" className="relative z-10 py-24 md:py-32">
        <div className="container-x">
          <SectionLabel index="01">Philosophy</SectionLabel>
          <h2 id="principles-heading" className="sr-only">
            Philosophy
          </h2>
          <div className="mt-14 grid border-t border-line md:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.title} data-reveal className="border-b border-line py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0">
                <span className="label text-accent">0{i + 1}</span>
                <h3 className="font-display mt-8 text-h2 uppercase">{p.title}</h3>
                <p className="mt-6 max-w-sm text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="studio-capabilities" aria-labelledby="capabilities-heading" className="relative z-10 py-24 md:py-32">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-8">
            <SectionLabel index="02">Capabilities</SectionLabel>
            <h2 id="capabilities-heading" className="sr-only">
              Capabilities
            </h2>
            <ul className="mt-10 border-t border-line">
              {capabilities.map((c, i) => (
                <li key={c.id} id={`studio-cap-${i}`} data-reveal className="flex items-baseline gap-6 border-b border-line py-5">
                  <span className="label text-muted">{c.index}</span>
                  <span className="text-h3 font-medium tracking-[-0.015em]">{c.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="studio-process" aria-labelledby="studio-process-heading" className="relative z-10 py-24 md:py-32">
        <div className="container-x">
          <SectionLabel index="03">Process</SectionLabel>
          <h2 id="studio-process-heading" className="font-display mb-16 mt-10 text-h2 uppercase">
            Discover to evolve
          </h2>
          <ProcessList />
        </div>
      </section>

      <Marquee words={pillars} className="relative z-10 pb-24 md:pb-36" />
      <ContactCTA index="—" />
      <Reveals />
      <PageMotion />
    </>
  );
}
