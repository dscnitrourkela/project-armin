import { memo } from "react";
import type { CSSProperties } from "react";
import type { FestivalEvent } from "../events-data";
import styles from "./poster-card.module.css";

type CustomProperties = CSSProperties & Record<`--${string}`, string | number>;

export const PosterCard = memo(function PosterCard({
  event,
  onOpen,
  className = "",
  style,
  slot,
  duplicate = false,
  variant = "default",
}: {
  event: FestivalEvent;
  onOpen: (event: FestivalEvent) => void;
  className?: string;
  style?: CSSProperties;
  /** Position in the stage's loop of posters; the stage animates by slot. */
  slot?: number;
  /** A repeat that fills out the scene, hidden from assistive technology. */
  duplicate?: boolean;
  variant?: "default" | "marquee" | "marquee-reverse";
}) {
  return (
    <button
      type="button"
      className={`${styles.poster} ${variant === "default" ? "" : styles[variant]} ${className}`}
      style={{ ...style, "--poster-color": event.color } as CustomProperties}
      data-ink={event.ink}
      data-slot={slot}
      onClick={() => onOpen(event)}
      tabIndex={duplicate ? -1 : 0}
      aria-hidden={duplicate || undefined}
      aria-label={`View ${event.name} — coming soon`}
    >
      <div className={styles.posterMeta}>
        <span className={styles.posterStatus}>Coming Soon</span>
      </div>
      {event.artwork && (
        <span
          className={styles.posterArtwork}
          style={{ backgroundImage: `url("${event.artwork}")` }}
          aria-hidden="true"
        />
      )}
      <span className={styles.posterTitle}>
        <span className={styles.posterName}>{event.name}</span>
        <span className={styles.posterArrow} aria-hidden="true">↗</span>
      </span>
    </button>
  );
});
