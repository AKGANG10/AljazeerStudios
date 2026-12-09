import { gsap, ScrollTrigger } from "./scroll";
import { INTRO_STATE, rig, RIG_KEYS, type RigState } from "@/three/rig";

/**
 * MASTER SCROLL TIMELINE
 * Keyframes are anchored to real DOM elements, so the 3D story stays in sync
 * with the copy at any viewport size. One ScrollTrigger maps scroll position
 * → eased interpolation between keyframes → rig.target. It is stateless, so
 * scrolling backward or jumping (anchors, keyboard) is always correct.
 */

export type Anchor =
  /** Element point `align` (0 top → 1 bottom) meets viewport point `at` (0 top → 1 bottom). */
  | { el: string; align: number; at: number }
  /** Progress (0 → 1) through a tall section whose content is sticky. */
  | { el: string; progress: number }
  | { top: true };

export type Keyframe = { anchor: Anchor; state: Partial<RigState>; ease?: string };

const caps = [0, 1, 2, 3, 4].map((i) => ({
  anchor: { el: `#cap-${i}`, align: 0.5, at: 0.5 },
  state: { focus: i, rotY: 1.08 + i * 0.07, camY: 2.5 - i * 0.22, camX: 2.3 - i * 0.12 },
}));

const PROCESS_GAP = 1.7;
const PROCESS_OBJ_X = 1.2;
const steps = [0, 1, 2, 3, 4].map((i) => {
  const gateX = PROCESS_OBJ_X + (i - 2) * PROCESS_GAP;
  return {
    anchor: { el: "#process", progress: 0.1 + i * 0.2 },
    state: { focus: i, tgtX: gateX - 1.1, camX: gateX - 6.8, camZ: 6.6 - i * 0.12 },
  };
});

/** Homepage story: intro → positioning → capabilities → work → process → studio → contact. */
export const HOME_KEYFRAMES: Keyframe[] = [
  { anchor: { top: true }, state: {} },
  {
    anchor: { el: "#positioning", align: 0.5, at: 0.5 },
    state: {
      explode: 0.92,
      objX: 2.45,
      objY: 0.15,
      objZ: -0.4,
      rotY: 0.95,
      camX: 3.6,
      camY: 1.8,
      camZ: 10.4,
      tgtX: 0.2,
      tgtY: 0.1,
      glow: 0.7,
      mdim: 0.42,
      mY: -0.4,
    },
  },
  {
    ...caps[0],
    state: { ...caps[0].state, explode: 1, hl: 1, objX: 2.6, objY: 0, objZ: 0, camZ: 10.6, tgtX: 0.45, tgtY: -0.1, mdim: 0.3 },
  },
  ...caps.slice(1),
  {
    anchor: { el: "#work", align: 0, at: 0.5 },
    state: {
      hl: 0,
      explode: 0.55,
      objX: 0,
      objY: -0.5,
      objZ: -4.5,
      rotY: 1.55,
      camX: 0.6,
      camY: 5.2,
      camZ: 9.5,
      tgtX: 0,
      tgtY: -0.8,
      tgtZ: -3,
      dim: 0.26,
      glow: 0.45,
      mdim: 1,
    },
  },
  { anchor: { el: "#work", align: 1, at: 0.55 }, state: {} },
  {
    ...steps[0],
    state: {
      ...steps[0].state,
      dim: 1,
      gate: 1,
      explode: 1,
      hl: 1,
      rotY: 0,
      objX: PROCESS_OBJ_X,
      objY: -0.1,
      objZ: 0,
      camY: 1.5,
      tgtY: -0.1,
      tgtZ: 0,
      glow: 0.85,
      mdim: 0.95,
      mY: -2.1,
    },
  },
  ...steps.slice(1),
  {
    anchor: { el: "#studio", align: 0, at: 0.8 },
    state: {
      gate: 0,
      explode: 0.85,
      twist: 0.75,
      hl: 0,
      focus: -2,
      objX: 2.3,
      objY: 0.3,
      objZ: 0,
      rotY: 0.1,
      camX: 7.2,
      camY: 1.2,
      camZ: 6.8,
      tgtX: 0.4,
      tgtY: 0.2,
      tgtZ: 0,
      glow: 0.9,
      mdim: 0.4,
      mY: -0.6,
    },
  },
  {
    anchor: { el: "#studio", align: 0.5, at: 0.5 },
    state: {
      twist: 0,
      gate: 0,
      explode: 0.3,
      hl: 0,
      focus: -2,
      objX: 2.4,
      objY: 0.2,
      objZ: 0,
      rotY: 0.8,
      camX: 5.4,
      camY: 2.9,
      camZ: 9.2,
      tgtX: 0.4,
      tgtY: 0,
      tgtZ: 0,
      glow: 0.6,
      mdim: 0.4,
      mY: -0.6,
    },
  },
  {
    anchor: { el: "#studio", align: 1, at: 0.7 },
    state: { twist: -0.35, explode: 0.6, rotY: 1.6, camX: 1.2, camY: 4.4, camZ: 10.4, glow: 0.8 },
  },
  {
    anchor: { el: "#contact", align: 0.5, at: 0.5 },
    state: {
      twist: 0,
      explode: 0.95,
      objX: 0,
      objY: 0.9,
      objZ: -1.5,
      rotY: 0.35,
      camX: 0,
      camY: -1.5,
      camZ: 10.5,
      tgtX: 0,
      tgtY: 1.1,
      tgtZ: -1.5,
      glow: 1,
      launch: 1,
      dim: 0.8,
      mdim: 0.62,
      mY: 1.7,
    },
  },
];

/** Each keyframe inherits everything it doesn't override from the previous one. */
export function resolveStates(keyframes: Keyframe[]): RigState[] {
  let prev: RigState = { ...INTRO_STATE };
  return keyframes.map((k) => (prev = { ...prev, ...k.state }));
}

const anchorExists = (a: Anchor) => "top" in a || !!document.querySelector(a.el);

function anchorToScroll(anchor: Anchor, vh: number) {
  if ("top" in anchor) return 0;
  const el = document.querySelector<HTMLElement>(anchor.el);
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const top = rect.top + window.scrollY;
  if ("progress" in anchor) return top + anchor.progress * Math.max(0, rect.height - vh);
  return top + anchor.align * rect.height - anchor.at * vh;
}

export type Chapter = { id: string; label: string };

type Options = {
  keyframes: Keyframe[];
  chapters?: Chapter[];
  onChapter?: (index: number) => void;
  onProgress?: (progress: number) => void;
};

export function createChoreography({ keyframes, chapters = [], onChapter, onProgress }: Options) {
  // Keyframes whose anchor isn't on this page are skipped, never mis-placed.
  const frames = keyframes.filter((k) => anchorExists(k.anchor));
  const states = resolveStates(frames);
  const eases = frames.map((k) => gsap.parseEase(k.ease ?? "power2.inOut"));
  let positions: number[] = [];
  let chapterTops: number[] = [];
  let activeChapter = -1;
  let max = 1;

  const measure = () => {
    const vh = window.innerHeight;
    max = Math.max(1, ScrollTrigger.maxScroll(window));
    let prev = -Infinity;
    positions = frames.map((k) => {
      const y = Math.max(Math.min(Math.max(anchorToScroll(k.anchor, vh), 0), max), prev + 1);
      prev = y;
      return y;
    });
    chapterTops = chapters.map(({ id }) => {
      const el = document.getElementById(id);
      return el ? el.getBoundingClientRect().top + window.scrollY : Infinity;
    });
  };

  const apply = (y: number) => {
    // An update can arrive before the first refresh (e.g. restored scroll on reload).
    if (positions.length !== frames.length) measure();
    const last = positions.length - 1;
    let i = 0;
    while (i < last && y >= positions[i + 1]) i++;
    const a = states[i];
    const b = states[Math.min(i + 1, last)];
    const t = i >= last ? 1 : Math.min(1, Math.max(0, (y - positions[i]) / (positions[i + 1] - positions[i])));
    const e = i >= last ? 1 : eases[i + 1](t);
    for (const key of RIG_KEYS) rig.target[key] = a[key] + (b[key] - a[key]) * e;

    const probe = y + window.innerHeight * 0.5;
    let c = 0;
    for (let j = 0; j < chapterTops.length; j++) if (chapterTops[j] <= probe) c = j;
    if (c !== activeChapter) {
      activeChapter = c;
      onChapter?.(c);
    }
    onProgress?.(y / max);
  };

  const trigger = ScrollTrigger.create({
    start: 0,
    end: "max",
    onRefresh: (self) => {
      measure();
      apply(self.scroll());
    },
    onUpdate: (self) => apply(self.scroll()),
  });

  return trigger;
}
