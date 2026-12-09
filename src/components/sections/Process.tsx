import { process } from "@/content/process";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * Scene 05 — Process. The one pinned chapter: a CSS-sticky stepper inside a
 * tall track (native scroll continues). The engine plates swing into a row
 * of gates and the camera travels along them, one gate per step.
 * Without JS or with reduced motion it renders as a plain list.
 */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="process-track relative z-10">
      <div className="process-sticky container-x flex flex-col justify-end pb-12 pt-24 md:justify-center md:py-24">
        <SectionLabel index="05">Process</SectionLabel>
        <h2 id="process-title" className="sr-only">
          Process
        </h2>
        <ol data-stepper className="mt-10 max-w-xl">
          {process.map((step) => (
            <li key={step.title} className="process-step border-t border-line py-3 md:py-4">
              <div className="flex items-baseline gap-5">
                <span className="label w-8 shrink-0 text-accent">{step.index}</span>
                <h3 className="font-display text-[clamp(1.75rem,4.6vw,4.75rem)] leading-[0.95] uppercase">{step.title}</h3>
              </div>
              <p className="process-summary max-w-sm text-muted">{step.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Static process list for inner pages. */
export function ProcessList() {
  return (
    <ol className="grid border-t border-line md:grid-cols-5">
      {process.map((step) => (
        <li key={step.title} data-reveal className="border-b border-line py-8 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
          <span className="label text-accent">{step.index}</span>
          <h3 className="font-display mt-6 text-h3 uppercase">{step.title}</h3>
          <p className="mt-4 text-muted">{step.summary}</p>
        </li>
      ))}
    </ol>
  );
}
