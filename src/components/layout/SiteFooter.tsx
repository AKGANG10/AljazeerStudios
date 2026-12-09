import Link from "next/link";
import { Mark, Wordmark } from "@/components/brand/Logo";
import { site } from "@/content/site";
import { BackToTop } from "./BackToTop";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-line bg-bg">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-5">
          <Link href="/" aria-label="ALJAZEER Studio — home" className="inline-flex flex-col gap-5 text-ink">
            <Mark className="h-12 w-12" />
            <Wordmark className="h-5 w-auto" />
          </Link>
          <p className="mt-6 max-w-sm text-muted">{site.description}</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
          <p className="label mb-5 text-muted">Index</p>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="text-lg transition-colors hover:text-accent">
                Home
              </Link>
            </li>
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-lg transition-colors hover:text-accent">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="label mb-5 text-muted">Enquiries</p>
          {site.email ? (
            <a href={`mailto:${site.email}`} className="text-lg transition-colors hover:text-accent">
              {site.email}
            </a>
          ) : (
            <Link href="/contact" className="text-lg transition-colors hover:text-accent">
              Start a project →
            </Link>
          )}
        </div>
      </div>

      <div className="container-x flex flex-wrap items-center justify-between gap-4 border-t border-line py-6">
        <p className="label text-muted">© ALJAZEER Studio</p>
        <BackToTop />
      </div>
    </footer>
  );
}
