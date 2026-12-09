"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { site } from "@/content/site";
import { lockScroll } from "@/animation/scroll";

/**
 * Fixed header (wordmark left, MENU right) and the full-screen menu.
 * The menu is a native modal <dialog>: focus trapping, Escape and
 * background inertness come from the platform.
 */
export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  // Hide on scroll down, reveal on scroll up. Direct DOM write, no re-render.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const header = headerRef.current;
      if (!header) return;
      header.dataset.hidden = y > 160 && y > last + 2 ? "true" : y < last - 2 || y < 160 ? "false" : header.dataset.hidden;
      header.dataset.scrolled = y > 24 ? "true" : "false";
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = useCallback(() => {
    dialogRef.current?.showModal();
    lockScroll(true);
    setOpen(true);
  }, []);

  const closeMenu = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  // Fires for every close path (button, link, Escape).
  const onDialogClose = useCallback(() => {
    lockScroll(false);
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <header
        ref={headerRef}
        data-hidden="false"
        data-scrolled="false"
        className="site-header fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-out data-[hidden=true]:-translate-y-full"
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between">
          <Link href="/" aria-label="ALJAZEER Studio — home" className="text-ink">
            <Logo />
          </Link>
          <MenuButton ref={triggerRef} label="Menu" expanded={open} onClick={openMenu} />
        </div>
      </header>

      <dialog
        ref={dialogRef}
        aria-label="Site menu"
        onClose={onDialogClose}
        className="menu-dialog fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-bg p-0 text-ink backdrop:bg-transparent"
      >
        <div className="flex h-full flex-col">
          <div className="container-x flex h-[var(--header-h)] shrink-0 items-center justify-between">
            <Link href="/" onClick={closeMenu} aria-label="ALJAZEER Studio — home">
              <Logo />
            </Link>
            <MenuButton label="Close" expanded onClick={closeMenu} autoFocus />
          </div>

          <nav aria-label="Primary" className="container-x flex flex-1 flex-col justify-center">
            <ul className="border-t border-line">
              {site.nav.map((item, i) => (
                <li key={item.href} className="border-b border-line" style={{ "--i": i } as React.CSSProperties}>
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className="menu-link group flex items-baseline justify-between gap-6 py-3 sm:py-4"
                  >
                    <span className="line-mask">
                      <span className="font-display block text-[clamp(2.75rem,8.5vw,8rem)] leading-[0.95] uppercase transition-colors duration-300 group-hover:text-accent group-focus-visible:text-accent">
                        {item.label}
                      </span>
                    </span>
                    <span className="label text-muted transition-colors group-hover:text-ink">0{i + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="container-x menu-foot flex shrink-0 flex-wrap items-end justify-between gap-4 pb-8 pt-6">
            <p className="label max-w-xs text-muted">Digital product &amp; web development studio</p>
            <Link
              href="/contact"
              onClick={closeMenu}
              className="label border-b border-line-strong pb-1 text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Start a project →
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}

type MenuButtonProps = {
  label: string;
  expanded: boolean;
  onClick: () => void;
  autoFocus?: boolean;
  ref?: React.Ref<HTMLButtonElement>;
};

function MenuButton({ label, expanded, onClick, autoFocus, ref }: MenuButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      autoFocus={autoFocus}
      aria-expanded={expanded}
      aria-haspopup="dialog"
      className="group label flex h-11 items-center gap-3 text-ink"
    >
      <span className="transition-colors group-hover:text-accent">{label}</span>
      <span aria-hidden className="relative flex h-3 w-6 flex-col justify-between">
        <span
          className={`h-px w-full origin-center bg-current transition-transform duration-500 ease-out ${
            label === "Close" ? "translate-y-[5.5px] rotate-45" : "group-hover:scale-x-75"
          }`}
        />
        <span
          className={`h-px w-full origin-center bg-current transition-transform duration-500 ease-out ${
            label === "Close" ? "-translate-y-[5.5px] -rotate-45" : ""
          }`}
        />
      </span>
    </button>
  );
}
