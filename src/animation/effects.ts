import { gsap } from "./scroll";

/**
 * Shared DOM scroll effects, opt-in by data attribute. All scrubbed, so they
 * reverse with scroll. Callers skip this under reduced motion.
 *  - data-scrub-words: child [data-word] spans light up in reading order
 *  - data-parallax="-20": vertical drift (yPercent) across the viewport
 *  - data-draw: hairline grows from the left
 *  - data-clip: media opens from an inset frame as it enters
 *  - data-marquee > data-marquee-track: band slides sideways
 *  - data-hero-title: page title lifts and recedes as the page scrolls on
 */
export function bindScrollEffects() {
  gsap.utils.toArray<HTMLElement>("[data-scrub-words]").forEach((block) => {
    gsap.fromTo(
      block.querySelectorAll("[data-word]"),
      { opacity: 0.14 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.5,
        scrollTrigger: { trigger: block, start: "top 78%", end: "bottom 42%", scrub: 0.6 },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
    gsap.to(el, {
      yPercent: Number(el.dataset.parallax) || -15,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
    });
  });

  gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 92%", end: "top 55%", scrub: 0.6 } },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(12% 9% 12% 9%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 98%", end: "top 40%", scrub: 0.6 },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>("[data-marquee]").forEach((band) => {
    gsap.fromTo(
      band.querySelector("[data-marquee-track]"),
      { xPercent: 0 },
      {
        xPercent: -33.3,
        ease: "none",
        scrollTrigger: { trigger: band, start: "top bottom", end: "bottom top", scrub: 0.4 },
      },
    );
  });

  const title = document.querySelector("[data-hero-title]");
  if (title) {
    gsap.to(title, {
      yPercent: -22,
      opacity: 0.3,
      ease: "none",
      scrollTrigger: { trigger: "#page-hero", start: "top top", end: "bottom top", scrub: true },
    });
  }
}
