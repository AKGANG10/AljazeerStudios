import { ArrowLink } from "@/components/ui/ArrowLink";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SceneDirector } from "@/components/scenes/SceneDirector";

export default function NotFound() {
  return (
    <section className="relative z-10 flex min-h-[90svh] items-center pt-[var(--header-h)]">
      <SceneDirector preset="notfound" />
      <div className="container-x">
        <SectionLabel index="404">Not found</SectionLabel>
        <h1 className="font-display mt-10 text-display uppercase">
          This route
          <br />
          isn&rsquo;t built yet
        </h1>
        <div className="mt-12">
          <ArrowLink href="/">Back to the studio</ArrowLink>
        </div>
      </div>
    </section>
  );
}
