import type { FestivalDay } from "../events-data";

export type StageLook = FestivalDay["look"];
export type Pose = { transform: string; opacity: number; zIndex: number };

/**
 * The geometry of each stage. Everything here is a pure function of a poster's
 * offset from centre stage (0 = on stage, 1 = next up, -1 = just played), so
 * the server, the first paint and every animation frame agree.
 *
 * Distances are percentages of the poster, or container units of the gallery,
 * so nothing has to be measured while scrolling.
 */

const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const smoothstep = (value: number) => {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
};
const round = (value: number) => Math.round(value * 1000) / 1000;

export const wrap = (value: number, size: number) => ((value % size) + size) % size;

/** Lets each poster rest on stage for a moment before the next one moves in. */
export function dwell(position: number) {
  const base = Math.floor(position);
  return base + smoothstep((position - base - 0.1) / 0.8);
}

/** Fades posters out beyond `range`, always before they wrap round the loop. */
const fade = (distance: number, range: number) => clamp((range + 0.6 - distance) / 0.5);

/** Posters march past in a row, stepping up and down as they go. */
function parade(t: number): Pose {
  const distance = Math.abs(t);
  const x = t * 96 + Math.tanh(t * 2) * 10;
  const y = 2.5 - 2.5 * Math.cos(Math.PI * t);
  const tilt = 1.6 * t + 2.5 * Math.sin(Math.PI * t);
  const scale = 0.87 + 0.13 * Math.exp(-2.4 * t * t);
  return {
    transform: `translate3d(${round(x - 50)}%, ${round(y - 50)}%, 0) rotate(${round(tilt)}deg) scale(${round(scale)})`,
    opacity: fade(distance, 4),
    zIndex: 100 - Math.round(distance * 10),
  };
}

/**
 * A fanned deck. The top card slides clear of the deck before it is tucked
 * away, so cards never pass through each other when their order changes.
 */
function stack(t: number): Pose {
  const distance = Math.abs(t);
  const clear = distance < 1 ? Math.sign(t) * Math.sin(Math.PI * distance) ** 2 : 0;
  const x = t * 32 + clear * 42;
  const y = 2.2 * t * t - Math.abs(clear) * 4;
  const scale = 1 - 0.07 * distance;
  return {
    transform: `translate3d(${round(x - 50)}%, ${round(y - 50)}%, 0) rotate(${round(t * 6 + clear * 4)}deg) scale(${round(scale)})`,
    opacity: fade(distance, 2),
    zIndex: 100 - Math.round(distance * 10),
  };
}

/**
 * A two-armed spiral through centre stage: posters wind in along one arm and
 * out along the other, a quarter turn at a time. `compact` is the version for
 * galleries that are taller than they are wide.
 */
function spiralPoint(t: number, compact: boolean, turn = 0) {
  const power = compact ? 0.25 : 0.5;
  const reach = compact ? 33 : 24;
  // Turned so the two posters trading places pass clear of each other.
  const start = compact ? -165 : -55;
  const radius = reach * t * (t * t + 0.25) ** ((power - 1) / 2);
  const angle = ((start + turn + 90 * Math.abs(t)) * Math.PI) / 180;
  // Wide stages have little height to spare, so flatten the spiral there.
  return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) * (compact ? 1 : 0.86) };
}

function spiral(t: number, compact: boolean): Pose {
  const distance = Math.abs(t);
  const { x, y } = spiralPoint(t, compact);
  const eased = Math.sqrt(t * t + 0.04) - 0.2;
  const scale = 0.3 + 0.7 / (1 + 1.2 * eased);
  const tilt = (12 * t) / (1 + 0.25 * distance);
  return {
    transform: `translate3d(calc(-50% + ${round(x)}cqw), calc(-50% + ${round(y)}cqh), 0) rotate(${round(tilt)}deg) scale(${round(scale)})`,
    opacity: fade(distance, compact ? 2 : 3),
    zIndex: 100 - Math.round(distance * 10),
  };
}

/** The line the posters travel along, for a -50..50 square view box. */
export function spiralPath(compact: boolean, turn = 0) {
  const points: string[] = [];
  for (let step = -92; step <= 92; step += 1) {
    const { x, y } = spiralPoint(step / 20, compact, turn);
    points.push(`${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return `M${points.join("L")}`;
}

/** Shrink with distance down the tunnel, as a camera would see it. */
const perspective = (depth: number) => 1 / (1 + 0.667 * depth);

/**
 * Posters hang on alternate walls (floor and ceiling when compact), swing to
 * the middle as they arrive, then sweep past the viewer.
 */
function tunnel(t: number, slot: number, compact: boolean): Pose {
  const depth = Math.max(t, -0.9);
  const side = slot % 2 === 0 ? -1 : 1;
  const wall = smoothstep(Math.abs(t));
  const scale = perspective(depth);
  // Posters on their way out stay near the middle, clear of the heading.
  const reach = t < 0 ? 18 : compact ? 56 : 50;
  const shift = round(side * wall * scale * reach);
  const turn = round(side * wall * (compact ? 26 : -34));
  const x = compact ? "-50%" : `calc(-50% + ${shift}cqw)`;
  const y = compact ? `calc(-50% + ${shift}cqh)` : "-50%";
  return {
    transform: `translate3d(${x}, ${y}, 0) perspective(900px) rotate${compact ? "X" : "Y"}(${turn}deg) scale(${round(scale)})`,
    opacity: t < 0 ? clamp(1 + t / 0.5) : fade(t, 3),
    zIndex: 100 - Math.round(t * 10),
  };
}

export function posterPose(look: StageLook, t: number, slot: number, compact: boolean): Pose {
  void slot;
  switch (look) {
    case "spiral":
      return spiral(t, compact);
    default:
      return parade(t);
  }
}

export const frameCount = 9;
const frameGap = 0.55;

/** The tunnel's frames share the posters' depth, so both move as one space. */
export function framePose(frame: number, position: number): Pose {
  const length = frameCount * frameGap;
  const depth = wrap(frame * frameGap - position, length);
  return {
    transform: `rotate(${round(depth * 4)}deg) scale(${round(perspective(depth))})`,
    opacity: round(clamp(depth / 0.3) * clamp((length - depth) / 0.8)),
    zIndex: 50 - Math.round(depth * 10),
  };
}
