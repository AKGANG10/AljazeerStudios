/**
 * Static fallback for devices without WebGL (or with Save-Data on): an
 * axonometric line drawing of the same engine, so the identity holds.
 */
export function ScenePoster() {
  const plates = [0, 1, 2, 3, 4];
  return (
    <svg
      viewBox="0 0 800 800"
      className="absolute right-[-10%] top-[8%] h-[80vh] w-auto opacity-80 md:right-[4%]"
      fill="none"
      strokeLinejoin="round"
    >
      <line x1="400" y1="40" x2="400" y2="760" stroke="var(--accent)" strokeWidth="1.2" opacity="0.8" />
      {plates.map((i) => {
        const y = 190 + i * 105;
        return (
          <g key={i}>
            <path
              d={`M400 ${y - 90} L600 ${y} L400 ${y + 90} L200 ${y} Z`}
              stroke="rgb(244 244 240 / 0.55)"
              strokeWidth="1.2"
              fill="rgb(16 18 23 / 0.7)"
            />
            <path
              d={`M400 ${y - 74} L566 ${y} L400 ${y + 74} L234 ${y} Z`}
              stroke="rgb(244 244 240 / 0.18)"
              strokeWidth="1"
            />
          </g>
        );
      })}
      <path d="M200 190 V610 M600 190 V610 M400 280 V700" stroke="rgb(244 244 240 / 0.14)" strokeWidth="1" />
    </svg>
  );
}
