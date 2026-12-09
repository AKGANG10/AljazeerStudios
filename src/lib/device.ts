"use client";

import { useSyncExternalStore } from "react";

function subscribeMedia(query: string) {
  return (cb: () => void) => {
    const mql = window.matchMedia(query);
    mql.addEventListener("change", cb);
    return () => mql.removeEventListener("change", cb);
  };
}

/** SSR-safe media query hook (server snapshot = false). */
export function useMediaQuery(query: string) {
  return useSyncExternalStore(
    subscribeMedia(query),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export type DeviceTier = "high" | "low" | "none";

/** Decides whether (and how richly) to run the WebGL scene. */
export function detectDeviceTier(): DeviceTier {
  if (typeof window === "undefined") return "none";
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (nav.connection?.saveData) return "none";

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return "none";
  } catch {
    return "none";
  }

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const small = window.innerWidth < 768;
  const lowMemory = typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4;
  const fewCores = (navigator.hardwareConcurrency || 8) <= 4;
  return coarse || small || lowMemory || fewCores ? "low" : "high";
}

let cachedTier: DeviceTier | undefined;
const noopSubscribe = () => () => {};

/** Device tier, computed once on the client; null during SSR/hydration. */
export function useDeviceTier(): DeviceTier | null {
  return useSyncExternalStore(
    noopSubscribe,
    () => (cachedTier ??= detectDeviceTier()),
    () => null,
  );
}
