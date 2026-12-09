import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/content/site";

/** Scene 02 — Positioning. Words light up with scroll (see HomeMotion). */
export function Positioning() {
  const words = site.tagline.split(" ");
  return (
    <section
      id="positioning"
      aria-labelledby="positioning-title"
      className="relative z-10 flex min-h-[115svh] items-center py-32"
    >
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-9 lg:col-span-8">
          <SectionLabel index="02">Positioning</SectionLabel>
          <h2
            id="positioning-title"
            data-scrub-words
            className="font-display mt-10 text-[clamp(2.6rem,6.4vw,7.25rem)] leading-[0.95] uppercase"
          >
            {words.map((w, i) => (
              <span key={i} data-word className="inline-block">
                {w}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
        </div>
        <div className="md:col-span-5 md:col-start-2 lg:col-span-4 lg:col-start-2">
          <p data-reveal className="text-lead text-muted">
            {site.statement}
          </p>
        </div>
      </div>
    </section>
  );
}
