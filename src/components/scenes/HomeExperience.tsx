"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ScrollTrigger, useGSAP } from "@/animation/scroll";
import { createChoreography, type Chapter } from "@/animation/choreography";
import { usePrefersReducedMotion, useDeviceTier } from "@/lib/device";
import { rig } from "@/three/rig";
import { ScenePoster } from "./ScenePoster";

const Experience = dynamic(() => import("@/three/Experience"), { ssr: false });

const CHAPTERS: Chapter[] = [
  { id: "hero", label: "Intro" },
  { id: "positioning", label: "Positioning" },
  { id: "capabilities", label: "Capabilities" },
  { id: "work", label: "Selected work" },
  { id: "process", label: "Process" },
  { id: "studio", label: "Studio" },
  { id: "contact", label: "Contact" },
];

/**
 * Fixed background world for the homepage: picks a scene tier, lazy-loads
 * WebGL, runs the master scroll choreography and the chapter readout.
 * All copy lives in the HTML sections; this layer is enhancement only.
 */
export function HomeExperience() {
  const tier = useDeviceTier();
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const chapterRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  const onReady = useCallback(() => setReady(true), []);

  // Master scroll choreography (skipped entirely for reduced motion).
  useGSAP(
    () => {
      if (reduced) return;
      const trigger = createChoreography({
        chapters: CHAPTERS,
        onChapter: (i) => {
          if (chapterRef.current) chapterRef.current.textContent = String(i + 1).padStart(2, "0");
          if (labelRef.current) labelRef.current.textContent = CHAPTERS[i].label;
        },
        onProgress: (p) => {
          if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        },
      });
      document.fonts?.ready.then(() => ScrollTrigger.refresh());
      return () => trigger.kill();
    },
    { dependencies: [reduced] },
  );

  // Reduced motion: the scene stays still; it simply steps back once the hero is passed.
  useEffect(() => {
    if (!reduced) return;
    const hero = document.getElementById("hero");
    const layer = layerRef.current;
    if (!hero || !layer) return;
    const io = new IntersectionObserver(([entry]) => {
      layer.style.opacity = entry.isIntersecting ? "1" : "0.25";
    });
    io.observe(hero);
    return () => io.disconnect();
  }, [reduced]);

  // Gentle pointer parallax on fine pointers only.
  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      rig.pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      rig.pointer.y = (e.clientY / window.innerHeight - 0.5) * -2;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      rig.pointer.x = rig.pointer.y = 0;
    };
  }, [reduced]);

  const webgl = tier === "high" || tier === "low";

  return (
    <>
      <div
        ref={layerRef}
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-lvh transition-opacity duration-1000"
      >
        {tier === "none" ? <ScenePoster /> : null}
        {webgl ? (
          <div className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${ready ? "opacity-100" : "opacity-0"}`}>
            <Experience quality={tier} motion={!reduced} onReady={onReady} />
          </div>
        ) : null}
        {/* Edge vignette keeps copy legible over the scene */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_60%_40%,transparent_45%,rgb(8_9_11/0.75)_100%)]" />
      </div>

      <div
        aria-hidden
        className="pointer-events-none fixed bottom-6 left-[var(--gutter)] z-40 hidden items-center gap-4 md:flex"
      >
        <span className="label tabular-nums text-ink">
          <span ref={chapterRef}>01</span>
          <span className="text-muted"> / {String(CHAPTERS.length).padStart(2, "0")}</span>
        </span>
        <span className="relative block h-px w-24 overflow-hidden bg-line">
          <span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-accent" />
        </span>
        <span ref={labelRef} className="label text-muted">
          Intro
        </span>
      </div>

      {webgl && !ready ? (
        <p
          role="status"
          className="label pointer-events-none fixed bottom-6 right-[var(--gutter)] z-40 flex items-center gap-3 text-muted"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden />
          Initialising scene
        </p>
      ) : null}
    </>
  );
}
