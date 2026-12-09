import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { capabilities, technology } from "@/content/services";
import { site } from "@/content/site";

/** Scene 06 — Studio. Statement, capabilities and technology. */
export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="relative z-10 flex min-h-[110svh] items-center py-32">
      <div className="container-x">
        <SectionLabel index="06">Studio</SectionLabel>
        <h2 id="studio-title" data-reveal className="mt-10 max-w-4xl text-h2 font-medium tracking-[-0.02em]">
          {site.statement}
        </h2>

        <div className="mt-20 grid gap-12 sm:grid-cols-2 md:max-w-3xl">
          <div data-reveal>
            <h3 className="label mb-5 text-muted">Capabilities</h3>
            <ul className="space-y-2 text-lg">
              {capabilities.map((c) => (
                <li key={c.id}>{c.title}</li>
              ))}
            </ul>
          </div>
          <div data-reveal>
            <h3 className="label mb-5 text-muted">Technology</h3>
            <ul className="space-y-2 text-lg">
              {technology.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div data-reveal className="mt-16">
          <ArrowLink href="/studio" variant="line">
            About the studio
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
