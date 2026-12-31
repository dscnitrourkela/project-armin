"use client";

import type { CSSProperties } from "react";
import { useMemo, useRef, useState } from "react";
import { EnvelopeShell } from "../EnvelopeShell";
import { Navbar } from "../Navbar";
import { posterPose, spiralPath } from "../events/components/stage-motion";
import { useStageMotion } from "../events/components/use-stage-motion";
import { materials, type WindBody } from "../wind";
import { WindField } from "../wind-field";
import { GarmentArtwork } from "./merch-artwork";
import {
  formatInr,
  MERCH_ITEMS,
  MERCH_ORDER_URL,
  type MerchItem,
} from "./merch-data";
import styles from "./merch.module.css";

type CustomProperties = CSSProperties & Record<`--${string}`, string | number>;

const merchWindBodies: Record<string, WindBody> = {
  "merch-heading": { ...materials.sign, sway: 0.7, period: 3.8, pivot: [50, 0], calmInUse: true },
  "merch-strip": { ...materials.sign, sway: 0.6, period: 4.0, pivot: [50, 0], calmInUse: true },
};

export function MerchExperience() {
  const [selected, setSelected] = useState<MerchItem | null>(null);
  const [colorIdx, setColorIdx] = useState(0);
  const [size, setSize] = useState("");
  const [qty, setQty] = useState(1);
  const [orderNotice, setOrderNotice] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const count = MERCH_ITEMS.length;

  /** Repeat enough slots so both arms of the Day 2 spiral stay richly populated. */
  const slots = useMemo(() => {
    const repeats = Math.max(2, Math.ceil(6 / count));
    return Array.from({ length: repeats }, (_, copy) => copy).flatMap((copy) =>
      MERCH_ITEMS.map((item, index) => ({
        item,
        slot: copy * count + index,
        duplicate: copy > 0,
      })),
    );
  }, [count]);

  const openingPoses = useMemo(
    () =>
      slots.map(({ slot }) =>
        posterPose("spiral", slot < count ? slot : slot - slots.length, slot, false),
      ),
    [slots, count],
  );

  // Directly reuse the exact Day 2 spiral stage motion hook!
  const {
    regionRef,
    stageRef,
    progressRef,
    activeIndex,
    compact,
    scrollToIndex,
    step,
  } = useStageMotion({
    look: "spiral",
    count,
    slotCount: slots.length,
    paused: selected !== null,
  });

  function openItem(item: MerchItem) {
    setSelected(item);
    setColorIdx(0);
    setSize(item.sizes.includes("L") ? "L" : item.sizes[0] ?? "One Size");
    setQty(1);
    setOrderNotice(false);
    dialogRef.current?.showModal();
  }

  const activeColor = selected?.colors[colorIdx] ?? selected?.colors[0];

  return (
    <div className={styles.page}>
      <Navbar />
      <EnvelopeShell>
        <section
          ref={regionRef}
          className={styles.scrollRegion}
          style={{ "--steps": Math.max(1, count - 1) } as CustomProperties}
          aria-label="Official NITRUTSAV 2027 Merchandise"
        >
          <div ref={stageRef} className={styles.stage}>
            <div className={styles.stageInner}>
              <div className={styles.heading}>
                <div data-wind="merch-heading">
                  <p className={styles.eyebrow}>
                    <span lang="hi">परिधान</span> <span>/</span> NITRUTSAV ’27
                  </p>
                  <h1 className={styles.stageTitle}>Merchandise</h1>
                </div>
                <p className={styles.subtitle}>
                  Scroll to spin through the drop. Tap any piece to pick your color,
                  size, and quantity.
                </p>
              </div>

              <div
                data-wind="merch-strip"
                className={styles.itemStrip}
                role="list"
                aria-label="Merchandise items"
              >
                {MERCH_ITEMS.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    role="listitem"
                    onClick={() => scrollToIndex(index)}
                    className={styles.itemChip}
                    aria-current={index === activeIndex ? "true" : undefined}
                  >
                    <span className={styles.chipPrice}>{formatInr(item.price)}</span>
                    <span className={styles.chipName}>{item.name}</span>
                  </button>
                ))}
              </div>

              {/* Exact two-armed spiral stage from Day 2 Events */}
              <div
                className={styles.gallery}
                role="group"
                aria-label="Merchandise pieces arranged along a scroll spiral"
                data-gallery
                onFocus={(event) => {
                  const slot = Number(event.target.dataset.slot);
                  if (slot < count && event.target.matches(":focus-visible")) {
                    scrollToIndex(slot);
                  }
                }}
              >
                <svg
                  className={styles.spiral}
                  viewBox="-50 -50 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d={spiralPath(compact, 90)} />
                  <path d={spiralPath(compact)} />
                </svg>

                {slots.map(({ item, slot, duplicate }) => {
                  const defaultColor = item.colors[0];
                  return (
                    <button
                      key={`${item.id}-${slot}`}
                      type="button"
                      data-slot={slot}
                      data-ink={item.ink}
                      tabIndex={duplicate ? -1 : undefined}
                      aria-hidden={duplicate || undefined}
                      onClick={() => openItem(item)}
                      className={styles.merchCard}
                      style={
                        {
                          ...openingPoses[slot],
                          "--card-color": item.cardColor,
                        } as CustomProperties
                      }
                    >
                      <div className={styles.cardMeta}>
                        <span className={styles.cardCategory}>{item.category}</span>
                        {item.badge && (
                          <span className={styles.cardBadge}>{item.badge}</span>
                        )}
                      </div>

                      <div className={styles.cardArt}>
                        <GarmentArtwork
                          kind={item.kind}
                          color={defaultColor?.hex ?? "#6b1522"}
                          accent={defaultColor?.accent ?? "#f2b632"}
                          className={styles.cardArtSvg}
                        />
                      </div>

                      <div className={styles.cardSwatches} aria-hidden="true">
                        {item.colors.map((c) => (
                          <span
                            key={c.name}
                            className={styles.miniSwatch}
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                      </div>

                      <div className={styles.cardFooter}>
                        <span className={styles.cardName}>{item.name}</span>
                        <span className={styles.cardPrice}>
                          {formatInr(item.price)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className={styles.controls}>
                <div className={styles.arrows}>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    disabled={activeIndex === 0}
                    aria-label="Previous merchandise item"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    disabled={activeIndex === count - 1}
                    aria-label="Next merchandise item"
                  >
                    →
                  </button>
                </div>
                <div className={styles.progress} aria-hidden="true">
                  <span
                    ref={progressRef}
                    style={{ transform: `scaleX(${1 / count})` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <WindField bodies={merchWindBodies} />
        </section>
      </EnvelopeShell>

      {/* Interactive Buying / Variant Selection Dialog */}
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        aria-labelledby="merch-dialog-title"
      >
        {selected && activeColor && (
          <div className={styles.dialogCard}>
            <button
              type="button"
              className={styles.dialogClose}
              onClick={() => dialogRef.current?.close()}
              aria-label="Close merchandise details"
            >
              ×
            </button>

            <div className={styles.dialogGrid}>
              <div
                className={styles.previewBox}
                style={{ "--preview-bg": selected.cardColor } as CustomProperties}
              >
                <GarmentArtwork
                  kind={selected.kind}
                  color={activeColor.hex}
                  accent={activeColor.accent}
                  className={styles.previewSvg}
                />
              </div>

              <div className={styles.details}>
                <div className={styles.dialogBadges}>
                  <span className={styles.pill}>{selected.category}</span>
                  <span className={styles.pillMuted}>{selected.fit}</span>
                </div>

                <h2 id="merch-dialog-title" className={styles.dialogTitle}>
                  {selected.name}
                </h2>
                <p className={styles.dialogPrice}>
                  {formatInr(selected.price * qty)}
                  {qty > 1 && (
                    <span className="ml-2 text-sm font-normal text-[#6e453b]">
                      ({formatInr(selected.price)} each)
                    </span>
                  )}
                </p>
                <p className={styles.dialogDesc}>{selected.description}</p>
                <p className={styles.metaNote}>{selected.gsm}</p>

                <div className={styles.optionGroup}>
                  <span className={styles.optionLabel}>
                    Color: {activeColor.name}
                  </span>
                  <div className={styles.swatchRow}>
                    {selected.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        type="button"
                        aria-label={c.name}
                        aria-pressed={idx === colorIdx}
                        onClick={() => {
                          setColorIdx(idx);
                          setOrderNotice(false);
                        }}
                        className={styles.swatchBtn}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>

                <div className={styles.optionGroup}>
                  <span className={styles.optionLabel}>Size: {size}</span>
                  <div className={styles.sizeRow}>
                    {selected.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={size === s}
                        onClick={() => {
                          setSize(s);
                          setOrderNotice(false);
                        }}
                        className={styles.sizeBtn}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className={styles.buyRow}>
                  <div className={styles.qtyControl} aria-label="Quantity">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span>{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(10, q + 1))}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>

                  {MERCH_ORDER_URL ? (
                    <a
                      href={MERCH_ORDER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.buyCta}
                    >
                      Buy Now →
                    </a>
                  ) : (
                    <button
                      type="button"
                      className={styles.buyCta}
                      onClick={() => setOrderNotice(true)}
                    >
                      Pre-Order · Coming Soon
                    </button>
                  )}
                </div>

                {orderNotice && (
                  <p role="status" className="text-xs font-semibold text-[#6b1522]">
                    Saved preview: {qty}× {selected.name} ({activeColor.name}, {size}) —
                    official checkout link opens soon!
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
