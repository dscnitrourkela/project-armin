"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { apiClient } from "../../lib/api";
import { FolkLotusMotif, LotusCardBack } from "./card-artwork";
import { materials, type WindBody } from "../wind";
import { WindField } from "../wind-field";
import { SPONSOR_TIERS, type SponsorItem, type SponsorTier } from "./sponsors-data";
import styles from "./sponsors.module.css";

const sponsorsWindBodies: Record<string, WindBody> = {
  toran: { ...materials.sign, sway: 1.5, period: 3.2, pivot: [50, 4], flutter: 0.45, billow: 2.5 },
  "tier-header": { ...materials.sign, sway: 0.75, period: 3.8, pivot: [50, 0], calmInUse: true },
  "sponsor-card": { ...materials.sign, sway: 1.1, period: 3.4, pivot: [50, 0], calmInUse: true },
};

interface ServerSponsorRecord {
  id: string;
  name: string;
  subtitle: string | null;
  role: string | null;
  tier: "PLATINUM" | "GOLD" | "PARTNER";
  size: "lg" | "md" | "sm";
  priority: number;
}

function buildTiersFromServer(records: ServerSponsorRecord[]): SponsorTier[] {
  const toItem = (r: ServerSponsorRecord): SponsorItem => ({
    name: r.name,
    subtitle: r.subtitle ?? undefined,
    role: r.role ?? undefined,
    size: r.size ?? "md",
  });

  const platinum = records.filter((r) => r.tier === "PLATINUM").map(toItem);
  const gold = records.filter((r) => r.tier === "GOLD").map(toItem);
  const partners = records.filter((r) => r.tier === "PARTNER").map(toItem);

  const tiers: SponsorTier[] = [];
  if (platinum.length > 0) {
    tiers.push({ id: "platinum", title: "Platinum Sponsor", columns: 1, scrollVh: 165, items: platinum });
  }
  if (gold.length > 0) {
    tiers.push({ id: "gold", title: "Gold Sponsors", columns: 4, scrollVh: 210, items: gold });
  }
  if (partners.length > 0) {
    tiers.push({ id: "partners", title: "Our Partners", columns: 5, scrollVh: 230, items: partners });
  }
  return tiers.length > 0 ? tiers : SPONSOR_TIERS;
}

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

const smoothstep = (t: number) => t * t * (3 - 2 * t);

function SponsorCard({
  item,
  tierId,
  index,
  priority,
  registerRef,
}: {
  item: SponsorItem;
  tierId: string;
  index: number;
  priority: boolean;
  registerRef: (el: HTMLDivElement | null) => void;
}) {
  const sizeClass =
    item.size === "lg"
      ? styles.sizeLg
      : item.size === "md"
        ? styles.sizeMd
        : styles.sizeSm;

  return (
    <div
      ref={registerRef}
      data-tier={tierId}
      data-card-index={index}
      data-wind="sponsor-card"
      className={styles.cardSlot}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        if (document.documentElement.dataset.navbarVisible === "true") return;
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        event.currentTarget.style.setProperty("--tilt-x", `${(-py * 8).toFixed(2)}deg`);
        event.currentTarget.style.setProperty("--tilt-y", `${(px * 8).toFixed(2)}deg`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.setProperty("--tilt-x", "0deg");
        event.currentTarget.style.setProperty("--tilt-y", "0deg");
      }}
    >
      <div className={styles.cardInner}>
        <div className={`${styles.cardFace} ${styles.cardBack}`}>
          <LotusCardBack priority={priority} />
        </div>

        <div className={`${styles.cardFace} ${styles.cardFront}`}>
          <div className={styles.cardInnerBorder} aria-hidden="true" />
          <span className={`${styles.diamond} ${styles.diamondTL}`} aria-hidden="true" />
          <span className={`${styles.diamond} ${styles.diamondTR}`} aria-hidden="true" />
          <span className={`${styles.diamond} ${styles.diamondBL}`} aria-hidden="true" />
          <span className={`${styles.diamond} ${styles.diamondBR}`} aria-hidden="true" />

          <FolkLotusMotif />

          <div className={styles.cardBody}>
            <h3 className={`${styles.sponsorName} ${sizeClass}`}>{item.name}</h3>
            {item.subtitle && <p className={styles.sponsorSubtitle}>{item.subtitle}</p>}
            {item.role && <p className={styles.sponsorRole}>{item.role}</p>}
          </div>

          <FolkLotusMotif flip />
        </div>
      </div>
    </div>
  );
}

function ArchedTitleSponsor() {
  return (
    <Image
      src="/assets/sponsors/title-sponsor.svg"
      alt=""
      width={951}
      height={166}
      priority
      draggable={false}
      sizes="(max-width: 768px) 82vw, 34rem"
      className={styles.archedTitleSvg}
    />
  );
}

function tierGridClass(columns: SponsorTier["columns"]) {
  if (columns === 1) return styles.cols1;
  if (columns === 4) return styles.cols4;
  return styles.cols5;
}

export function SponsorsExperience() {
  const [tiers, setTiers] = useState<SponsorTier[]>(SPONSOR_TIERS);
  const pageRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const runwayRefs = useRef<(HTMLElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[][]>(
    SPONSOR_TIERS.map(() => []),
  );
  const cueRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    let cancelled = false;
    apiClient
      .get<ServerSponsorRecord[]>("/sponsors", {
        params: { festID: "nitrutsav-2027" },
      })
      .then((res) => {
        if (cancelled) return;
        if (Array.isArray(res.data) && res.data.length > 0) {
          const next = buildTiersFromServer(res.data);
          cardRefs.current = next.map(() => []);
          setTiers(next);
        }
      })
      .catch(() => {
        // Fall back to static SPONSOR_TIERS when API is offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 639px)");

    const setAllRevealed = () => {
      cardRefs.current.forEach((cards) =>
        cards.forEach((card) => {
          if (!card) return;
          card.style.setProperty("--flip", "180deg");
          card.style.setProperty("--lift", "1");
        }),
      );
      page.style.setProperty("--sponsors-progress", "1");
      progressRef.current?.style.setProperty("--sponsors-progress", "1");
    };

    if (reduced.matches || mobile.matches) {
      setAllRevealed();
      return;
    }

    let rafId = 0;
    let lastOverall = "";
    let lastFooterFade = "";
    const lastFlips = tiers.map(() => [] as string[]);
    const lastLifts = tiers.map(() => [] as string[]);
    const lastCues = tiers.map(() => "");

    const update = () => {
      rafId = 0;
      if (reduced.matches || mobile.matches) {
        setAllRevealed();
        return;
      }

      const vh = window.innerHeight || 1;
      const pageRect = page.getBoundingClientRect();
      const totalScrollable = Math.max(pageRect.height - vh, 1);
      const overall = clamp(-pageRect.top / totalScrollable).toFixed(4);
      if (overall !== lastOverall) {
        lastOverall = overall;
        page.style.setProperty("--sponsors-progress", overall);
        progressRef.current?.style.setProperty("--sponsors-progress", overall);
      }

      // Hide progress bar once the envelope footer starts covering the page.
      if (progressRef.current) {
        const footerFade = clamp((pageRect.bottom - vh * 0.25) / (vh * 0.45)).toFixed(3);
        if (footerFade !== lastFooterFade) {
          lastFooterFade = footerFade;
          progressRef.current.style.opacity = footerFade;
        }
      }

      tiers.forEach((tier, tierIdx) => {
        const runway = runwayRefs.current[tierIdx];
        const cards = cardRefs.current[tierIdx] ?? [];
        const cue = cueRefs.current[tierIdx];
        if (!runway) return;

        const rect = runway.getBoundingClientRect();
        const scrollable = Math.max(rect.height - vh, 1);
        const progress = clamp(-rect.top / scrollable);

        const count = tier.items.length;
        // Cards stagger left-to-right across 0.08..0.82 of each tier's scroll runway.
        const startWindow = 0.08;
        const endWindow = 0.82;
        const flipSpan = count === 1 ? 0.48 : Math.max(0.24, 0.56 / count + 0.14);
        const step =
          count === 1 ? 0 : (endWindow - startWindow - flipSpan) / (count - 1);

        const flipCache = lastFlips[tierIdx] ?? [];
        const liftCache = lastLifts[tierIdx] ?? [];
        let allFlipped = true;
        cards.forEach((card, i) => {
          if (!card) return;
          const localStart = startWindow + i * step;
          const raw = clamp((progress - localStart) / flipSpan);
          const eased = smoothstep(raw);
          if (eased < 0.96) allFlipped = false;

          const angle = `${(eased * 180).toFixed(2)}deg`;
          // Subtle tactile lift peaking at 90deg mid-flip.
          const lift = (1 + Math.sin(eased * Math.PI) * 0.055).toFixed(4);
          if (flipCache[i] !== angle) {
            flipCache[i] = angle;
            card.style.setProperty("--flip", angle);
          }
          if (liftCache[i] !== lift) {
            liftCache[i] = lift;
            card.style.setProperty("--lift", lift);
          }
        });

        if (cue) {
          const nextCue =
            tierIdx === tiers.length - 1
              ? allFlipped
                ? "↑ Scroll Back"
                : "↓ Scroll To Reveal"
              : allFlipped
                ? "↓ Keep Scrolling"
                : "↓ Scroll To Reveal";
          if (lastCues[tierIdx] !== nextCue) {
            lastCues[tierIdx] = nextCue;
            cue.textContent = nextCue;
          }
        }
      });
    };

    const schedule = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    reduced.addEventListener("change", schedule);
    mobile.addEventListener("change", schedule);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      mobile.removeEventListener("change", schedule);
    };
  }, [tiers]);

  return (
    <main ref={pageRef} data-wind-scope="" className={styles.page} aria-label="Sponsors">
      {/* Official Figma crimson mandala + floral flank background behind all sticky stages */}
      <div className={styles.ambientDecor} aria-hidden="true">
        <Image
          src="/assets/sponsors/sponsor-bg.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          draggable={false}
          className={styles.bgArtwork}
        />
        <div className={styles.bgVignette} />
      </div>

      {/* Ornate Indian lotus, citrus & jhumka toran garland (Figma node 276:33) */}
      <div className={styles.toranWrap} aria-hidden="true">
        <Image
          src="/assets/sponsors/toran.webp"
          alt=""
          width={1800}
          height={588}
          priority
          sizes="(max-width: 1120px) 88vw, 62rem"
          draggable={false}
          className={styles.toranImg}
        />
      </div>

      {tiers.map((tier, tierIdx) => {
        const isLast = tierIdx === tiers.length - 1;
        return (
          <section
            key={tier.id}
            id={tier.id}
            aria-labelledby={`sponsor-tier-${tier.id}`}
            ref={(el) => {
              runwayRefs.current[tierIdx] = el;
            }}
            className={styles.tierRunway}
            style={{ height: `${tier.scrollVh}svh` }}
          >
            <div className={styles.tierStage}>
              <header data-wind="tier-header" className={styles.tierHeader}>
                <span className={styles.tierLine} aria-hidden="true" />
                {tierIdx === 0 ? (
                  <h1 id={`sponsor-tier-${tier.id}`} className={`${styles.tierTitle} ${styles.archedTitleHeading}`}>
                    <span className="sr-only">{tier.title}</span>
                    <ArchedTitleSponsor />
                  </h1>
                ) : (
                  <h2 id={`sponsor-tier-${tier.id}`} className={styles.tierTitle}>
                    {tier.title}
                  </h2>
                )}
                <span
                  className={`${styles.tierLine} ${styles.tierLineRight}`}
                  aria-hidden="true"
                />
              </header>

              <div className={`${styles.cardGrid} ${tierGridClass(tier.columns)}`}>
                {tier.items.map((item, itemIdx) => (
                  <SponsorCard
                    key={item.name}
                    item={item}
                    tierId={tier.id}
                    index={itemIdx}
                    priority={tierIdx === 0}
                    registerRef={(el) => {
                      const bucket = cardRefs.current[tierIdx];
                      if (bucket) bucket[itemIdx] = el;
                    }}
                  />
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* Thin golden scroll progress indicator at the bottom edge */}
      <div ref={progressRef} className={styles.progressTrack} aria-hidden="true">
        <div className={styles.progressFill} />
      </div>

      <WindField bodies={sponsorsWindBodies} />
    </main>
  );
}
