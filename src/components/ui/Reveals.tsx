"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/animation/scroll";
import { prefersReducedMotion } from "@/lib/device";

/**
 * One shared reveal system for the page: any element marked `data-reveal`
 * below the fold fades/rises in once as it enters. Elements already on
 * screen are left untouched, so nothing flashes or hides content.
 */
export function Reveals() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const targets = gsap.utils
      .toArray<HTMLElement>("[data-reveal]")
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
    if (!targets.length) return;

    gsap.set(targets, { autoAlpha: 0, y: 36 });
    ScrollTrigger.batch(targets, {
      start: "top 90%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.08, overwrite: true }),
    });
  });

  return null;
}
