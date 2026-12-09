"use client";

import { useCallback, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import { Scene } from "./Scene";
import { INTRO_STATE } from "./rig";

type Props = {
  quality: "high" | "low";
  motion: boolean;
  onReady: () => void;
};

/**
 * WebGL entry point. Loaded with next/dynamic (ssr: false) so three.js never
 * touches the server bundle or blocks first paint.
 */
export default function Experience({ quality, motion, onReady }: Props) {
  const wrapper = useRef<HTMLDivElement>(null);
  const lastOpacity = useRef(-1);
  const maxDpr = quality === "high" ? 1.75 : 1.3;
  const [dpr, setDpr] = useState(maxDpr);

  // Called every frame by the camera rig; writes only when the value changes.
  const setOpacity = useCallback((value: number) => {
    if (!wrapper.current || Math.abs(value - lastOpacity.current) < 0.004) return;
    lastOpacity.current = value;
    wrapper.current.style.opacity = value.toFixed(3);
  }, []);

  return (
    <div ref={wrapper} className="absolute inset-0">
      <Canvas
        dpr={dpr}
        frameloop={motion ? "always" : "demand"}
        camera={{ fov: 30, near: 0.1, far: 90, position: [INTRO_STATE.camX, INTRO_STATE.camY, INTRO_STATE.camZ] }}
        gl={{ antialias: quality === "high", powerPreference: "high-performance", alpha: false, stencil: false }}
        style={{ pointerEvents: "none" }}
      >
        <PerformanceMonitor
          flipflops={3}
          onDecline={() => setDpr(1)}
          onIncline={() => setDpr(maxDpr)}
          onFallback={() => setDpr(1)}
        />
        <Scene quality={quality} motion={motion} onOpacity={setOpacity} onReady={onReady} />
      </Canvas>
    </div>
  );
}
