import type { ProjectMotif } from "@/content/projects";
import { createRandom } from "@/lib/random";

/**
 * Art-directed placeholder visuals, generated as lightweight SVG (no images).
 * PLACEHOLDER: replace with approved project imagery when available.
 */
const W = 1600;
const H = 1000;
const INK = "rgb(244 244 240 / 0.22)";
const INK_STRONG = "rgb(244 244 240 / 0.55)";
const ACCENT = "var(--accent)";

function Arcs() {
  const rings = Array.from({ length: 16 }, (_, i) => 140 + i * 68);
  return (
    <g fill="none">
      {rings.map((r, i) => (
        <circle
          key={r}
          cx={1180}
          cy={1040}
          r={r}
          stroke={i === 5 || i === 9 ? ACCENT : INK}
          strokeWidth={i === 5 || i === 9 ? 2 : 1.2}
          strokeDasharray={i % 3 === 0 ? "2 10" : undefined}
        />
      ))}
      <rect x={140} y={150} width={500} height={300} stroke={INK_STRONG} strokeWidth={1.5} />
      <line x1={140} y1={200} x2={640} y2={200} stroke={INK} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={170} y={232 + i * 50} width={340 - i * 60} height={8} fill={i === 0 ? ACCENT : INK} />
      ))}
      <path d="M140 820 L340 760 L520 790 L700 650 L880 690 L1060 540" stroke={ACCENT} strokeWidth={2.5} />
      {[340, 520, 700, 880].map((x, i) => (
        <circle key={x} cx={x} cy={[760, 790, 650, 690][i]} r={6} fill="#0e1015" stroke={ACCENT} strokeWidth={2} />
      ))}
    </g>
  );
}

function Terrain() {
  const rand = createRandom(23);
  const phases = Array.from({ length: 4 }, () => rand() * Math.PI * 2);
  const rows = 34;
  const lines = Array.from({ length: rows }, (_, r) => {
    const depth = r / (rows - 1);
    const y0 = 260 + Math.pow(depth, 1.6) * 700;
    const amp = 30 + depth * 140;
    const pts: string[] = [];
    for (let x = 0; x <= W; x += 32) {
      const u = x / W;
      const h =
        Math.sin(u * 5 + phases[0] + r * 0.18) * 0.5 +
        Math.sin(u * 11 + phases[1]) * 0.22 +
        Math.exp(-Math.pow((u - 0.62) * 4, 2)) * 1.4;
      pts.push(`${x},${(y0 - h * amp).toFixed(1)}`);
    }
    return { pts: pts.join(" "), depth, r };
  });
  return (
    <g fill="none">
      {lines.map(({ pts, depth, r }) => (
        <polyline
          key={r}
          points={pts}
          stroke={r === 21 ? ACCENT : `rgb(244 244 240 / ${(0.06 + depth * 0.4).toFixed(2)})`}
          strokeWidth={r === 21 ? 2.2 : 1.2}
        />
      ))}
      <circle cx={990} cy={250} r={46} stroke={ACCENT} strokeWidth={1.5} />
      <circle cx={990} cy={250} r={4} fill={ACCENT} />
    </g>
  );
}

function Modules() {
  const rand = createRandom(41);
  const cols = 10;
  const rows = 6;
  const gap = 18;
  const cw = (W - 240 - gap * (cols - 1)) / cols;
  const ch = (H - 240 - gap * (rows - 1)) / rows;
  const cells: React.ReactNode[] = [];
  const used = new Set<string>();
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (used.has(`${x},${y}`)) continue;
      const big = rand() > 0.82 && x < cols - 1 && y < rows - 1;
      const sw = big ? 2 : 1;
      const sh = big ? 2 : 1;
      for (let dy = 0; dy < sh; dy++) for (let dx = 0; dx < sw; dx++) used.add(`${x + dx},${y + dy}`);
      const v = rand();
      cells.push(
        <rect
          key={`${x}-${y}`}
          x={120 + x * (cw + gap)}
          y={120 + y * (ch + gap)}
          width={cw * sw + gap * (sw - 1)}
          height={ch * sh + gap * (sh - 1)}
          fill={v > 0.9 ? ACCENT : v > 0.55 ? "rgb(244 244 240 / 0.06)" : "none"}
          fillOpacity={v > 0.9 ? 0.85 : 1}
          stroke={INK}
          strokeWidth={1.2}
        />,
      );
    }
  }
  return <g>{cells}</g>;
}

function Nodes() {
  const rand = createRandom(5);
  const pts = Array.from({ length: 18 }, (_, i) => ({
    x: 160 + (i % 6) * 250 + (rand() - 0.5) * 80,
    y: 180 + Math.floor(i / 6) * 300 + (rand() - 0.5) * 90,
  }));
  const links = pts.slice(1).map((p, i) => {
    const q = pts[Math.max(0, i - Math.floor(rand() * 4))];
    return { d: `M${p.x} ${p.y} H${(p.x + q.x) / 2} V${q.y} H${q.x}`, accent: i % 5 === 2 };
  });
  return (
    <g fill="none">
      {links.map((l, i) => (
        <path key={i} d={l.d} stroke={l.accent ? ACCENT : INK} strokeWidth={l.accent ? 2.2 : 1.3} />
      ))}
      {pts.map((p, i) => (
        <g key={i}>
          <rect x={p.x - 16} y={p.y - 16} width={32} height={32} fill="#0e1015" stroke={i % 7 === 3 ? ACCENT : INK_STRONG} strokeWidth={1.5} />
          <rect x={p.x - 4} y={p.y - 4} width={8} height={8} fill={i % 7 === 3 ? ACCENT : INK_STRONG} />
        </g>
      ))}
    </g>
  );
}

const MOTIFS: Record<ProjectMotif, () => React.ReactNode> = {
  arcs: Arcs,
  terrain: Terrain,
  grid: Modules,
  nodes: Nodes,
};

export function ProjectVisual({ motif, label, className }: { motif: ProjectMotif; label: string; className?: string }) {
  const Motif = MOTIFS[motif];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <rect width={W} height={H} fill="#0e1015" />
      <g stroke="rgb(255 255 255 / 0.035)" strokeWidth={1}>
        {Array.from({ length: 19 }, (_, i) => (
          <line key={`v${i}`} x1={(i + 1) * 80} y1={0} x2={(i + 1) * 80} y2={H} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={(i + 1) * 80} x2={W} y2={(i + 1) * 80} />
        ))}
      </g>
      <Motif />
    </svg>
  );
}
