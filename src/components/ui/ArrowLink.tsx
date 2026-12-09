import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "line";

type Props = Omit<ComponentProps<typeof Link>, "children"> & {
  children: ReactNode;
  variant?: Variant;
  arrow?: "right" | "down";
};

const base =
  "group relative inline-flex items-center gap-3 select-none text-[0.8125rem] font-medium uppercase tracking-[0.06em] transition-colors duration-300";

const variants: Record<Variant, string> = {
  solid:
    "h-12 rounded-[2px] bg-ink px-5 text-bg hover:bg-accent active:translate-y-px",
  line: "h-12 border-b border-line-strong pr-1 text-ink hover:border-accent hover:text-accent",
};

export function Arrow({ direction = "right" }: { direction?: "right" | "down" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className={`h-3.5 w-3.5 transition-transform duration-500 ease-out ${
        direction === "down" ? "rotate-90 group-hover:translate-y-0.5" : "group-hover:translate-x-1"
      }`}
    >
      <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Minimal high-contrast link-button with a directional arrow. */
export function ArrowLink({ children, variant = "solid", arrow = "right", className, ...props }: Props) {
  return (
    <Link {...props} className={`${base} ${variants[variant]} ${className ?? ""}`}>
      <span>{children}</span>
      <Arrow direction={arrow} />
    </Link>
  );
}
