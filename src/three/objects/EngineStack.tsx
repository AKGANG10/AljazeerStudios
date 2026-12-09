"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  AdditiveBlending,
  BoxGeometry,
  Color,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Path,
  PlaneGeometry,
  PointLight,
  Shape,
  Sprite,
  SpriteMaterial,
} from "three";
import { LAYER_TO_CAPABILITY, rig } from "../rig";
import { createGlowTexture, createPlateTextures } from "../materials/patterns";
import { PALETTE } from "../palette";

const PLATES = 5;
const SIZE = 2.2;
const FRAME = 0.085;
const GATE_GAP = 1.7;
const PULSES = 4;

const smooth = (x: number) => {
  const t = MathUtils.clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

function createFrameGeometry() {
  const h = SIZE / 2;
  const shape = new Shape();
  shape.moveTo(-h, -h).lineTo(h, -h).lineTo(h, h).lineTo(-h, h).closePath();
  const i = h - FRAME;
  const hole = new Path();
  hole.moveTo(-i, -i).lineTo(-i, i).lineTo(i, i).lineTo(i, -i).closePath();
  shape.holes.push(hole);
  const geo = new ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 1,
    curveSegments: 1,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

type Props = { quality: "high" | "low"; motion: boolean };

/**
 * The "Digital Engine": five framed layers (one per capability) threaded by a
 * light core. It compacts, explodes into layers, and swings into a row of
 * gates for the process chapter, all driven by `rig.current`.
 */
export function EngineStack({ quality, motion }: Props) {
  const root = useRef<Group>(null);
  const plates = useRef<(Group | null)[]>([]);
  const rails = useRef<(Mesh | null)[]>([]);
  const beam = useRef<Group>(null);
  const halo = useRef<Mesh>(null);
  const pulses = useRef<(Sprite | null)[]>([]);
  const light = useRef<PointLight>(null);

  const assets = useMemo(() => {
    const textures = createPlateTextures(quality === "high" ? 512 : 256);
    const glow = createGlowTexture();
    const frameGeo = createFrameGeometry();
    const panelGeo = new PlaneGeometry(SIZE - FRAME * 2, SIZE - FRAME * 2).rotateX(-Math.PI / 2);
    const railGeo = new BoxGeometry(0.03, 1, 0.03);
    const coreGeo = new CylinderGeometry(0.006, 0.006, 18, 6, 1, true);
    const haloGeo = new CylinderGeometry(0.06, 0.06, 18, 12, 1, true);

    const frameMats = textures.map(
      () =>
        new MeshStandardMaterial({
          color: PALETTE.metal,
          metalness: 0.92,
          roughness: 0.3,
          emissive: PALETTE.accent,
          emissiveIntensity: 0,
        }),
    );
    const panelMat = new MeshStandardMaterial({
      color: PALETTE.glass,
      metalness: 0.6,
      roughness: 0.38,
      transparent: true,
      opacity: 0.82,
      side: DoubleSide,
    });
    const patternMats = textures.map(
      (map) =>
        new MeshBasicMaterial({
          map,
          color: PALETTE.line,
          transparent: true,
          opacity: 0.3,
          blending: AdditiveBlending,
          depthWrite: false,
          side: DoubleSide,
          toneMapped: false,
        }),
    );
    const railMat = new MeshStandardMaterial({ color: PALETTE.metal, metalness: 0.9, roughness: 0.35 });
    const coreMat = new MeshBasicMaterial({
      color: PALETTE.accent,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const haloMat = coreMat.clone();
    const pulseBase = new SpriteMaterial({
      map: glow,
      color: PALETTE.accent,
      transparent: true,
      blending: AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const pulseMats = Array.from({ length: PULSES }, () => pulseBase.clone());
    pulseBase.dispose();

    return {
      textures,
      glow,
      frameGeo,
      panelGeo,
      railGeo,
      coreGeo,
      haloGeo,
      frameMats,
      panelMat,
      patternMats,
      railMat,
      coreMat,
      haloMat,
      pulseMats,
    };
  }, [quality]);

  useEffect(
    () => () => {
      const a = assets;
      [...a.textures, a.glow].forEach((t) => t.dispose());
      [a.frameGeo, a.panelGeo, a.railGeo, a.coreGeo, a.haloGeo].forEach((g) => g.dispose());
      [...a.frameMats, ...a.patternMats, a.panelMat, a.railMat, a.coreMat, a.haloMat, ...a.pulseMats].forEach((m) =>
        m.dispose(),
      );
    },
    [assets],
  );

  const tmpColor = useMemo(() => new Color(), []);
  const lineColor = useMemo(() => new Color(PALETTE.line), []);
  const accentColor = useMemo(() => new Color(PALETTE.accent), []);

  useFrame((state) => {
    const s = rig.current;
    const t = motion ? state.clock.elapsedTime : 0;
    const g = root.current;
    if (!g) return;

    g.position.set(s.objX, s.objY + Math.sin(t * 0.6) * 0.05, s.objZ);
    g.rotation.y = s.rotY + Math.sin(t * 0.21) * 0.05;

    const spacing = MathUtils.lerp(0.15, 0.8, s.explode);
    const stackHeight = spacing * (PLATES - 1);

    for (let i = 0; i < PLATES; i++) {
      const p = plates.current[i];
      if (!p) continue;
      const gi = smooth(s.gate * 1.6 - i * 0.15);
      const order = MathUtils.lerp(LAYER_TO_CAPABILITY[i], i, gi);
      const h = s.hl * Math.max(0, 1 - Math.abs(s.focus - order));
      const bob = Math.sin(t * 0.9 + i * 0.8) * 0.018 * s.explode;

      const sy = (2 - i) * spacing + bob;
      const gx = (i - 2) * GATE_GAP;
      p.position.set(
        MathUtils.lerp(h * 0.5, gx, gi),
        MathUtils.lerp(sy, h * 0.28 + bob, gi),
        0,
      );
      p.rotation.z = gi * (Math.PI / 2);
      p.rotation.y = (i - 2) * s.twist * (1 - gi);
      p.rotation.x = Math.sin(t * 0.5 + i) * 0.012 * s.explode;

      const frame = assets.frameMats[i];
      frame.emissiveIntensity = 0.03 + h * 1.6 + s.launch * 0.45;
      const pattern = assets.patternMats[i];
      pattern.opacity = 0.26 + h * 0.65 + s.launch * 0.35;
      pattern.color.copy(tmpColor.copy(lineColor).lerp(accentColor, Math.min(1, h + s.launch * 0.8)));
    }

    assets.panelMat.opacity = 0.84 - s.gate * 0.5;

    const railScale = Math.max(0.0001, (1 - smooth(s.gate * 2)) * (1 - smooth(Math.abs(s.twist) * 2.5)));
    for (let r = 0; r < 4; r++) {
      const rail = rails.current[r];
      if (!rail) continue;
      rail.scale.set(railScale, stackHeight + 0.35, railScale);
      rail.visible = railScale > 0.01;
    }

    if (beam.current) beam.current.rotation.z = -smooth(s.gate) * (Math.PI / 2);
    assets.coreMat.opacity = 0.3 + s.glow * 0.7;
    assets.haloMat.opacity = s.glow * 0.08 + s.launch * 0.16;
    if (halo.current) {
      const w = 1 + s.launch * 2.5;
      halo.current.scale.set(w, 1, w);
    }

    const speed = 0.06 + s.glow * 0.05 + s.launch * 0.35;
    for (let k = 0; k < PULSES; k++) {
      const sp = pulses.current[k];
      if (!sp) continue;
      const u = (((t * speed + k / PULSES) % 1) + 1) % 1;
      sp.position.y = u * 14 - 7;
      const fade = Math.sin(u * Math.PI);
      const size = (0.16 + s.launch * 0.14) * (0.6 + fade * 0.4);
      sp.scale.set(size, size, size);
      sp.material.opacity = fade * (0.35 + s.glow * 0.65);
    }

    if (light.current) light.current.intensity = 1.5 + s.glow * 5 + s.launch * 10;
  });

  const corners: [number, number][] = [
    [1, 1],
    [1, -1],
    [-1, 1],
    [-1, -1],
  ];
  const railOffset = SIZE / 2 - FRAME / 2;

  return (
    <group ref={root}>
      {Array.from({ length: PLATES }, (_, i) => (
        <group key={i} ref={(el) => void (plates.current[i] = el)}>
          <mesh geometry={assets.frameGeo} material={assets.frameMats[i]} />
          <mesh geometry={assets.panelGeo} material={assets.panelMat} />
          <mesh geometry={assets.panelGeo} material={assets.patternMats[i]} position-y={0.014} />
        </group>
      ))}

      {corners.map(([x, z], r) => (
        <mesh
          key={r}
          ref={(el) => void (rails.current[r] = el)}
          geometry={assets.railGeo}
          material={assets.railMat}
          position={[x * railOffset, 0, z * railOffset]}
        />
      ))}

      <group ref={beam}>
        <mesh geometry={assets.coreGeo} material={assets.coreMat} />
        <mesh ref={halo} geometry={assets.haloGeo} material={assets.haloMat} />
        {Array.from({ length: PULSES }, (_, k) => (
          <sprite key={k} ref={(el) => void (pulses.current[k] = el)} material={assets.pulseMats[k]} />
        ))}
      </group>

      <pointLight ref={light} color={PALETTE.accent} distance={7} decay={1.6} intensity={2} />
    </group>
  );
}
