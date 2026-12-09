import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Scene 07 — Contact. Reused as the closing band on inner pages. */
export function ContactCTA({ index = "07", immersive = false }: { index?: string; immersive?: boolean }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={`relative z-10 flex flex-col justify-center ${immersive ? "min-h-[100svh] py-32" : "border-t border-line py-28 md:py-40"}`}
    >
      <div className="container-x">
        <SectionLabel index={index}>Contact</SectionLabel>
        <h2 id="contact-title" className="font-display mt-10 text-display uppercase">
          <span data-reveal className="block">
            Have an idea?
          </span>
          <span data-reveal className="block text-right">
            Let&rsquo;s build it.
          </span>
        </h2>
        <div data-reveal className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-8">
          <p className="max-w-sm text-muted">Tell us what you want to build — goals, timeline and constraints.</p>
          <ArrowLink href="/contact">Start a project</ArrowLink>
        </div>
      </div>
    </section>
  );
}
