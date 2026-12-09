import { CanvasTexture, LinearFilter, SRGBColorSpace } from "three";
import { createRandom } from "@/lib/random";

/**
 * Procedural line-art for each engine plate, drawn once to a small canvas.
 * White on transparent; tinted by the material colour. No image downloads.
 *   0 Interface (UI/UX)   1 Experience (3D/WebGL)   2 Product modules
 *   3 Code (Web dev)      4 Intelligence (AI & automation)
 */
type Draw = (ctx: CanvasRenderingContext2D, s: number, rand: () => number) => void;

const line = (ctx: CanvasRenderingContext2D, x1: number, y1: number, x2: number, y2: number) => {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
};

const interfaceLayer: Draw = (ctx, s) => {
  const m = s * 0.12;
  const w = s - m * 2;
  ctx.strokeRect(m, m, w, w);
  line(ctx, m, m + w * 0.1, m + w, m + w * 0.1);
  line(ctx, m + w * 0.24, m + w * 0.1, m + w * 0.24, m + w);
  for (let i = 0; i < 5; i++) ctx.fillRect(m + w * 0.04, m + w * (0.17 + i * 0.07), w * 0.14, s * 0.008);
  ctx.strokeRect(m + w * 0.3, m + w * 0.17, w * 0.64, w * 0.3);
  for (let i = 0; i < 3; i++) ctx.strokeRect(m + w * (0.3 + i * 0.22), m + w * 0.53, w * 0.2, w * 0.2);
  for (let i = 0; i < 4; i++) ctx.fillRect(m + w * 0.3, m + w * (0.8 + i * 0.04), w * (0.5 - i * 0.08), s * 0.007);
};

const experienceLayer: Draw = (ctx, s) => {
  const c = s / 2;
  const m = s * 0.12;
  const hz = s * 0.42;
  for (let i = -8; i <= 8; i++) line(ctx, c + i * s * 0.012, hz, c + i * s * 0.09, s - m);
  for (let k = 0; k < 9; k++) {
    const y = hz + Math.pow(k / 8, 1.8) * (s - m - hz);
    line(ctx, m, y, s - m, y);
  }
  const r = s * 0.11;
  const cy = s * 0.26;
  ctx.beginPath();
  ctx.moveTo(c, cy - r);
  ctx.lineTo(c + r, cy - r * 0.45);
  ctx.lineTo(c + r, cy + r * 0.55);
  ctx.lineTo(c, cy + r * 1.1);
  ctx.lineTo(c - r, cy + r * 0.55);
  ctx.lineTo(c - r, cy - r * 0.45);
  ctx.closePath();
  ctx.moveTo(c - r, cy - r * 0.45);
  ctx.lineTo(c, cy + r * 0.1);
  ctx.lineTo(c + r, cy - r * 0.45);
  ctx.moveTo(c, cy + r * 0.1);
  ctx.lineTo(c, cy + r * 1.1);
  ctx.stroke();
};

const productLayer: Draw = (ctx, s, rand) => {
  const m = s * 0.12;
  const n = 6;
  const g = (s - m * 2) / n;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const v = rand();
      if (v < 0.18) continue;
      const pad = g * 0.12;
      if (v > 0.82) ctx.fillRect(m + x * g + pad, m + y * g + pad, g - pad * 2, g - pad * 2);
      else ctx.strokeRect(m + x * g + pad, m + y * g + pad, g - pad * 2, g - pad * 2);
    }
  }
};

const codeLayer: Draw = (ctx, s, rand) => {
  const m = s * 0.12;
  const rows = 22;
  const h = (s - m * 2) / rows;
  let indent = 0;
  for (let i = 0; i < rows; i++) {
    if (rand() < 0.12) continue;
    const r = rand();
    indent = Math.max(0, Math.min(3, indent + (r < 0.25 ? 1 : r > 0.75 ? -1 : 0)));
    const x = m + indent * s * 0.05;
    const len = s * (0.12 + rand() * 0.45);
    const thick = s * 0.007;
    ctx.fillRect(x, m + i * h, Math.min(len, s - m - x), thick);
    if (rand() > 0.6) ctx.fillRect(x + len + s * 0.02, m + i * h, s * (0.04 + rand() * 0.1), thick);
  }
};

const intelligenceLayer: Draw = (ctx, s, rand) => {
  const m = s * 0.16;
  const pts: [number, number][] = [];
  for (let i = 0; i < 11; i++) pts.push([m + rand() * (s - m * 2), m + rand() * (s - m * 2)]);
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[Math.floor(rand() * i)];
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
  }
  for (const [x, y] of pts) {
    ctx.beginPath();
    ctx.arc(x, y, s * 0.014, 0, Math.PI * 2);
    ctx.fill();
  }
};

const DRAWS: Draw[] = [interfaceLayer, experienceLayer, productLayer, codeLayer, intelligenceLayer];

export function createPlateTextures(size: number) {
  return DRAWS.map((draw, i) => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d")!;
    ctx.strokeStyle = "#fff";
    ctx.fillStyle = "#fff";
    ctx.lineWidth = Math.max(1, size / 340);
    ctx.lineJoin = "miter";
    draw(ctx, size, createRandom(17 + i * 31));
    const tex = new CanvasTexture(canvas);
    tex.colorSpace = SRGBColorSpace;
    tex.anisotropy = 4;
    tex.generateMipmaps = true;
    tex.minFilter = LinearFilter;
    return tex;
  });
}

/** Soft radial falloff used for glows (beam pulses, light pool). */
export function createGlowTexture(size = 64) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.45)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  return tex;
}
