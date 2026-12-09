/**
 * Shared, mutable scene state. The DOM scroll choreography writes `target`;
 * the render loop eases `current` toward it. No React state is involved, so
 * scrolling never triggers React renders.
 */
export type RigState = {
  camX: number;
  camY: number;
  camZ: number;
  tgtX: number;
  tgtY: number;
  tgtZ: number;
  objX: number;
  objY: number;
  objZ: number;
  /** Stack yaw (radians). */
  rotY: number;
  /** 0 = compact slab, 1 = fully exploded layers. */
  explode: number;
  /** 0 = horizontal stack, 1 = vertical gates in a row (process). */
  gate: number;
  /** Highlighted capability / step index (continuous). */
  focus: number;
  /** Highlight strength 0..1. */
  hl: number;
  /** Staggered yaw per plate (radians); non-zero twists the stack into a helix. */
  twist: number;
  /** Core beam intensity 0..1. */
  glow: number;
  /** Final "launch" energy 0..1. */
  launch: number;
  /** Scene visibility 0..1 (applied as canvas opacity). */
  dim: number;
  /** Portrait only: extra visibility multiplier so copy stays legible over the scene. */
  mdim: number;
  /** Portrait only: vertical framing offset (negative = object sits higher on screen). */
  mY: number;
};

export type RigKey = keyof RigState;

export const INTRO_STATE: RigState = {
  camX: 5.2,
  camY: 3.3,
  camZ: 8.6,
  tgtX: 0.15,
  tgtY: -0.35,
  tgtZ: 0,
  objX: 1.75,
  objY: 0.55,
  objZ: 0,
  rotY: 0.62,
  explode: 0.1,
  gate: 0,
  focus: -2,
  hl: 0,
  twist: 0,
  glow: 0.55,
  launch: 0,
  dim: 1,
  mdim: 0.9,
  mY: -0.75,
};

export const rig = {
  target: { ...INTRO_STATE },
  current: { ...INTRO_STATE },
  /** Normalised pointer (-1..1), desktop only. */
  pointer: { x: 0, y: 0 },
  /** Requests a frame when the canvas renders on demand (reduced motion). Set by the scene. */
  invalidate: () => {},
};

export const RIG_KEYS = Object.keys(INTRO_STATE) as RigKey[];

/** Maps each plate (0 = top) to the capability index it represents. Mirrors content/services `layer`. */
export const LAYER_TO_CAPABILITY = [1, 3, 2, 0, 4];
