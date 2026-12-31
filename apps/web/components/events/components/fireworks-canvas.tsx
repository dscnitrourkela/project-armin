"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  trail: { x: number; y: number }[];
};

const PALETTE = [
  "#F5D374", // antique gold
  "#FF9933", // saffron marigold
  "#FFE7A3", // champagne spark
  "#E8B23A", // royal gold
  "#FF5C8D", // lotus pink
  "#3FB5A8", // peacock teal
  "#D92B3A", // festive crimson
];

/**
 * Celebratory festive fireworks canvas rendered above the backdrop while
 * an event detail dialog is open. Respects prefers-reduced-motion.
 */
export function FireworksCanvas({ active, seed }: { active: boolean; seed: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: Particle[] = [];

    const spawnBurst = (cx: number, cy: number, count = 44) => {
      const primary = PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? "#F5D374";
      const secondary = PALETTE[Math.floor(Math.random() * PALETTE.length)] ?? "#FF9933";

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = 1.6 + Math.random() * 4.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          life: 0,
          maxLife: 48 + Math.random() * 34,
          size: 1.8 + Math.random() * 2.2,
          color: i % 3 === 0 ? secondary : primary,
          trail: [],
        });
      }

      // Inner shimmer ring
      for (let i = 0; i < 16; i += 1) {
        const angle = (Math.PI * 2 * i) / 16;
        const speed = 0.8 + Math.random() * 1.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 32 + Math.random() * 16,
          size: 1.4,
          color: "#FFF5E0",
          trail: [],
        });
      }
    };

    // Immediate celebratory opening volley around the dialog edges
    spawnBurst(width * 0.2, height * 0.26, 48);
    spawnBurst(width * 0.8, height * 0.24, 48);
    const volley1 = window.setTimeout(() => spawnBurst(width * 0.5, height * 0.14, 52), 240);
    const volley2 = window.setTimeout(() => spawnBurst(width * 0.16, height * 0.58, 38), 520);
    const volley3 = window.setTimeout(() => spawnBurst(width * 0.84, height * 0.56, 38), 760);

    const interval = window.setInterval(() => {
      const side = Math.random() > 0.5 ? 0.12 + Math.random() * 0.22 : 0.66 + Math.random() * 0.22;
      const y = 0.12 + Math.random() * 0.52;
      spawnBurst(width * side, height * y, 36 + Math.floor(Math.random() * 18));
    }, 1150);

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i]!;
        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > 5) p.trail.shift();

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.968;
        p.vy = p.vy * 0.968 + 0.055; // gentle gravity
        p.life += 1;

        const progress = p.life / p.maxLife;
        const alpha = Math.max(0, 1 - progress * progress);

        if (alpha <= 0.02 || p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        // Trailing spark line
        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0]!.x, p.trail[0]!.y);
          for (let j = 1; j < p.trail.length; j += 1) {
            ctx.lineTo(p.trail[j]!.x, p.trail[j]!.y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = alpha * 0.45;
          ctx.lineWidth = p.size * 0.85;
          ctx.lineCap = "round";
          ctx.stroke();
        }

        // Glowing spark head
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - progress * 0.4), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(volley1);
      window.clearTimeout(volley2);
      window.clearTimeout(volley3);
      window.clearInterval(interval);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active, seed]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-1 h-full w-full"
    />
  );
}
