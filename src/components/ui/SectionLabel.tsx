type Props = {
  index?: string;
  children: React.ReactNode;
  className?: string;
};

/** Mono index label, e.g. "(02) Positioning", with a hairline. */
export function SectionLabel({ index, children, className }: Props) {
  return (
    <p className={`label flex items-center gap-4 text-muted ${className ?? ""}`}>
      {index ? <span className="text-accent">({index})</span> : null}
      <span>{children}</span>
      <span aria-hidden className="h-px w-12 bg-line-strong" />
    </p>
  );
}

export function PlaceholderTag({ className }: { className?: string }) {
  return (
    <span
      className={`label inline-flex items-center gap-2 rounded-[2px] border border-line px-2 py-1 text-[0.625rem] text-muted ${className ?? ""}`}
      title="Placeholder content — replace with an approved project"
    >
      <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
      Concept placeholder
    </span>
  );
}
