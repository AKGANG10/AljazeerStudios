import { ArrowLink } from "@/components/ui/ArrowLink";
import { site } from "@/content/site";

/** Scene 01 — Intro. The wordmark is real HTML text; the 3D world sits behind it. */
export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative z-10 flex min-h-[100svh] flex-col justify-between pb-20 pt-[calc(var(--header-h)+2rem)] md:pb-24"
    >
      <div className="container-x">
        <p data-hero-fade className="label flex items-center gap-4 text-muted">
          <span className="text-accent">(01)</span>
          <span>Digital product &amp; web development studio</span>
        </p>
      </div>

      <div className="container-x">
        <div className="mb-10 flex flex-col gap-8 md:mb-14 md:max-w-md">
          <p data-hero-fade className="text-lead text-ink">
            {site.tagline}
          </p>
          <div data-hero-fade className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <ArrowLink href="/contact">Start a project</ArrowLink>
            <ArrowLink href="#positioning" variant="line" arrow="down">
              Explore the studio
            </ArrowLink>
          </div>
        </div>

        <h1 id="hero-title" className="font-display text-mega uppercase">
          <span data-hero-line className="line-mask">
            <span className="block">Aljazeer</span>
          </span>
          <span data-hero-line className="line-mask">
            <span className="block text-right">Studio</span>
          </span>
        </h1>

        <div data-hero-fade className="mt-6 flex items-center justify-between border-t border-line pt-4">
          <span className="label text-muted">Design · Engineer · Experience · Launch</span>
          <span className="label hidden items-center gap-3 text-muted sm:flex">
            Scroll to explore
            <span aria-hidden className="scroll-cue relative block h-6 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-2 bg-accent" />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
