"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Grid } from "@react-three/drei";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  Points,
  PointsMaterial,
} from "three";
import { createRandom } from "@/lib/random";
import { createGlowTexture } from "../materials/patterns";
import { PALETTE } from "../palette";
import { rig } from "../rig";

const FLOOR_Y = -2.6;

/** Drafting-table floor: a fading grid plus a faint light pool under the engine. */
export function Floor() {
  const pool = useRef<Mesh>(null);
  const assets = useMemo(() => {
    const tex = createGlowTexture(128);
    const geo = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const mat = new MeshBasicMaterial({
      map: tex,
      color: PALETTE.accent,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    return { tex, geo, mat };
  }, []);

  useEffect(
    () => () => {
      assets.tex.dispose();
      assets.geo.dispose();
      assets.mat.dispose();
    },
    [assets],
  );

  useFrame(() => {
    const s = rig.current;
    if (!pool.current) return;
    pool.current.position.set(s.objX, FLOOR_Y + 0.01, s.objZ);
    const w = 7 + s.launch * 5 + s.gate * 6;
    pool.current.scale.set(w, 1, w * (1 - s.gate * 0.55));
    assets.mat.opacity = 0.05 + s.glow * 0.07 + s.launch * 0.12;
  });

  return (
    <group>
      <Grid
        position={[0, FLOOR_Y, 0]}
        infiniteGrid
        cellSize={0.5}
        cellThickness={0.6}
        cellColor={PALETTE.gridCell}
        sectionSize={2.5}
        sectionThickness={1}
        sectionColor={PALETTE.gridSection}
        fadeDistance={34}
        fadeStrength={2.2}
      />
      <mesh ref={pool} geometry={assets.geo} material={assets.mat} />
    </group>
  );
}

/** Sparse suspended dust for depth. Deterministic, a single draw call. */
export function Dust({ count, motion }: { count: number; motion: boolean }) {
  const points = useRef<Points>(null);
  const assets = useMemo(() => {
    const rand = createRandom(7);
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (rand() - 0.5) * 26;
      pos[i * 3 + 1] = FLOOR_Y + rand() * 10;
      pos[i * 3 + 2] = (rand() - 0.65) * 22;
    }
    const geo = new BufferGeometry();
    geo.setAttribute("position", new BufferAttribute(pos, 3));
    const mat = new PointsMaterial({
      color: PALETTE.dust,
      size: 0.028,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    return { geo, mat };
  }, [count]);

  useEffect(
    () => () => {
      assets.geo.dispose();
      assets.mat.dispose();
    },
    [assets],
  );

  useFrame((_, dt) => {
    if (motion && points.current) points.current.rotation.y += dt * 0.006;
  });

  return <points ref={points} geometry={assets.geo} material={assets.mat} />;
}
