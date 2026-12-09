import { SectionLabel } from "@/components/ui/SectionLabel";

type Props = {
  label: string;
  index?: string;
  title: React.ReactNode;
  intro?: string;
  children?: React.ReactNode;
};

/** Shared inner-page opener: same type system and grid as the homepage. */
export function PageHero({ label, index, title, intro, children }: Props) {
  return (
    <section id="page-hero" className="relative z-10 overflow-hidden pb-16 pt-[calc(var(--header-h)+5rem)] md:pb-24 md:pt-[calc(var(--header-h)+8rem)]">
      <div className="container-x relative">
        <SectionLabel index={index}>{label}</SectionLabel>
        <h1 data-hero-title className="font-display mt-10 text-display uppercase md:max-w-[14ch]">{title}</h1>
        {intro ? <p className="mt-10 max-w-xl text-lead text-muted">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}
