"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./Navbar.css";

export const NAV_LINKS = [
  { label: "Home", href: "/", center: 336, size: 25, scale: 0.8 },
  { label: "About", href: "/about", center: 432, size: 25, scale: 0.8 },
  { label: "Events", href: "/events", center: 534, size: 25, scale: 0.8 },
  { label: "MUN", href: "/mun", center: 632, size: 25, scale: 0.84 },
  { label: "Merch", href: "/merch", center: 730, size: 25, scale: 0.8 },
  { label: "FAQs", href: "/faqs", center: 828, size: 22, scale: 0.96 },
  {
    label: "Sponsors",
    href: "/sponsors",
    center: 942,
    size: 22,
    scale: 0.92,
  },
] as const;

/** Keep in step with the `phone` variant in globals.css. */
const DESKTOP_QUERY = "(min-width: 48rem)";

function isLinkActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  if (href.startsWith("/#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    let resetOnFirst = true;

    const check = () => {
      frame = 0;
      const y = window.scrollY;
      const footer =
        document.getElementById("footer") ?? document.getElementById("contact");
      const footerVisible = footer
        ? footer.getBoundingClientRect().top < window.innerHeight * 0.92
        : false;

      if (resetOnFirst) {
        resetOnFirst = false;
        setHidden(footerVisible);
      } else if (footerVisible) {
        setHidden(true);
      } else if (y <= 32) {
        setHidden(false);
      } else if (y > lastY + 4) {
        setHidden(true);
      } else if (y < lastY - 4) {
        setHidden(false);
      }

      lastY = y;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  const isHidden = hidden && !open;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.navbarVisible = isHidden ? "false" : "true";
    return () => {
      delete root.dataset.navbarVisible;
    };
  }, [isHidden]);

  return (
    <>
      <div
        className="navbar__scrim"
        data-open={open ? "true" : undefined}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
      <div
        ref={rootRef}
        className="navbar"
        data-hidden={isHidden ? "true" : undefined}
        data-open={open ? "true" : undefined}
        onBlur={(event) => {
          // Tabbing out of the menu closes it.
          const next = event.relatedTarget;
          if (next && !event.currentTarget.contains(next)) setOpen(false);
        }}
      >
        <div className="navbar__plaque" aria-hidden="true">
          <Image className="navbar__plaque-cap" src="/images/hero/nav-cap-l.webp" alt="" width={167} height={275} priority draggable={false} />
          <Image className="navbar__plaque-mid" src="/images/hero/nav-mid.webp" alt="" width={256} height={275} priority draggable={false} />
          <Image className="navbar__plaque-cap" src="/images/hero/nav-cap-r.webp" alt="" width={167} height={275} priority draggable={false} />
        </div>

        <nav className="navbar__navigation" aria-label="Primary">
          {/* Compact phone header bar using the same Figma 3-slice plaque */}
          <div className="navbar__mobile-frame">
            <div className="navbar__mobile-bg" aria-hidden="true">
              <Image className="navbar__plaque-cap" src="/images/hero/nav-cap-l.webp" alt="" width={167} height={275} priority draggable={false} />
              <Image className="navbar__plaque-mid" src="/images/hero/nav-mid.webp" alt="" width={256} height={275} priority draggable={false} />
              <Image className="navbar__plaque-cap" src="/images/hero/nav-cap-r.webp" alt="" width={167} height={275} priority draggable={false} />
            </div>
            <div className="navbar__mobile-bar">
              <span aria-hidden="true">Menu</span>
              <button
                ref={buttonRef}
                type="button"
                className="navbar__toggle"
                aria-expanded={open}
                aria-controls="site-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((value) => !value)}
              >
                <span className="navbar__bar-line navbar__bar-line--top" />
                <span className="navbar__bar-line navbar__bar-line--mid" />
                <span className="navbar__bar-line navbar__bar-line--bot" />
              </button>
            </div>
          </div>

          <div id="site-menu" className="navbar__panel">
            <ul className="navbar__nav">
              {NAV_LINKS.map(({ label, href, center, size, scale }, index) => {
                const active = isLinkActive(pathname, href);
                return (
                  <li
                    key={label}
                    style={
                      {
                        "--center": `${(center / 1308) * 100}%`,
                        "--label-size": size,
                        "--label-scale": scale,
                        "--i": index,
                      } as CSSProperties
                    }
                  >
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span>{label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>
    </>
  );
}

export default Navbar;

