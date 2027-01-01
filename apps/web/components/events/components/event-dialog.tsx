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
              <span className={styles.dayBadge}>Coming Soon</span>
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

            <p className={styles.comingSoonMessage}>
              Event details will be revealed soon. Stay tuned!
            </p>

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
          </div>
        </div>
      )}
    </dialog>
  );
}
