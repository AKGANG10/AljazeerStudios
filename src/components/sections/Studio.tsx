import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { capabilities } from "@/content/services";
import { site } from "@/content/site";
import { Marquee } from "@/components/ui/Marquee";
import { ScrubWords } from "@/components/ui/ScrubWords";

const BAND = ["Design", "Engineer", "Experience", "Launch"];

/**
 * Scene 06 — Studio. Scroll-driven: the statement lights word by word, the
 * capabilities rise through masks as hairlines draw, an outlined band slides
 * with scroll, and the 3D engine twists into a helix and re-assembles.
 */
export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="relative z-10 overflow-hidden pb-16 pt-32 md:pt-40">
      <div className="container-x">
        <SectionLabel index="06">Studio</SectionLabel>
        <h2
          id="studio-title"
          data-scrub-words
          className="mt-10 max-w-4xl text-h2 font-medium tracking-[-0.02em]"
        >
          <ScrubWords text={site.statement} />
        </h2>

        <div className="mt-20 md:max-w-2xl">
          <h3 className="label mb-6 text-muted">Capabilities</h3>
          <ol data-studio-caps>
            {capabilities.map((c) => (
              <li key={c.id} className="studio-cap relative py-4">
                <span data-cap-line aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-line-strong" />
                <span className="line-mask">
                  <span className="flex items-baseline gap-6">
                    <span className="label text-accent">{c.index}</span>
                    <span className="text-h3 font-medium tracking-[-0.015em]">{c.title}</span>
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-14">
          <ArrowLink href="/studio" variant="line">
            About the studio
          </ArrowLink>
        </div>
      </div>

      <Marquee words={BAND} className="mt-28 md:mt-36" />
    </section>
  );
}
