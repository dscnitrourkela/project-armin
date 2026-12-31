"use client";

import type { RefObject } from "react";
import { useEffect, useRef } from "react";
import Image from "next/image";
import mandala from "../../public/assets/footer/mandala-watermark.png";
import arch from "../../public/assets/footer/maroon-arch.png";
import collage from "../../public/assets/footer/bottom-collage.png";
import cornerFloral from "../../public/assets/footer/corner-left.png";
import cornerTeal from "../../public/assets/footer/corner-right.png";
import hand from "../../public/assets/footer/mehndi-hand.png";
import lotusDivider from "../../public/assets/footer/lotus-divider.png";
import logoGold from "../../public/assets/footer/nu-branding-v2.svg";
import { materials, type WindBody } from "../wind";
import { WindField } from "../wind-field";
import "./Footer.css";

const footerWindBodies: Record<string, WindBody> = {
  "footer-corner-left": { ...materials.card, sway: 1.7, period: 3.1, pivot: [6, 6], billow: 3 },
  "footer-corner-right": { ...materials.card, sway: 1.7, period: 3.3, pivot: [94, 6], billow: 3 },
  "footer-tagline": { ...materials.sign, sway: 0.65, period: 3.8, pivot: [50, 50], calmInUse: true },
};

// Built from the 2027 footer artwork at true intrinsic aspect ratios (never stretched).
// Every layer scales proportionally via container units (cqw) and responds gently to scroll and pointer.

const LINKS = {
  instagram: "https://www.instagram.com/nitrutsav_nitr",
  whatsapp: "https://www.whatsapp.com/channel/0029Vb7VdBI4Crfn867OO73q",
  dsc: "https://gdsc-nitr.netlify.app/",
  legal: [
    { label: "Terms & Conditions", href: "#terms" },
    { label: "Privacy Policy", href: "#privacy" },
    { label: "Refund Policy", href: "#refund" },
  ],
  team: "#contact",
} as const;

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M20 11.8a8 8 0 0 1-11.9 7L4 20l1.2-4A8 8 0 1 1 20 11.8Z" strokeLinejoin="round" />
      <path
        d="M9.6 8.9c.2-.3.5-.3.8-.3h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c.4.8 1.2 1.6 2 2l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.4c0 .3 0 .6-.3.8-.5.5-1.4.7-2.2.4-2.1-.7-4.5-3.1-5.2-5.2-.3-.8-.1-1.7.7-1.9Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SOCIALS = [
  { label: "Instagram", href: LINKS.instagram, Icon: InstagramIcon },
  { label: "WhatsApp", href: LINKS.whatsapp, Icon: WhatsAppIcon },
];

const BOTTOM_LINKS = [
  ...LINKS.legal,
  { label: "Contact", href: LINKS.team },
];

// Sets --mx/--my (-1 → 1) from the pointer for gentle interactive depth in Footer.css.
function usePointerDrift(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (document.documentElement.dataset.navbarVisible === "true") return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty(
        "--mx",
        (((e.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3)
      );
      el.style.setProperty(
        "--my",
        (((e.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3)
      );
    };
    const onLeave = () => {
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };

    el.addEventListener("pointermove", onPointer);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onPointer);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [ref]);
}

// Tracks scroll progress (0..1) into --footer-progress so the hands slide in from the edges.
function useFooterProgress(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--footer-progress", "1");
      return;
    }

    let rafId = 0;
    let lastProgress = "";

    const updateProgress = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const travel = Math.min(rect.height * 0.95, vh * 0.95) || 1;
      const progress = Math.max(0, Math.min(1, (vh - rect.top) / travel));
      const next = progress.toFixed(4);
      if (next !== lastProgress) {
        el.style.setProperty("--footer-progress", next);
        lastProgress = next;
      }
    };

    const scheduleUpdate = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [ref]);
}

function SocialLinks({ className }: { className: string }) {
  return (
    <ul className={className} aria-label="Social media">
      {SOCIALS.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} {...ext}>
            <Icon />
            <span>{label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function BottomBar({ className }: { className: string }) {
  return (
    <div className={className}>
      <nav className="footer__legal" aria-label="Footer">
        {BOTTOM_LINKS.map(({ label, href }) => (
          <a key={label} href={href} {...(href.startsWith("#") ? {} : ext)}>
            {label}
          </a>
        ))}
      </nav>
      <p className="footer__credit">
        Crafted with <span aria-label="love">💗</span> by{" "}
        <a href={LINKS.dsc} {...ext}>
          DSC NIT Rourkela
        </a>
      </p>
    </div>
  );
}

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  usePointerDrift(ref);
  useFooterProgress(ref);

  return (
    <footer id="contact" className="footer" ref={ref}>
      <div className="footer__stage">
        <Image className="footer__layer footer__mandala" src={mandala} alt="" sizes="80vw" />
        <Image
          className="footer__layer footer__corner footer__corner--floral"
          src={cornerFloral}
          alt=""
          sizes="32vw"
          data-wind="footer-corner-left"
        />
        <Image
          className="footer__layer footer__corner footer__corner--teal"
          src={cornerTeal}
          alt=""
          sizes="26vw"
          data-wind="footer-corner-right"
        />
        <Image
          className="footer__layer footer__hand footer__hand--left"
          src={hand}
          alt=""
          sizes="34vw"
        />
        <Image
          className="footer__layer footer__hand footer__hand--right"
          src={hand}
          alt=""
          sizes="34vw"
        />
        <Image
          className="footer__layer footer__logo"
          src={logoGold}
          alt="Nitrutsav 2027 — NIT Rourkela"
          sizes="40vw"
        />

        <div className="footer__arch-fill" aria-hidden="true" />
        <Image
          className="footer__layer footer__arch"
          src={arch}
          alt=""
          sizes="100vw"
        />

        <div className="footer__arch-content">
          <p className="footer__tagline" data-wind="footer-tagline">
            A celebration of culture, creativity and campus spirit.
          </p>
          <SocialLinks className="footer__socials-bar" />
          <BottomBar className="footer__bottom" />
          <Image
            className="footer__layer footer__lotus"
            src={lotusDivider}
            alt=""
            sizes="42vw"
          />
        </div>

        <Image
          className="footer__layer footer__collage"
          src={collage}
          alt=""
          sizes="100vw"
        />
      </div>

      <WindField bodies={footerWindBodies} />
    </footer>
  );
}

export default Footer;
