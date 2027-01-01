import type { CSSProperties } from "react";
import { useMemo } from "react";
import { days, eventsForDay } from "../events-data";
import type { DayId, FestivalDay, FestivalEvent } from "../events-data";
import { PosterCard } from "./poster-card";
import { posterPose, spiralPath } from "./stage-motion";
import { useStageMotion } from "./use-stage-motion";
import { materials, type WindBody } from "../../wind";
import { WindField } from "../../wind-field";
import styles from "./featured-stage.module.css";
import sharedStyles from "./events-shared.module.css";

const eventsWindBodies: Record<string, WindBody> = {
  "events-heading": { ...materials.sign, sway: 0.75, period: 3.8, pivot: [50, 0], calmInUse: true },
  "events-daynav": { ...materials.card, sway: 1.0, period: 3.2, pivot: [50, 0], billow: 2, calmInUse: true },
  "events-strip": { ...materials.sign, sway: 0.65, period: 4.0, pivot: [50, 0], calmInUse: true },
};

type CustomProperties = CSSProperties & Record<`--${string}`, string | number>;

const marqueeCopies = [0, 1, 2, 3, 4, 5];

export function FeaturedStage({
  day,
  paused,
  onDayChange,
  onOpen,
  events: liveEvents,
}: {
  day: FestivalDay;
  paused: boolean;
  onDayChange: (day: DayId) => void;
  onOpen: (event: FestivalEvent) => void;
  events?: FestivalEvent[];
}) {
  const { look } = day;
  const dayEvents = useMemo(() => {
    const filtered = liveEvents
      ? liveEvents
          .filter((event) => event.day === day.id)
          .sort((a, b) => (a.sortMinutes ?? 0) - (b.sortMinutes ?? 0))
      : [];
    return filtered.length > 0 ? filtered : eventsForDay(day.id);
  }, [day.id, liveEvents]);
  const count = dayEvents.length;

  /** Repeat the day's events enough times so both sides of the stage stay filled. */
  const slots = useMemo(() => {
    const repeats = Math.max(2, Math.ceil(6 / count));
    return Array.from({ length: repeats }, (_, copy) => copy).flatMap((copy) =>
      dayEvents.map((event, index) => ({
        event,
        slot: copy * count + index,
        duplicate: copy > 0,
      })),
    );
  }, [dayEvents, count]);

  /** Where each poster stands before the first animation frame. */
  const openingPoses = useMemo(
    () =>
      slots.map(({ slot }) =>
        posterPose(look, slot < count ? slot : slot - slots.length, slot, false),
      ),
    [look, slots, count],
  );

  const {
    regionRef,
    stageRef,
    progressRef,
    activeIndex,
    compact,
    scrollToIndex,
    step,
    holdMarquee,
  } = useStageMotion({ look, count, slotCount: slots.length, paused });

  function chooseDay(next: DayId) {
    if (next === day.id) return;
    onDayChange(next);
    // Each day opens on its earliest event.
    scrollToIndex(0, true);
  }

  return (
    <section
      ref={regionRef}
      className={styles.scrollRegion}
      style={{ "--steps": Math.max(1, count - 1) } as CustomProperties}
      data-look={look}
      aria-label={`${day.name} events`}
    >
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.stageInner}>
          <div className={styles.heading}>
            <div data-wind="events-heading">
              <p className={`${sharedStyles.eyebrow} ${sharedStyles.darkEyebrow}`}>
                <span lang="hi">कार्यक्रम</span> <span>/</span> NITRUTSAV ’27
              </p>
              <h1 className={styles.stageTitle}>{day.name}</h1>
            </div>
            <nav data-wind="events-daynav" className={styles.dayNav} aria-label="Festival days">
              {days.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => chooseDay(item.id)}
                  aria-pressed={item.id === day.id}
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </div>

          <div data-wind="events-strip" className={styles.scheduleStrip} role="list" aria-label={`${day.name} schedule`}>
            {dayEvents.map((event, index) => (
              <button
                key={event.name}
                type="button"
                role="listitem"
                onClick={() => scrollToIndex(index)}
                className={styles.scheduleChip}
                aria-current={index === activeIndex ? "true" : undefined}
              >
                <span className={styles.scheduleTime}>{event.time}</span>
                <span className={styles.scheduleName}>{event.name}</span>
              </button>
            ))}
          </div>

          {look === "marquee" ? (
            <div
              key={`${look}-${day.id}`}
              className={styles.marquee}
              role="group"
              aria-label={`${day.name} event posters in chronological order`}
              data-gallery
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") holdMarquee({ hover: true });
              }}
              onPointerLeave={() => holdMarquee({ hover: false })}
              onBlur={() => holdMarquee({ focus: null })}
              onFocus={(event) => {
                if (!event.target.matches(":focus-visible")) return;
                const siblings = event.target.parentElement?.children ?? [];
                const focus = [...siblings].indexOf(event.target);
                if (focus < count) holdMarquee({ focus });
              }}
            >
              {[0, 1].map((row) => (
                <div className={styles.marqueeViewport} key={row}>
                  <div
                    className={styles.marqueeTrack}
                    data-row={row}
                    data-copies={marqueeCopies.length}
                  >
                    {marqueeCopies.flatMap((copy) =>
                      dayEvents.map((event) => (
                        <PosterCard
                          key={`${row}-${copy}-${event.name}`}
                          event={event}
                          onOpen={onOpen}
                          variant={row === 0 ? "marquee" : "marquee-reverse"}
                          duplicate={row === 1 || copy > 0}
                        />
                      )),
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              key={`${look}-${day.id}`}
              className={styles.gallery}
              role="group"
              aria-label={`${day.name} event posters in chronological order`}
              data-gallery
              onFocus={(event) => {
                const slot = Number(event.target.dataset.slot);
                if (slot < count && event.target.matches(":focus-visible")) scrollToIndex(slot);
              }}
            >
              {look === "spiral" && (
                <svg
                  className={styles.spiral}
                  viewBox="-50 -50 100 100"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path d={spiralPath(compact, 90)} />
                  <path d={spiralPath(compact)} />
                </svg>
              )}
              {look === "gallery" && <div className={styles.ornament} aria-hidden="true" />}
              {slots.map(({ event, slot, duplicate }) => (
                <PosterCard
                  key={`${day.id}-${slot}`}
                  event={event}
                  onOpen={onOpen}
                  className={styles.galleryPoster}
                  style={openingPoses[slot]}
                  slot={slot}
                  duplicate={duplicate}
                />
              ))}
            </div>
          )}

          <div className={styles.controls}>
            <div className={styles.arrows}>
              <button
                type="button"
                onClick={() => step(-1)}
                disabled={activeIndex === 0}
                aria-label="Previous event"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                disabled={activeIndex === count - 1}
                aria-label="Next event"
              >
                →
              </button>
            </div>
            <div className={styles.progress} aria-hidden="true">
              <span ref={progressRef} style={{ transform: `scaleX(${1 / count})` }} />
            </div>
          </div>
        </div>
      </div>

      <WindField bodies={eventsWindBodies} />
    </section>
  );
}
