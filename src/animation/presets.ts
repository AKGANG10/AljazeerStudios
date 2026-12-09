import { HOME_KEYFRAMES, type Keyframe } from "./choreography";
import type { RigState } from "@/three/rig";

/**
 * One scene, many compositions. Every route gets its own short scroll story
 * for the same engine; because the canvas persists across navigation, moving
 * between pages animates the engine from one composition to the next.
 */
export type ScenePreset = "home" | "work" | "case" | "services" | "studio" | "contact" | "notfound";

/** While long-form copy is on screen the engine steps back so text stays primary. */
const READING: Partial<RigState> = { dim: 0.24, mdim: 0.2, hl: 0, launch: 0 };

/** Shared closing chord: the launch composition behind the contact band. */
const LAUNCH: Keyframe = {
  anchor: { el: "#contact", align: 0.5, at: 0.5 },
  state: {
    gate: 0,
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
    hl: 0,
    dim: 0.8,
    mdim: 0.55,
    mY: 1.7,
  },
};

const afterHero = (state: Partial<RigState>): Keyframe => ({
  anchor: { el: "#page-hero", align: 1, at: 0.55 },
  state: { ...READING, ...state },
});

const serviceRows: Keyframe[] = [0, 1, 2, 3, 4].map((i) => ({
  anchor: { el: `#service-${i}`, align: 0.5, at: 0.5 },
  state: { focus: i, hl: 1, dim: 0.3, mdim: 0.24, rotY: 1.0 + i * 0.08, camY: 2.4 - i * 0.2 },
}));

export const PRESETS: Record<ScenePreset, Keyframe[]> = {
  home: HOME_KEYFRAMES,

  // Frames in a row, like a gallery wall, then a slow drift while browsing.
  work: [
    {
      anchor: { top: true },
      state: {
        gate: 1,
        explode: 1,
        hl: 0,
        focus: -2,
        rotY: -0.5,
        objX: 2.6,
        objY: 0.1,
        objZ: -1,
        camX: 8.2,
        camY: 2.0,
        camZ: 7.6,
        tgtX: 1.0,
        tgtY: 0,
        tgtZ: -1,
        glow: 0.85,
        dim: 1,
        mdim: 0.5,
        mY: -1.6,
      },
    },
    afterHero({ rotY: -0.15, camX: 6.2, camZ: 9.5, glow: 0.6 }),
    LAUNCH,
  ],

  // A compact slab, turning slowly as the case study is read.
  case: [
    {
      anchor: { top: true },
      state: {
        gate: 0,
        explode: 0.35,
        hl: 0,
        focus: -2,
        rotY: 0.9,
        objX: 3.4,
        objY: 1.3,
        objZ: -1,
        camX: 5.4,
        camY: 3.0,
        camZ: 11,
        tgtX: 0.5,
        tgtY: 0,
        tgtZ: 0,
        glow: 0.6,
        dim: 0.5,
        mdim: 0.35,
        mY: -1.2,
      },
    },
    afterHero({ rotY: 2.2, explode: 0.6, dim: 0.16, mdim: 0.14 }),
    LAUNCH,
  ],

  // Exploded layers; each service row lights its own layer, as on the homepage.
  services: [
    {
      anchor: { top: true },
      state: {
        gate: 0,
        explode: 1,
        hl: 1,
        focus: 0,
        rotY: 1.0,
        objX: 2.6,
        objY: 0,
        objZ: 0,
        camX: 2.3,
        camY: 2.5,
        camZ: 10.6,
        tgtX: 0.45,
        tgtY: -0.1,
        tgtZ: 0,
        glow: 0.7,
        dim: 1,
        mdim: 0.5,
        mY: -1.4,
      },
    },
    ...serviceRows,
    { anchor: { el: "#process-heading", align: 0, at: 0.65 }, state: { ...READING, focus: -2, explode: 0.7 } },
    LAUNCH,
  ],

  // The monolith: compact, close, then slowly revolving behind the philosophy.
  studio: [
    {
      anchor: { top: true },
      state: {
        gate: 0,
        explode: 0.12,
        hl: 0,
        focus: -2,
        rotY: 0.45,
        objX: 2.5,
        objY: 0.4,
        objZ: 0,
        camX: 4.6,
        camY: 2.4,
        camZ: 8.4,
        tgtX: 0.6,
        tgtY: 0,
        tgtZ: 0,
        glow: 0.65,
        dim: 1,
        mdim: 0.5,
        mY: -1.4,
      },
    },
    afterHero({ rotY: 2.6, explode: 0.45 }),
    LAUNCH,
  ],

  // Launch energy from the first frame, then a quiet backdrop behind the form.
  contact: [
    {
      anchor: { top: true },
      state: {
        gate: 0,
        explode: 0.9,
        hl: 0,
        focus: -2,
        rotY: 0.4,
        objX: 3.3,
        objY: 1.1,
        objZ: -1.5,
        camX: 2.2,
        camY: 0.2,
        camZ: 12.5,
        tgtX: 0.6,
        tgtY: 0.6,
        tgtZ: 0,
        glow: 1,
        launch: 0.3,
        dim: 0.55,
        mdim: 0.45,
        mY: -1.2,
      },
    },
    afterHero({ rotY: 0.9, glow: 0.8 }),
  ],

  notfound: [{ anchor: { top: true }, state: { dim: 0.7, mdim: 0.4, explode: 0.6, glow: 0.4 } }],
};
