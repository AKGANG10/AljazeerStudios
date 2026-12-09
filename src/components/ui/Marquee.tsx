/** Decorative outlined band; slides with scroll via `data-marquee` (see effects.ts). */
export function Marquee({ words, className = "" }: { words: readonly string[]; className?: string }) {
  return (
    <div aria-hidden data-marquee className={`select-none overflow-hidden whitespace-nowrap ${className}`}>
      <div
        data-marquee-track
        className="font-display inline-block text-[clamp(4rem,12vw,13rem)] leading-none uppercase text-transparent [-webkit-text-stroke:1px_rgb(244_244_240/0.32)]"
      >
        {[0, 1, 2].map((r) =>
          words.map((w) => (
            <span key={`${r}-${w}`} className="mr-[0.35em]">
              {w}
              <span className="mx-[0.3em] text-accent [-webkit-text-stroke:0]">·</span>
            </span>
          )),
        )}
      </div>
    </div>
  );
}
