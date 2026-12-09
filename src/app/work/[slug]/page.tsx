import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectVisual } from "@/components/sections/ProjectVisual";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { PlaceholderTag, SectionLabel } from "@/components/ui/SectionLabel";
import { Arrow } from "@/components/ui/ArrowLink";
import { Reveals } from "@/components/ui/Reveals";
import { getNextProject, getProject, projects } from "@/content/projects";

// Every slug is prerendered from generateStaticParams; no streamed shell needed.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — ${project.discipline}`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    // Placeholder case studies should not be indexed until approved.
    robots: { index: false, follow: true },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(project.slug);

  const chapters = [
    { label: "Overview", body: project.overview },
    { label: "Challenge", body: project.challenge },
    { label: "Approach", body: project.approach },
    { label: "Solution", body: project.solution },
  ];

  return (
    <article className="relative z-10">
      <header className="pb-16 pt-[calc(var(--header-h)+5rem)] md:pt-[calc(var(--header-h)+8rem)]">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="label text-muted">
            <Link href="/work" className="transition-colors hover:text-ink">
              Work
            </Link>
            <span aria-hidden> / </span>
            <span className="text-ink">{project.name}</span>
          </nav>
          <h1 className="font-display mt-10 text-mega uppercase">{project.name}</h1>
          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12">
            <p className="text-lead md:col-span-6">{project.summary}</p>
            <dl className="grid grid-cols-2 gap-6 md:col-span-5 md:col-start-8">
              <div>
                <dt className="label text-muted">Discipline</dt>
                <dd className="mt-2">{project.discipline}</dd>
              </div>
              <div>
                <dt className="label text-muted">Services</dt>
                <dd className="mt-2">{project.services.join(", ")}</dd>
              </div>
              <div className="col-span-2">
                <PlaceholderTag />
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className="container-x">
        <div className="overflow-hidden border border-line">
          <ProjectVisual
            motif={project.motif}
            label={`Abstract concept visual for ${project.name} (placeholder)`}
            className="aspect-[16/9] h-auto w-full"
          />
        </div>
      </div>

      <section aria-label="Case study" className="container-x py-24 md:py-36">
        <div className="flex flex-col gap-16 md:gap-24">
          {chapters.map((c, i) => (
            <div key={c.label} data-reveal className="grid gap-6 border-t border-line pt-8 md:grid-cols-12">
              <h2 className="label text-muted md:col-span-3">
                <span className="text-accent">0{i + 1}</span> — {c.label}
              </h2>
              <p className="text-h3 font-medium tracking-[-0.015em] md:col-span-8 md:col-start-5">{c.body}</p>
            </div>
          ))}

          <div data-reveal className="grid gap-6 border-t border-line pt-8 md:grid-cols-12">
            <h2 className="label text-muted md:col-span-3">
              <span className="text-accent">05</span> — Technology
            </h2>
            <ul className="flex flex-wrap gap-3 md:col-span-8 md:col-start-5">
              {project.technology.map((t) => (
                <li key={t} className="label rounded-[2px] border border-line px-3 py-2 text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-label="Gallery" className="container-x grid gap-6 md:grid-cols-2">
        {(["Detail A", "Detail B"] as const).map((d, i) => (
          <figure key={d} data-reveal className="overflow-hidden border border-line">
            <ProjectVisual
              motif={project.motif}
              label={`${project.name} gallery placeholder ${i + 1}`}
              className={`aspect-[4/5] h-auto w-full ${i === 0 ? "scale-150" : "scale-[2.2] origin-top-left"}`}
            />
            <figcaption className="label border-t border-line px-4 py-3 text-muted">Gallery placeholder — {d}</figcaption>
          </figure>
        ))}
      </section>

      <section aria-label="Outcome" className="container-x py-24 md:py-32">
        <div data-reveal className="grid gap-6 border-t border-line pt-8 md:grid-cols-12">
          <h2 className="label text-muted md:col-span-3">
            <span className="text-accent">06</span> — Outcome
          </h2>
          <p className="text-lead text-muted md:col-span-8 md:col-start-5">
            Outcomes are published only once they are verified with the client. This concept has none to report.
          </p>
        </div>
      </section>

      <section aria-label="Next project" className="border-t border-line">
        <Link href={`/work/${next.slug}`} className="group container-x flex flex-col gap-6 py-20 md:py-28">
          <SectionLabel>Next project</SectionLabel>
          <span className="font-display flex items-center justify-between gap-6 text-display uppercase transition-colors duration-500 group-hover:text-accent">
            {next.name}
            <span className="scale-[2.5] md:scale-[4]">
              <Arrow />
            </span>
          </span>
        </Link>
      </section>

      <ContactCTA index="—" />
      <Reveals />
    </article>
  );
}
