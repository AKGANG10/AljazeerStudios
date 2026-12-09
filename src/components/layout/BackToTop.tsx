"use client";

import { getLenis } from "@/animation/scroll";

export function BackToTop() {
  const onClick = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 2 });
    else window.scrollTo({ top: 0, behavior: "auto" });
    document.getElementById("main")?.focus({ preventScroll: true });
  };

  return (
    <button type="button" onClick={onClick} className="label text-muted transition-colors hover:text-ink">
      Back to top ↑
    </button>
  );
}
