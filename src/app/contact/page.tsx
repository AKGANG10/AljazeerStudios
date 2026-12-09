import type { Metadata } from "next";
import { PageHero } from "@/components/page/PageHero";
import { SceneDirector } from "@/components/scenes/SceneDirector";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageMotion } from "@/components/scenes/PageMotion";
import { process } from "@/content/process";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a project with ALJAZEER Studio. Tell us what you want to build.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <SceneDirector preset="contact" />
      <PageHero
        index="C"
        label="Contact"
        title={
          <>
            Have an idea?
            <br />
            Let&rsquo;s build it.
          </>
        }
      />
      <section id="enquiry" aria-label="Project enquiry" className="relative z-10 pb-32">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="label mb-10 text-muted">Project enquiry</h2>
            <ContactForm />
          </div>
          <aside className="md:col-span-4 md:col-start-9">
            <h2 className="label mb-6 text-muted">What happens next</h2>
            <ol className="border-t border-line">
              {process.slice(0, 3).map((s) => (
                <li key={s.title} className="flex gap-5 border-b border-line py-5">
                  <span className="label text-accent">{s.index}</span>
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="mt-1 text-sm text-muted">{s.summary}</p>
                  </div>
                </li>
              ))}
            </ol>
            {site.email ? (
              <p className="mt-10">
                <span className="label block text-muted">Email</span>
                <a href={`mailto:${site.email}`} className="mt-2 inline-block text-lg hover:text-accent">
                  {site.email}
                </a>
              </p>
            ) : null}
          </aside>
        </div>
      </section>
      <PageMotion />
    </>
  );
}
