"use client";

import { useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { MathUtils, Vector3 } from "three";
import { rig, RIG_KEYS } from "../rig";

type Props = {
  motion: boolean;
  onOpacity: (value: number) => void;
};

/**
 * Eases the rig toward its scroll target (frame-rate independent inertia),
 * adapts the composition to portrait screens, and drives the camera.
 */
export function CameraRig({ motion, onOpacity }: Props) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const look = useMemo(() => new Vector3(), []);
  const pointer = useMemo(() => ({ x: 0, y: 0 }), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.1);
    const { current, target } = rig;

    for (const key of RIG_KEYS) {
      current[key] = motion ? MathUtils.damp(current[key], target[key], 2.6, dt) : target[key];
    }

    // Subtle pointer parallax (desktop only; rig.pointer stays 0 elsewhere).
    pointer.x = MathUtils.damp(pointer.x, rig.pointer.x, 2, dt);
    pointer.y = MathUtils.damp(pointer.y, rig.pointer.y, 2, dt);

    // Portrait screens: pull back and centre the object behind the copy.
    const aspect = size.width / size.height;
    const portrait = aspect < 1;
    const pull = portrait ? MathUtils.clamp(0.62 / aspect, 1, 1.45) : aspect < 1.3 ? 1.12 : 1;
    const center = portrait ? 0.85 : 0;
    const tx = MathUtils.lerp(current.tgtX, current.objX, center);
    const tz = MathUtils.lerp(current.tgtZ, current.objZ, center);
    const ty = current.tgtY + (portrait ? current.mY : 0);

    camera.position.set(
      tx + (current.camX - current.tgtX) * pull + pointer.x * 0.35,
      ty + (current.camY - current.tgtY) * pull + pointer.y * 0.2,
      tz + (current.camZ - current.tgtZ) * pull,
    );
    look.set(tx, ty, tz);
    camera.lookAt(look);

    onOpacity(current.dim * (portrait ? current.mdim : 1));
  });

  return null;
}
