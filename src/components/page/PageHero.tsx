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
    <section className="relative z-10 overflow-hidden pb-16 pt-[calc(var(--header-h)+5rem)] md:pb-24 md:pt-[calc(var(--header-h)+8rem)]">
      <EngineGlyph />
      <div className="container-x relative">
        <SectionLabel index={index}>{label}</SectionLabel>
        <h1 className="font-display mt-10 text-display uppercase md:max-w-[14ch]">{title}</h1>
        {intro ? <p className="mt-10 max-w-xl text-lead text-muted">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}

/** Small static line drawing of the engine — the 3D identity without WebGL. */
function EngineGlyph() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 520"
      className="pointer-events-none absolute -right-24 top-16 hidden h-[34rem] w-auto opacity-60 md:block lg:right-[4%]"
      fill="none"
    >
      <line x1="200" y1="0" x2="200" y2="520" stroke="var(--accent)" strokeWidth="1" opacity="0.7" />
      {[0, 1, 2, 3, 4].map((i) => {
        const y = 110 + i * 75;
        return (
          <path
            key={i}
            d={`M200 ${y - 60} L330 ${y} L200 ${y + 60} L70 ${y} Z`}
            stroke={i === 2 ? "var(--accent)" : "rgb(244 244 240 / 0.28)"}
            strokeWidth="1"
            fill="rgb(8 9 11 / 0.6)"
          />
        );
      })}
    </svg>
  );
}
