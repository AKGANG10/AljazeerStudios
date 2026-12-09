import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectMedia } from "@/components/sections/ProjectMedia";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { PlaceholderTag, SectionLabel } from "@/components/ui/SectionLabel";
import { Arrow } from "@/components/ui/ArrowLink";
import { Reveals } from "@/components/ui/Reveals";
import { PageMotion } from "@/components/scenes/PageMotion";
import { SceneDirector } from "@/components/scenes/SceneDirector";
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
    // Concept placeholders should not be indexed until replaced.
    ...(project.placeholder ? { robots: { index: false, follow: true } } : {}),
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
      <SceneDirector preset="case" />
      <header id="page-hero" className="pb-16 pt-[calc(var(--header-h)+5rem)] md:pt-[calc(var(--header-h)+8rem)]">
        <div className="container-x">
          <nav aria-label="Breadcrumb" className="label text-muted">
            <Link href="/work" className="transition-colors hover:text-ink">
              Work
            </Link>
            <span aria-hidden> / </span>
            <span className="text-ink">{project.name}</span>
          </nav>
          <h1 data-hero-title className="font-display mt-10 text-mega uppercase">{project.name}</h1>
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
                {project.url ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="label inline-flex items-center gap-2 border-b border-line-strong pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    Visit live site <Arrow />
                  </a>
                ) : (
                  <PlaceholderTag />
                )}
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className="container-x">
        <div data-clip className="aspect-[16/10] overflow-hidden border border-line bg-surface">
          <ProjectMedia project={project} priority sizes="100vw" />
        </div>
      </div>

      <section aria-label="Case study" className="container-x py-24 md:py-36">
        <div className="flex flex-col gap-16 md:gap-24">
          {chapters.map((c, i) => (
            <div key={c.label} id={`chapter-${i}`} data-reveal className="grid gap-6 border-t border-line pt-8 md:grid-cols-12">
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

      <section id="gallery" aria-label="Gallery" className="container-x grid gap-6 md:grid-cols-12">
        <figure data-reveal data-clip className="overflow-hidden border border-line bg-surface md:col-span-8">
          <div className="aspect-[16/10]">
            <ProjectMedia project={project} variant="detail" sizes="(min-width: 768px) 66vw, 100vw" />
          </div>
          <figcaption className="label border-t border-line px-4 py-3 text-muted">
            {project.images ? "Desktop — detail" : "Gallery placeholder"}
          </figcaption>
        </figure>
        <figure data-reveal data-clip className="overflow-hidden border border-line bg-surface md:col-span-4">
          <div className="aspect-[390/844]">
            <ProjectMedia project={project} variant="mobile" sizes="(min-width: 768px) 33vw, 100vw" />
          </div>
          <figcaption className="label border-t border-line px-4 py-3 text-muted">
            {project.images ? "Mobile" : "Gallery placeholder"}
          </figcaption>
        </figure>
      </section>

      <section id="outcome" aria-label="Outcome" className="container-x py-24 md:py-32">
        <div data-reveal className="grid gap-6 border-t border-line pt-8 md:grid-cols-12">
          <h2 className="label text-muted md:col-span-3">
            <span className="text-accent">06</span> — Outcome
          </h2>
          <p className="text-lead text-muted md:col-span-8 md:col-start-5">
            {project.placeholder
              ? "Outcomes are published only once verified. This concept has none to report."
              : "Results are published only once verified with the client."}
          </p>
        </div>
      </section>

      <section id="next-project" aria-label="Next project" className="relative z-10 border-t border-line">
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
      <PageMotion />
    </article>
  );
}
