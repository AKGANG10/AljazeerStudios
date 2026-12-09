/** Mark rendered for ImageResponse (satori supports inline SVG paths). */
export function OgMark({ size, stroke = "#F4F4F0" }: { size: number; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48">
      <path d="M7 41 L20.5 7 H35 V31 A10 10 0 0 1 25 41" fill="none" stroke={stroke} strokeWidth={3.6} strokeLinecap="square" />
      <path d="M14.4 27 H38.5" fill="none" stroke={stroke} strokeWidth={3.6} strokeLinecap="square" />
      <circle cx={42.6} cy={27} r={2.35} fill="#6DE7FF" />
    </svg>
  );
}
