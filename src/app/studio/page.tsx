import type { Metadata } from "next";
import { PageHero } from "@/components/page/PageHero";
import { SceneDirector } from "@/components/scenes/SceneDirector";
import { ProcessList } from "@/components/sections/Process";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveals } from "@/components/ui/Reveals";
import { capabilities, technology } from "@/content/services";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Studio",
  description: "ALJAZEER Studio's philosophy, capabilities, technology and process.",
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

      <section aria-label="Statement" className="relative z-10 py-16 md:py-24">
        <div className="container-x">
          <p data-reveal className="max-w-5xl text-h2 font-medium tracking-[-0.02em]">
            {site.statement}
          </p>
        </div>
      </section>

      <section aria-labelledby="principles-heading" className="relative z-10 py-24 md:py-32">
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

      <section aria-labelledby="capabilities-heading" className="relative z-10 py-24 md:py-32">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <SectionLabel index="02">Capabilities</SectionLabel>
            <h2 id="capabilities-heading" className="sr-only">
              Capabilities
            </h2>
            <ul className="mt-10 border-t border-line">
              {capabilities.map((c) => (
                <li key={c.id} data-reveal className="flex items-baseline gap-6 border-b border-line py-5">
                  <span className="label text-muted">{c.index}</span>
                  <span className="text-h3 font-medium tracking-[-0.015em]">{c.title}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <SectionLabel index="03">Technology</SectionLabel>
            <h2 className="sr-only">Technology</h2>
            <ul className="mt-10 flex flex-wrap gap-3">
              {technology.map((t) => (
                <li key={t} data-reveal className="label rounded-[2px] border border-line px-3 py-2 text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="studio-process-heading" className="relative z-10 py-24 md:py-32">
        <div className="container-x">
          <SectionLabel index="04">Process</SectionLabel>
          <h2 id="studio-process-heading" className="font-display mb-16 mt-10 text-h2 uppercase">
            Discover to evolve
          </h2>
          <ProcessList />
        </div>
      </section>

      <ContactCTA index="—" />
      <Reveals />
    </>
  );
}
