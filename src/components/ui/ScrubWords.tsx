/** Splits copy into word spans for the scroll-scrubbed reading effect. */
export function ScrubWords({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <span key={i} data-word className="inline-block">
      {w}
      {i < words.length - 1 ? " " : ""}
    </span>
  ));
}
