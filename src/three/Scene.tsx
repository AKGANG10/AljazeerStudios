"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { EngineStack } from "./objects/EngineStack";
import { Dust, Floor } from "./objects/Environment";
import { CameraRig } from "./camera/CameraRig";
import { PALETTE } from "./palette";
import { rig } from "./rig";

export type SceneProps = {
  quality: "high" | "low";
  motion: boolean;
  onOpacity: (value: number) => void;
  onReady: () => void;
};

/** One coherent world: the engine, a drafting-floor grid, dust and controlled light. */
export function Scene({ quality, motion, onOpacity, onReady }: SceneProps) {
  return (
    <>
      <color attach="background" args={[PALETTE.background]} />
      <fog attach="fog" args={[PALETTE.background, 13, 34]} />

      <hemisphereLight args={["#cfd8e3", PALETTE.background, 0.35]} />
      <directionalLight position={[6, 9, 5]} intensity={2.1} />
      <directionalLight position={[-7, 3, -6]} intensity={2.6} color={PALETTE.accent} />

      <Environment resolution={quality === "high" ? 128 : 64} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 6, -2]} rotation-x={Math.PI / 2} scale={[14, 1.4, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[-6, 2, 3]} rotation-y={Math.PI / 2} scale={[8, 0.6, 1]} />
        <Lightformer
          form="rect"
          intensity={1.4}
          color={PALETTE.accent}
          position={[6, 1, -4]}
          rotation-y={-Math.PI / 2}
          scale={[6, 0.35, 1]}
        />
      </Environment>

      <EngineStack quality={quality} motion={motion} />
      <Floor />
      <Dust count={quality === "high" ? 320 : 110} motion={motion} />
      <CameraRig motion={motion} onOpacity={onOpacity} />
      <ReadySignal onReady={onReady} demand={!motion} />
    </>
  );
}

/** Reports readiness after the first frames have actually rendered (env map included). */
function ReadySignal({ onReady, demand }: { onReady: () => void; demand: boolean }) {
  const frames = useRef(0);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    rig.invalidate = () => invalidate();
    return () => {
      rig.invalidate = () => {};
    };
  }, [invalidate]);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === 3) onReady();
    if (demand && frames.current < 4) invalidate();
  });
  return null;
}
