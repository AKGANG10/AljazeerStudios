import Link from "next/link";
import type { Project } from "@/content/projects";
import { PlaceholderTag } from "@/components/ui/SectionLabel";
import { Arrow } from "@/components/ui/ArrowLink";
import { ProjectMedia } from "./ProjectMedia";

/** Large editorial project composition (used on the homepage and /work). */
export function ProjectRow({ project, flip = false, id }: { project: Project; flip?: boolean; id?: string }) {
  const href = `/work/${project.slug}`;
  return (
    <article id={id} data-reveal className="group grid items-end gap-6 md:grid-cols-12 md:gap-8">
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden
        data-clip
        className={`relative block overflow-hidden border border-line bg-surface md:col-span-8 ${
          flip ? "md:order-2 md:col-start-5" : ""
        }`}
      >
        <div className="aspect-[16/10] transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-[1.035]">
          <ProjectMedia project={project} />
        </div>
        <span className="label absolute left-4 top-4 text-muted">{project.index}</span>
        <span className="label absolute bottom-4 right-4 flex translate-y-2 items-center gap-2 text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {project.placeholder ? "View concept" : "View project"} <Arrow />
        </span>
      </Link>

      <div className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-1" : ""}`}>
        <p className="label text-muted">
          {project.index} — {project.discipline}
        </p>
        <h3 className="font-display mt-4 text-h2 uppercase">
          <Link href={href} className="transition-colors duration-300 hover:text-accent focus-visible:text-accent">
            {project.name}
          </Link>
        </h3>
        <p className="mt-4 max-w-sm text-muted">{project.summary}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          {project.services.map((s) => (
            <span key={s} className="label text-[0.6875rem] text-ink/80">
              {s}
            </span>
          ))}
        </div>
        {project.placeholder ? <PlaceholderTag className="mt-6" /> : null}
      </div>
    </article>
  );
}
