import { SectionLabel } from "@/components/ui/SectionLabel";
import { capabilities, pillars } from "@/content/services";

const LAYER_NAMES = ["Interface", "Experience", "Product", "Code", "Intelligence"];

/** Scene 03 — Capabilities. Each capability is one layer of the engine; the active row lights its layer. */
export function Capabilities() {
  return (
    <section id="capabilities" aria-labelledby="capabilities-title" className="relative z-10 pb-[30svh] pt-24">
      <div className="container-x">
        <SectionLabel index="03">Capabilities</SectionLabel>
        <h2 id="capabilities-title" className="sr-only">
          Capabilities
        </h2>

        <p className="font-display mt-10 text-display uppercase">
          {pillars.map((word, i) => (
            <span
              key={word}
              data-reveal
              className={`block ${i === 1 ? "pl-[12vw]" : i === 2 ? "pl-[24vw] text-accent" : ""}`}
            >
              {word}
            </span>
          ))}
        </p>

        <ol data-cap-list className="mt-[18svh] md:w-[min(100%,46rem)]">
          {capabilities.map((cap, i) => (
            <li
              key={cap.id}
              id={`cap-${i}`}
              className="cap-item grid min-h-[34svh] grid-cols-[3.5rem_1fr] content-center gap-x-4 border-t border-line py-10 md:grid-cols-[5rem_1fr]"
            >
              <span className="label cap-index pt-2 text-muted">{cap.index}</span>
              <div>
                <h3 className="cap-title font-display text-h3 uppercase transition-colors duration-500">{cap.title}</h3>
                <p className="cap-summary mt-4 max-w-md text-muted transition-opacity duration-500">{cap.summary}</p>
                <p className="label mt-5 text-muted/70">Layer — {LAYER_NAMES[cap.layer]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
