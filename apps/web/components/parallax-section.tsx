"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

/** Only real mice and trackpads, and never for people who asked for less motion. */
const ENABLED_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
/** Time constant of the easing: higher feels heavier. */
const EASING_MS = 140;

/**
 * A section that publishes the eased pointer position as --px and --py (-1 to 1).
 * Layers inside decide in CSS how far they travel. Values are written straight
 * to the DOM, so moving the mouse never re-renders React.
 */
export function ParallaxSection({
  ignoreNavbar = false,
  ...props
}: ComponentPropsWithoutRef<"section"> & { ignoreNavbar?: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    const enabled = window.matchMedia(ENABLED_QUERY);
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;
    let last = 0;

    const write = () => {
      section.style.setProperty("--px", current.x.toFixed(4));
      section.style.setProperty("--py", current.y.toFixed(4));
    };

    const tick = (now: number) => {
      // Frame-rate independent, so 60Hz and 144Hz screens feel the same.
      const ease = 1 - Math.exp(-Math.max(now - last, 0) / EASING_MS);
      last = now;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      const moving = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.001;
      if (!moving) Object.assign(current, target);
      write();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };

    const moveTo = (x: number, y: number) => {
      target.x = x;
      target.y = y;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (!enabled.matches || event.pointerType === "touch") return;
      if (!ignoreNavbar && document.documentElement.dataset.navbarVisible === "true") return;
      // The load sequence owns the layers until it has finished.
      if (section.dataset.intro && section.dataset.intro !== "done") return;
      const box = section.getBoundingClientRect();
      moveTo(
        ((event.clientX - box.left) / box.width) * 2 - 1,
        ((event.clientY - box.top) / box.height) * 2 - 1,
      );
    };
    const onLeave = () => {
      if (!ignoreNavbar && document.documentElement.dataset.navbarVisible === "true") return;
      moveTo(0, 0);
    };
    const onPreferenceChange = () => {
      if (enabled.matches) return;
      cancelAnimationFrame(frame);
      frame = 0;
      Object.assign(target, { x: 0, y: 0 });
      Object.assign(current, target);
      write();
    };

    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    enabled.addEventListener("change", onPreferenceChange);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      enabled.removeEventListener("change", onPreferenceChange);
    };
  }, [ignoreNavbar]);

  return <section ref={ref} {...props} />;
}
