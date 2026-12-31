/**
 * The wind model behind the hero. One gusting breeze crosses the section from
 * left to right, and every element is a damped spring that answers it in its own
 * time. Nothing here touches the DOM; see wind-field.tsx for that.
 */

export type WindBody = {
  /** The point that stays put, in percent of the element's own box. */
  pivot: [x: number, y: number];
  /**
   * swing: turns about the pivot, like something hung or held.
   * lean: shears above the pivot, so a planted base never slides.
   * spin: turns freely like a pinwheel, coasting between gusts.
   */
  motion: "swing" | "lean" | "spin";
  /** Degrees of travel in a full gust. For spin, degrees per second. */
  sway: number;
  /** Seconds for one natural swing. For spin, seconds to get up to speed. */
  period: number;
  /** 0 rings forever, 1 returns without overshoot. */
  damping: number;
  /** How much small-scale turbulence shows: high for light things. */
  flutter: number;
  /** Degrees that thin material turns out of the page as it moves. */
  billow?: number;
  /** Settles while in use, so that it stays easy to read and click. */
  calmInUse?: boolean;
};

type Response = Omit<WindBody, "pivot">;

/* What things are made of. Light things are quick and loose; heavy ones slow and stiff. */
const card: Response = { motion: "swing", sway: 3.2, period: 1.9, damping: 0.16, flutter: 0.8, billow: 9 };
const sign: Response = { motion: "swing", sway: 1.7, period: 2.4, damping: 0.18, flutter: 0.5, billow: 4 };
const figure: Response = { motion: "lean", sway: 1.5, period: 4.2, damping: 0.3, flutter: 0.3 };
const arm: Response = { motion: "swing", sway: 1.8, period: 2.8, damping: 0.28, flutter: 0.4 };
const vehicle: Response = { motion: "lean", sway: 1.1, period: 1.5, damping: 0.14, flutter: 0.5 };
const heavy: Response = { motion: "lean", sway: 0.9, period: 2.2, damping: 0.25, flutter: 0.3 };
const bell: Response = { motion: "swing", sway: 10, period: 1.5, damping: 0.09, flutter: 0.5 };

export const materials = { card, sign, figure, arm, vehicle, heavy, bell };

/** Seconds a gust takes to cross the hero from left to right. */
const CROSSING = 1.4;
/** Average of pressure(), removed so that elements sway around their designed pose. */
const MEAN_PRESSURE = 0.41;
/** Seconds from one gust to the next, on average. */
const GUST_EVERY = 7;

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
};

/** Smooth, never repeating noise between -1 and 1. */
const noise = (t: number) => {
  const cell = Math.floor(t);
  const f = t - cell;
  const from = hash(cell);
  return from + (hash(cell + 1) - from) * f * f * (3 - 2 * f);
};

const smoothstep = (from: number, to: number, value: number) => {
  const t = Math.min(Math.max((value - from) / (to - from), 0), 1);
  return t * t * (3 - 2 * t);
};

/** One gust per window, at an uneven moment and strength: it hits fast and dies away slowly. */
const gustAt = (t: number) => {
  let total = 0;
  const current = Math.floor(t / GUST_EVERY);
  // The previous window's gust may still be fading.
  for (const index of [current - 1, current]) {
    if (index < 0) continue;
    const start = (index + 0.25 + 0.2 * hash(index + 60)) * GUST_EVERY;
    const strength = 0.8 + 0.2 * hash(index + 90);
    const age = t - start;
    total += strength * smoothstep(0, 1.1, age) * (1 - smoothstep(1.4, 5, age));
  }
  return total;
};

/** Wind speed at a moment: a wandering breeze with gusts on top. */
const speedAt = (t: number) => 0.4 + 0.15 * noise(t * 0.45) + 0.65 * gustAt(t);

/** The push on a body: drag grows with the square of the wind speed. */
export function pressure(time: number, across: number, flutter: number, seed: number) {
  const speed = speedAt(time - across * CROSSING);
  const turbulence = 0.9 * flutter * speed * noise(time * 1.7 + seed * 31.7);
  return speed * speed + turbulence - MEAN_PRESSURE;
}

export type SwayState = { angle: number; velocity: number };

/** Advances one body by a small step (semi-implicit Euler, stable at 120Hz). */
export function step(body: WindBody, state: SwayState, push: number, dt: number) {
  if (body.motion === "spin") {
    const speed = body.sway * (push + MEAN_PRESSURE);
    state.velocity += ((speed - state.velocity) / body.period) * dt;
    state.angle = (state.angle + state.velocity * dt) % 360;
    return;
  }
  const omega = (2 * Math.PI) / body.period;
  const pull = omega * omega * (body.sway * push - state.angle);
  state.velocity += (pull - 2 * body.damping * omega * state.velocity) * dt;
  state.angle += state.velocity * dt;
}

/**
 * The CSS transform for a body. The pivot is folded into the transform rather
 * than set as transform-origin, which would also move the static tilt.
 */
export function toTransform(body: WindBody, { angle, velocity }: SwayState) {
  // Transforms already work from the element's centre, so measure the pivot from there.
  const x = body.pivot[0] - 50;
  const y = body.pivot[1] - 50;
  // Blown to the right: a planted thing tips its top over, a hung one its foot.
  const lean = body.motion === "spin" || y > 0 ? angle : -angle;
  const turn = body.motion === "lean" ? `skewX(${(-lean).toFixed(3)}deg)` : `rotate(${lean.toFixed(3)}deg)`;
  let bend = "";
  if (body.billow) {
    const swing = (velocity * body.period) / (2 * Math.PI * body.sway);
    const out = body.billow * Math.max(-1.5, Math.min(1.5, swing));
    bend = `perspective(calc(var(--u, var(--center-u, 1px)) * 700)) rotateY(${out.toFixed(3)}deg) `;
  }
  return `translate(${x}%, ${y}%) ${bend}${turn} translate(${-x}%, ${-y}%)`;
}
