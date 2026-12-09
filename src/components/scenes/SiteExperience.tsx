"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion, useDeviceTier } from "@/lib/device";
import { rig } from "@/three/rig";
import { ScenePoster } from "./ScenePoster";

const Experience = dynamic(() => import("@/three/Experience"), { ssr: false });

/**
 * Site-wide 3D layer, mounted once in the root layout so WebGL is created
 * once and persists across navigation. Each page directs it through
 * <SceneDirector>. All copy lives in HTML; this layer is enhancement only.
 */
export function SiteExperience() {
  const tier = useDeviceTier();
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const layerRef = useRef<HTMLDivElement>(null);
  const onReady = useCallback(() => setReady(true), []);

  // Reduced motion: the scene stays still and simply steps back once you start reading.
  useEffect(() => {
    if (!reduced) return;
    const onScroll = () => {
      if (layerRef.current) layerRef.current.style.opacity = window.scrollY > window.innerHeight * 0.6 ? "0.25" : "1";
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
