"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { LazyFooter } from "./footer/LazyFooter";

/**
 * Envelope scroll transition:
 * - While scrolling through the upper section ("paper"), it scrolls normally.
 * - Once its bottom reaches the viewport bottom, it sticks (`top: min(0, vh - height)`),
 *   so native scroll no longer pushes it past the footer.
 * - As the footer ("envelope") enters from the bottom at 1x scroll speed:
 *   - The upper section drifts up at 0.5x speed and STOPS at halfway (-50svh).
 *   - The footer therefore glides up over it at 2x the upper section's speed,
 *     like an envelope sliding over a sheet of paper.
 */
export function EnvelopeShell({ children }: { children: ReactNode }) {
  const paperRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const paper = paperRef.current;
    const cover = coverRef.current;
    if (!paper || !cover) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) {
      paper.style.top = "";
      paper.style.removeProperty("--paper-shift");
      return;
    }

    let rafId = 0;
    let lastTop = "";
    let lastShift = "";

    const update = () => {
      rafId = 0;
      if (reduced.matches) {
        if (lastTop !== "") {
          paper.style.top = "";
          lastTop = "";
        }
        if (lastShift !== "") {
          paper.style.removeProperty("--paper-shift");
          lastShift = "";
        }
        return;
      }

      const vh = window.innerHeight || 1;
      // Pin the bottom of the upper section to the bottom of the viewport so
      // it holds steady while the footer rises over it (works for short and tall pages).
      const paperHeight = paper.offsetHeight;
      const nextTop = `${Math.min(0, vh - paperHeight)}px`;
      if (nextTop !== lastTop) {
        paper.style.top = nextTop;
        lastTop = nextTop;
      }

      const rect = cover.getBoundingClientRect();
      // Pixels the footer envelope has entered from the bottom of the viewport (1x speed).
      const entered = Math.max(0, vh - rect.top);
      // Upper section moves up at 0.5x speed (half of footer speed) and stops at half (-50svh).
      const shift = Math.min(entered * 0.5, vh * 0.5);
      const nextShift = `${(-shift).toFixed(2)}px`;
      if (nextShift !== lastShift) {
        paper.style.setProperty("--paper-shift", nextShift);
        lastShift = nextShift;
      }
    };

    const schedule = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    const resizeObserver = new ResizeObserver(schedule);
    resizeObserver.observe(paper);
    resizeObserver.observe(cover);

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduced.addEventListener("change", update);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", update);
      paper.style.top = "";
      paper.style.removeProperty("--paper-shift");
    };
  }, []);

  return (
    <div className="relative flex min-h-svh flex-col overflow-x-clip bg-[#F5E6C4]">
      <div
        ref={paperRef}
        className="sticky top-0 z-10 flex flex-1 flex-col will-change-transform [transform:translate3d(0,var(--paper-shift,0px),0)] motion-reduce:static! motion-reduce:transform-none!"
      >
        {children}
      </div>

      <div ref={coverRef} className="relative z-40 w-full">
        <LazyFooter />
      </div>
    </div>
  );
}
