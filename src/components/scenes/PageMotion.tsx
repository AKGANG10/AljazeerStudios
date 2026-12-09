"use client";

import { useGSAP } from "@/animation/scroll";
import { bindScrollEffects } from "@/animation/effects";
import { prefersReducedMotion } from "@/lib/device";

/** Inner-page DOM scroll effects (the 3D side is driven by SceneDirector). */
export function PageMotion() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    bindScrollEffects();
  });
  return null;
}
