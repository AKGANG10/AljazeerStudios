"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/animation/scroll";
import { bindScrollEffects } from "@/animation/effects";
import { prefersReducedMotion } from "@/lib/device";

/**
 * Homepage typography choreography (DOM only). Hierarchy: the camera leads
 * (see choreography.ts), type follows, details last.
 */
export function HomeMotion() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;

    // Scene 01 — hero entrance: masked lines rise, supporting copy follows.
    gsap
      .timeline({ delay: 0.15 })
      .fromTo(
        "[data-hero-line] > span",
        { yPercent: 108, y: 0 },
        { yPercent: 0, y: 0, duration: 1.6, ease: "expo.out", stagger: 0.12 },
      )
      .fromTo(
        "[data-hero-fade]",
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 1.2, ease: "expo.out", stagger: 0.08, clearProps: "transform" },
        0.55,
      );
    // CSS fallback animations are no longer needed once GSAP owns these.
    gsap.set(["[data-hero-line] > span", "[data-hero-fade]"], { animation: "none" });

    // Shared scrubbed effects: words, drifts, hairlines, media frames, band.
    bindScrollEffects();

    // Scene 06 — studio: statement drifts, capabilities rise as hairlines draw, (band via effects).
    gsap.to("#studio-title", {
      yPercent: -18,
      ease: "none",
      scrollTrigger: { trigger: "#studio", start: "top bottom", end: "bottom top", scrub: true },
    });
    const caps = document.querySelector("[data-studio-caps]");
    if (caps) {
      gsap
        .timeline({ scrollTrigger: { trigger: caps, start: "top 85%", end: "bottom 50%", scrub: 0.8 } })
        .fromTo(caps.querySelectorAll("[data-cap-line]"), { scaleX: 0 }, { scaleX: 1, ease: "none", stagger: 0.15 }, 0)
        .fromTo(
          caps.querySelectorAll(".line-mask > span"),
          { yPercent: 110 },
          { yPercent: 0, ease: "power2.out", stagger: 0.15 },
          0.1,
        );
    }
    // Scene 03 — the capability row crossing the viewport centre is active.
    const list = document.querySelector<HTMLElement>("[data-cap-list]");
    if (list) {
      list.dataset.enhanced = "true";
      gsap.utils.toArray<HTMLElement>(".cap-item").forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 55%",
          end: "bottom 55%",
          toggleClass: { targets: item, className: "is-active" },
        });
      });
    }

    // Scene 05 — sticky stepper: progress through the track selects a step.
    const stepper = document.querySelector<HTMLElement>("[data-stepper]");
    const steps = gsap.utils.toArray<HTMLElement>(".process-step");
    if (stepper && steps.length) {
      stepper.dataset.enhanced = "true";
      let current = -1;
      ScrollTrigger.create({
        trigger: "#process",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const i = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
          if (i === current) return;
          current = i;
          steps.forEach((s, k) => s.classList.toggle("is-active", k === i));
        },
        onRefresh: (self) => {
          const i = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
          current = i;
          steps.forEach((s, k) => s.classList.toggle("is-active", k === i));
        },
      });
    }
  });

  return null;
}
