"use client";

import { useRef } from "react";
import { ScrollTrigger, useGSAP } from "@/animation/scroll";
import { createChoreography, resolveStates, type Chapter } from "@/animation/choreography";
import { PRESETS, type ScenePreset } from "@/animation/presets";
import { prefersReducedMotion } from "@/lib/device";
import { rig, RIG_KEYS } from "@/three/rig";

const HOME_CHAPTERS: Chapter[] = [
  { id: "hero", label: "Intro" },
  { id: "positioning", label: "Positioning" },
  { id: "capabilities", label: "Capabilities" },
  { id: "work", label: "Selected work" },
  { id: "process", label: "Process" },
  { id: "studio", label: "Studio" },
  { id: "contact", label: "Contact" },
];

/**
 * Per-page direction for the persistent 3D layer: runs that page's master
 * scroll timeline (killed automatically when the page goes away). The
 * homepage also gets the chapter readout.
 */
export function SceneDirector({ preset }: { preset: ScenePreset }) {
  const chapterRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const isHome = preset === "home";

  useGSAP(
    () => {
      const keyframes = PRESETS[preset];

      // Reduced motion: no scroll-driven movement, just this page's still composition.
      if (prefersReducedMotion()) {
        const [first] = resolveStates(keyframes);
        for (const key of RIG_KEYS) rig.target[key] = first[key];
        rig.invalidate();
        return;
      }

      const trigger = createChoreography({
        keyframes,
        chapters: isHome ? HOME_CHAPTERS : [],
        onChapter: (i) => {
          if (chapterRef.current) chapterRef.current.textContent = String(i + 1).padStart(2, "0");
          if (labelRef.current) labelRef.current.textContent = HOME_CHAPTERS[i]?.label ?? "";
        },
        onProgress: (p) => {
          if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        },
      });
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => trigger.kill();
    },
    { dependencies: [preset] },
  );

  if (!isHome) return null;

  return (
    <div aria-hidden className="pointer-events-none fixed bottom-6 left-[var(--gutter)] z-40 hidden items-center gap-4 md:flex">
      <span className="label tabular-nums text-ink">
        <span ref={chapterRef}>01</span>
        <span className="text-muted"> / {String(HOME_CHAPTERS.length).padStart(2, "0")}</span>
      </span>
      <span className="relative block h-px w-24 overflow-hidden bg-line">
        <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-accent" />
      </span>
      <span ref={labelRef} className="label text-muted">
        Intro
      </span>
    </div>
  );
}
