import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { dwell, framePose, posterPose, wrap } from "./stage-motion";
import type { Pose, StageLook } from "./stage-motion";

/** How quickly the posters catch up with the scroll position, in ms. */
const SMOOTHING = 90;
/** Idle speed of the marquee, in posters per second. */
const DRIFT = 0.22;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyPose(element: HTMLElement, pose: Pose) {
  const { style } = element;
  const opacity = String(pose.opacity);
  // Nothing to update while a poster stays invisible.
  if (opacity === "0" && style.opacity === "0") return;
  style.transform = pose.transform;
  if (style.opacity !== opacity) {
    style.opacity = opacity;
    style.pointerEvents = pose.opacity < 0.4 ? "none" : "";
  }
  const zIndex = String(pose.zIndex);
  if (style.zIndex !== zIndex) style.zIndex = zIndex;
}

/**
 * Drives the featured stage from the scroll position. Each frame writes
 * transforms straight to the elements marked with data-slot, data-frame and
 * data-row; React only renders when a different poster takes the stage.
 */
export function useStageMotion({
  look,
  count,
  slotCount,
  paused,
}: {
  look: StageLook;
  count: number;
  slotCount: number;
  paused: boolean;
}) {
  const regionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const pendingRef = useRef<number | null>(null);
  const heldRef = useRef({ hover: false, paused: false, focus: null as number | null });
  const wakeRef = useRef<() => void>(() => {});
  const [activeIndex, setActiveIndex] = useState(0);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    heldRef.current.paused = paused;
    wakeRef.current();
  }, [paused]);

  useLayoutEffect(() => {
    const region = regionRef.current;
    const stage = stageRef.current;
    const gallery = stage?.querySelector<HTMLElement>("[data-gallery]");
    if (!region || !stage || !gallery) return;

    const slots = [...stage.querySelectorAll<HTMLElement>("[data-slot]")];
    const frames = [...stage.querySelectorAll<HTMLElement>("[data-frame]")];
    const rows = [...stage.querySelectorAll<HTMLElement>("[data-row]")];
    const held = heldRef.current;
    held.hover = false;
    held.focus = null;

    let top = 0;
    let distance = 1;
    let isCompact = false;
    let position = 0;
    let drift = 0;
    let request = 0;
    let previous = 0;

    const measure = () => {
      top = region.getBoundingClientRect().top + window.scrollY;
      distance = Math.max(1, region.offsetHeight - stage.offsetHeight);
      // Matches the container query in featured-stage.module.css.
      isCompact = gallery.clientWidth < gallery.clientHeight * 1.15;
      setCompact(isCompact);
    };
    const target = () => {
      const progress = Math.max(0, Math.min(1, (window.scrollY - top) / distance));
      return progress * (count - 1);
    };
    const render = () => {
      const index = dwell(position);
      slots.forEach((element, slot) => {
        const offset = wrap(slot - index + slotCount / 2, slotCount) - slotCount / 2;
        applyPose(element, posterPose(look, offset, slot, isCompact));
      });
      frames.forEach((element, frame) => applyPose(element, framePose(frame, index)));
      rows.forEach((element, row) => {
        const travelled = wrap(position + drift + (row === 1 ? count / 2 : 0), count) / count;
        const share = row === 1 ? 1 - travelled : travelled;
        const copies = Number(element.dataset.copies);
        element.style.transform = `translate3d(${(-share * 100) / copies}%, 0, 0)`;
      });
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${(position + 1) / count})`;
      }
      setActiveIndex(Math.round(position));
    };
    const tick = (now: number) => {
      const elapsed = previous ? Math.min(50, now - previous) : 16;
      previous = now;
      const goal = target();
      const reduced = prefersReducedMotion();
      const catchUp = 1 - Math.exp(-elapsed / SMOOTHING);

      if (reduced) position = Math.round(goal);
      else position += (goal - position) * catchUp;
      let moving = !reduced && Math.abs(goal - position) > 0.0005;
      if (!moving && !reduced) position = goal;

      if (rows.length > 0) {
        if (held.focus !== null) {
          // Bring the poster that has keyboard focus into view.
          const gap = held.focus - 0.5 - position - drift;
          drift += reduced ? gap : gap * catchUp;
          moving ||= !reduced && Math.abs(gap) > 0.001;
        } else if (!reduced && !held.hover && !held.paused && window.scrollY < top + region.offsetHeight) {
          drift += (DRIFT * elapsed) / 1000;
          moving = true;
        }
      }

      render();
      if (moving) {
        request = requestAnimationFrame(tick);
      } else {
        request = 0;
        previous = 0;
      }
    };
    const wake = () => {
      if (!request) request = requestAnimationFrame(tick);
    };
    const resize = () => {
      measure();
      wake();
      // The layout may have flipped even if the scroll position did not.
      render();
    };

    wakeRef.current = wake;
    measure();
    position = prefersReducedMotion() ? Math.round(target()) : target();
    render();
    wake();

    const observer = new ResizeObserver(resize);
    observer.observe(gallery);
    observer.observe(region);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(request);
      wakeRef.current = () => {};
    };
  }, [look, count, slotCount]);

  useEffect(() => {
    const clear = () => {
      pendingRef.current = null;
    };
    const events = ["scrollend", "wheel", "touchstart", "keydown"] as const;
    events.forEach((name) => window.addEventListener(name, clear, { passive: true }));
    return () => events.forEach((name) => window.removeEventListener(name, clear));
  }, []);

  const scrollToIndex = useCallback(
    (next: number, instant = false) => {
      const region = regionRef.current;
      const stage = stageRef.current;
      if (!region || !stage) return;
      const bounded = Math.max(0, Math.min(count - 1, next));
      const distance = region.offsetHeight - stage.offsetHeight;
      const top = window.scrollY + region.getBoundingClientRect().top + (distance * bounded) / (count - 1);
      pendingRef.current = instant ? null : bounded;
      window.scrollTo({ top, behavior: instant || prefersReducedMotion() ? "instant" : "smooth" });
    },
    [count],
  );

  /** Quick repeated presses count from where the last press was heading. */
  const step = useCallback(
    (delta: number) => scrollToIndex((pendingRef.current ?? activeIndex) + delta),
    [activeIndex, scrollToIndex],
  );

  const holdMarquee = useCallback((change: { hover?: boolean; focus?: number | null }) => {
    Object.assign(heldRef.current, change);
    wakeRef.current();
  }, []);

  return { regionRef, stageRef, progressRef, activeIndex, compact, scrollToIndex, step, holdMarquee };
}
