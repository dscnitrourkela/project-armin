"use client";

import { useEffect, useRef } from "react";
import { pressure, step, toTransform, type SwayState, type WindBody } from "./wind";

const STEP = 1 / 120;
/** Longest gap simulated in one frame, so that returning to the tab never jolts. */
const MAX_FRAME = 0.05;
/** Seconds for the wind to pick up once the load sequence is over. */
const RAMP = 2.5;
const IN_USE = ":hover, :has(:focus-visible), [data-open=true]";

type Blown = {
  element: HTMLElement;
  body: WindBody;
  state: SwayState;
  /** Where the element sits across the section, 0 to 1. */
  across: number;
  seed: number;
  exposure: number;
};

/**
 * Blows on every [data-wind] element of the section it is placed in. It only
 * writes `transform`: mouse parallax and the load sequence own `translate`,
 * `rotate` and `scale`, and the browser combines them all.
 */
export function WindField({
  bodies,
  ignoreNavbar = false,
}: {
  bodies: Record<string, WindBody>;
  ignoreNavbar?: boolean;
}) {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = markerRef.current?.closest<HTMLElement>("section, footer, [data-wind-scope]");
    if (!section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const blown: Blown[] = [];
    section.querySelectorAll<HTMLElement>("[data-wind]").forEach((element, index) => {
      const body = bodies[element.dataset.wind ?? ""];
      if (!body) return;
      blown.push({ element, body, state: { angle: 0, velocity: 0 }, across: 0.5, seed: index + 1, exposure: 1 });
    });

    let frame = 0;
    let last = 0;
    let time = 0;
    let owed = 0;
    let onScreen = true;

    const measure = () => {
      const box = section.getBoundingClientRect();
      for (const item of blown) {
        const own = item.element.getBoundingClientRect();
        const across = (own.left + own.width / 2 - box.left) / (box.width || 1);
        item.across = Math.min(Math.max(across, 0), 1);
      }
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      owed += Math.min(Math.max((now - last) / 1000, 0), MAX_FRAME);
      last = now;
      const steps = Math.floor(owed / STEP);
      if (!steps) return;
      owed -= steps * STEP;

      for (const item of blown) {
        const { element, body, state, across, seed } = item;
        const sheltered = body.calmInUse && element.matches(IN_USE);
        for (let i = 1; i <= steps; i++) {
          const at = time + i * STEP;
          item.exposure += ((sheltered ? 0 : 1) - item.exposure) * STEP * 4;
          const strength = Math.min(at / RAMP, 1) * item.exposure;
          step(body, state, pressure(at, across, body.flutter, seed) * strength, STEP);
        }
        element.style.transform = toTransform(body, state);
      }
      time += steps * STEP;
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    /** Runs only when it can be seen, is wanted, (optionally) the navbar is hidden, and any intro sequence is over. */
    const update = () => {
      const navbarVisible =
        !ignoreNavbar && document.documentElement.dataset.navbarVisible === "true";
      const introReady = !section.dataset.intro || section.dataset.intro === "done";
      const run = onScreen && !reduced.matches && !navbarVisible && introReady;
      if (run && !frame) {
        measure();
        last = performance.now();
        for (const { element } of blown) element.style.willChange = "transform";
        frame = requestAnimationFrame(tick);
      } else if (!run && frame) {
        stop();
        for (const { element } of blown) element.style.willChange = "";
      }
      if (reduced.matches) {
        time = 0;
        for (const { element, state } of blown) {
          Object.assign(state, { angle: 0, velocity: 0 });
          element.style.transform = "";
        }
      }
    };

    // Inset by a pixel: merely touching the edge of the screen is not visible.
    const visibility = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry?.isIntersecting ?? true;
        update();
      },
      { rootMargin: "-1px" },
    );
    const intro = new MutationObserver(update);
    const navObserver = new MutationObserver(update);
    visibility.observe(section);
    intro.observe(section, { attributeFilter: ["data-intro"] });
    navObserver.observe(document.documentElement, { attributeFilter: ["data-navbar-visible"] });
    reduced.addEventListener("change", update);
    window.addEventListener("resize", measure);
    update();

    return () => {
      stop();
      visibility.disconnect();
      intro.disconnect();
      navObserver.disconnect();
      reduced.removeEventListener("change", update);
      window.removeEventListener("resize", measure);
      for (const { element } of blown) {
        element.style.transform = "";
        element.style.willChange = "";
      }
    };
  }, [bodies, ignoreNavbar]);

  return <span ref={markerRef} hidden />;
}
