import Image from "next/image";
import type { RefObject } from "react";
import type { FestivalEvent } from "../events-data";
import { FireworksCanvas } from "./fireworks-canvas";
import styles from "./event-dialog.module.css";

export function EventDialog({
  selected,
  dialogRef,
  onDismiss,
}: {
  selected: FestivalEvent | null;
  dialogRef: RefObject<HTMLDialogElement | null>;
  onDismiss: () => void;
}) {
  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      onClose={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      aria-labelledby="event-dialog-title"
    >
      <FireworksCanvas active={selected !== null} seed={selected?.name ?? ""} />

      {selected && (
        <div className={styles.card}>
          <Image
            src="/assets/footer/mandala-watermark.png"
            alt=""
            width={2000}
            height={940}
            sizes="240px"
            aria-hidden="true"
            draggable={false}
            className={styles.mandala}
          />
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current?.close()}
            aria-label="Close event details"
          >
            ×
          </button>

          <div className={styles.body}>
            <div className={styles.badges}>
              <span className={styles.dayBadge}>Day {selected.day}</span>
              <span className={styles.categoryBadge}>{selected.label}</span>
            </div>

            <h2 id="event-dialog-title" className={styles.title}>
              {selected.name}
            </h2>

            {selected.artwork && (
              <div
                className={styles.artworkWrap}
                style={{ backgroundColor: selected.color }}
                aria-hidden="true"
              >
                <div className={styles.artworkFrame}>
                  <Image
                    src={selected.artwork}
                    alt=""
                    fill
                    sizes="(max-width: 540px) 85vw, 460px"
                    draggable={false}
                    className={styles.artwork}
                  />
                </div>
              </div>
            )}

            <div className={styles.metaGrid}>
              <div className={styles.metaChip}>
                <svg
                  viewBox="0 0 24 24"
                  className={styles.metaIcon}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <div>
                  <span className={styles.metaLabel}>Time</span>
                  <strong className={styles.metaValue}>{selected.time}</strong>
                </div>
              </div>

              <div className={styles.metaChip}>
                <svg
                  viewBox="0 0 24 24"
                  className={styles.metaIcon}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path
                    d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11Z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <div>
                  <span className={styles.metaLabel}>Place</span>
                  <strong className={styles.metaValue}>{selected.venue}</strong>
                </div>
              </div>
            </div>

            <p className={styles.description}>{selected.description}</p>

            <Image
              src="/assets/footer/lotus-divider.png"
              alt=""
              width={1999}
              height={617}
              sizes="170px"
              aria-hidden="true"
              draggable={false}
              className={styles.divider}
            />

            {selected.link && (
              <a
                href={selected.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cta}
              >
                {selected.link.label} ↗
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
