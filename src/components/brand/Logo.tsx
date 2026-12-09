/** Original ALJAZEER Studio mark: an A whose right leg becomes a J, with a forward-moving crossbar and terminal node. */
const MARK_PATHS = ['M7 41 L20.5 7 H35 V31 A10 10 0 0 1 25 41', 'M14.4 27 H38.5'];
const WORDMARK = 'M0 20 L7.6 0 H15 V20 M4.2 13 H15 M20.5 0 V20 H31.5 M49 0 V13.5 A6.5 6.5 0 0 1 42.5 20 H37.5 M54.5 20 L62.1 0 H69.5 V20 M58.7 13 H69.5 M75 0 H88 L75 20 H88 M105.5 0 H93.5 V20 H105.5 M93.5 10 H103.5 M123 0 H111 V20 H123 M111 10 H121 M128.5 20 V0 H136 A5.5 5.5 0 0 1 136 11 H128.5 M136.1 12.2 L141.5 20';
const WORDMARK_WIDTH = 141.5;

type Props = { className?: string; title?: string };

export function Mark({ className, title }: Props) {
  return (
    <svg viewBox="0 0 48 48" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <g fill="none" stroke="currentColor" strokeWidth={3.6} strokeLinecap="square" strokeLinejoin="miter">
        {MARK_PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <circle cx={42.6} cy={27} r={2.35} fill="var(--accent)" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg viewBox={`-2 -2 ${WORDMARK_WIDTH + 4} 24`} className={className} aria-hidden>
      <path d={WORDMARK} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

/** Mark + custom wordmark lockup used in the header and footer. */
export function Logo({ className }: Props) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <Mark className="h-7 w-7 shrink-0" />
      <Wordmark className="h-[0.82rem] w-auto" />
      <span className="sr-only">ALJAZEER Studio</span>
    </span>
  );
}
