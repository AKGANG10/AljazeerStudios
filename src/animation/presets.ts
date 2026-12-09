import { HOME_KEYFRAMES, type Keyframe } from "./choreography";
import type { RigState } from "@/three/rig";
import { capabilities } from "@/content/services";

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
  state: {
    focus: i,
    hl: 1,
    dim: 0.3,
    mdim: 0.24,
    explode: 1 - (i % 2) * 0.25,
    twist: i % 2 ? -0.28 : 0.28,
    rotY: 1.0 + i * 0.32,
    camX: 2.3 + Math.sin(i * 1.3) * 1.6,
    camY: 2.4 - i * 0.2,
  },
}));

/** Work index: the engine crosses to each project's text side and turns a new face to it. */
const projectRows: Keyframe[] = Array.from({ length: 8 }, (_, i) => {
  const side = i % 2 ? -1 : 1;
  return {
    anchor: { el: `#project-${i}`, align: 0.5, at: 0.5 },
    state: {
      gate: 0,
      explode: [0.55, 0.9, 0.35, 0.8][i % 4],
      twist: [0.5, -0.42, 0.32, -0.55][i % 4],
      hl: 0.8,
      focus: i % 5,
      rotY: 0.4 + i * 0.95,
      objX: 3 * side,
      objY: 0.2,
      objZ: 0,
      camX: 4.4 * side,
      camY: 1.6 + (i % 2) * 0.9,
      camZ: 11.5,
      tgtX: 0.9 * side,
      tgtY: 0,
      tgtZ: 0,
      glow: 0.8,
      launch: 0,
      dim: 0.3,
      mdim: 0.2,
      mY: -0.8,
    },
  };
});

/** Studio capabilities: each row lights its own layer, as on the homepage. */
const studioCaps: Keyframe[] = capabilities.map((c, i) => ({
  anchor: { el: `#studio-cap-${i}`, align: 0.5, at: 0.5 },
  state: {
    gate: 0,
    twist: 0,
    focus: c.layer,
    hl: 1,
    explode: 0.85,
    rotY: 1.0 + i * 0.16,
    objX: 3,
    objY: 0,
    objZ: 0,
    camX: 2.3 - i * 0.15,
    camY: 2.5 - i * 0.22,
    camZ: 10.6,
    tgtX: 0.45,
    tgtY: -0.1,
    tgtZ: 0,
    glow: 0.75,
    dim: 0.55,
    mdim: 0.24,
  },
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
    ...projectRows,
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
    // Chapters: the engine crosses to the open left column and twists per chapter.
    ...[0.45, -0.38, 0.6].map(
      (twist, i): Keyframe => ({
        anchor: { el: `#chapter-${i}`, align: 0.5, at: 0.5 },
        state: {
          twist,
          explode: 0.6 + i * 0.12,
          hl: 1,
          focus: i * 2,
          rotY: 2.8 + i * 0.8,
          objX: -3.6,
          objY: 0.3,
          objZ: 0,
          camX: -4.2,
          camY: 2.2 + i * 0.4,
          camZ: 10,
          tgtX: -0.8,
          tgtY: 0,
          tgtZ: 0,
          glow: 0.8,
          dim: 0.38,
          mdim: 0.2,
          mY: -0.6,
        },
      }),
    ),
    // Gallery: frames fan out in a row behind the screens.
    {
      anchor: { el: "#gallery", align: 0.5, at: 0.5 },
      state: {
        twist: 0,
        gate: 1,
        explode: 1,
        hl: 0,
        focus: -2,
        rotY: -0.45,
        objX: 1.6,
        objY: 0.6,
        objZ: -1,
        camX: 8,
        camY: 2.2,
        camZ: 8,
        tgtX: 0.8,
        tgtY: 0,
        tgtZ: -1,
        dim: 0.3,
        mdim: 0.2,
      },
    },
    {
      anchor: { el: "#outcome", align: 0.5, at: 0.5 },
      state: { gate: 0, twist: -0.5, explode: 0.45, rotY: 5.2, objX: -3, camX: -3.4, camY: 3, camZ: 10.5, tgtX: -0.8, tgtZ: 0, objZ: 0, dim: 0.42 },
    },
    // Next project: compact, centred monolith behind the title.
    {
      anchor: { el: "#next-project", align: 0.5, at: 0.5 },
      state: { twist: 0, explode: 0.12, rotY: 6.4, objX: 0, objY: 0, camX: 0, camY: 3.2, camZ: 9.5, tgtX: 0, tgtY: 0, glow: 1, dim: 0.5, mdim: 0.4, mY: 0 },
    },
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
    { anchor: { el: "#process-heading", align: 0, at: 0.65 }, state: { ...READING, focus: -2, explode: 0.8, twist: 0.6, rotY: 2.8 } },
    { anchor: { el: "#services-process", align: 1, at: 0.9 }, state: { twist: -0.4, explode: 0.5, rotY: 4.2, camX: -1.5, camY: 3.4 } },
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
    // Statement: the monolith opens into a helix while the words light up.
    {
      anchor: { el: "#statement", align: 0.5, at: 0.5 },
      state: { twist: 0.7, explode: 0.9, rotY: 3.1, glow: 0.95, dim: 0.36, mdim: 0.22 },
    },
    // Philosophy: frames line up behind the three principles.
    {
      anchor: { el: "#philosophy", align: 0.5, at: 0.5 },
      state: {
        twist: 0,
        gate: 1,
        explode: 1,
        rotY: -0.35,
        objX: 1.2,
        objY: 0.4,
        objZ: -1,
        camX: 7,
        camY: 2.6,
        camZ: 9,
        tgtX: 0.6,
        tgtY: 0,
        tgtZ: -1,
        dim: 0.3,
        mdim: 0.2,
      },
    },
    ...studioCaps,
    {
      anchor: { el: "#studio-process", align: 0.5, at: 0.5 },
      state: { ...READING, focus: -2, twist: -0.5, explode: 0.6, rotY: 4.2, dim: 0.3 },
    },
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
    { anchor: { el: "#enquiry", align: 0.5, at: 0.5 }, state: { twist: 0.5, rotY: 2.2, explode: 1, launch: 0.6, dim: 0.32 } },
    { anchor: { el: "#enquiry", align: 1, at: 1 }, state: { twist: -0.3, rotY: 3.4, launch: 1, explode: 0.95, glow: 1, dim: 0.4 } },
  ],

  notfound: [{ anchor: { top: true }, state: { dim: 0.7, mdim: 0.4, explode: 0.6, twist: 0.4, glow: 0.4 } }],
};
