"use client";

import type { CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { apiClient } from "../../lib/api";
import { EnvelopeShell } from "../../components/EnvelopeShell";
import { Navbar } from "../../components/Navbar";
import { EventDialog } from "../../components/events/components/event-dialog";
import { PosterCard } from "../../components/events/components/poster-card";
import { useStageMotion } from "../../components/events/components/use-stage-motion";
import { events as fallbackEvents } from "../../components/events/events-data";
import type { EventCategory, FestivalEvent } from "../../components/events/events-data";
import experienceStyles from "../../components/events/components/events-experience.module.css";
import stageStyles from "../../components/events/components/featured-stage.module.css";
import sharedStyles from "../../components/events/components/events-shared.module.css";

type CustomProperties = CSSProperties & Record<`--${string}`, string | number>;

const marqueeCopies = [0, 1, 2, 3, 4, 5];

interface ServerEventRecord {
  id: string;
  name: string;
  subHeading: string | null;
  type: string | null;
  description: string;
  poster: string;
  location: string | null;
  startDate: string;
  prizeMoney?: {
    day?: string;
    time?: string;
    sortMinutes?: number;
    color?: string;
    ink?: "dark" | "light";
    artwork?: string;
    link?: { href: string; label: string };
  } | null;
}

const KNOWN_CATEGORIES: EventCategory[] = [
  "Theatre",
  "Dance",
  "Literary",
  "Fashion",
  "Performance",
];

function mapServerEvent(record: ServerEventRecord): FestivalEvent {
  const meta = record.prizeMoney ?? {};
  const category: EventCategory =
    record.type && KNOWN_CATEGORIES.includes(record.type as EventCategory)
      ? (record.type as EventCategory)
      : "Performance";

  const artwork =
    meta.artwork ??
    (record.poster && record.poster.startsWith("/") ? record.poster : undefined);

  return {
    name: record.name,
    label: record.subHeading || record.type || "Event",
    category,
    venue: record.location || "TBA",
    description: record.description,
    color: meta.color || "#5c478e",
    ink: meta.ink === "dark" ? "dark" : "light",
    ...(artwork ? { artwork } : {}),
    ...(meta.link ? { link: meta.link } : {}),
  };
}

/**
 * All-events view in the Day 3 dual-row marquee format without day/time separation.
 * The original day-wise `EventsExperience` is kept intact for future use.
 */
export function AllEventsExperience() {
  const [selected, setSelected] = useState<FestivalEvent | null>(null);
  const [allEvents, setAllEvents] = useState<FestivalEvent[]>(fallbackEvents);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let cancelled = false;
    apiClient
      .get<ServerEventRecord[]>("/events", {
        params: {
          clubId: "club-nitrutsav-2027",
          status: "ACTIVE",
          limit: 100,
        },
      })
      .then((res) => {
        if (cancelled) return;
        if (Array.isArray(res.data) && res.data.length > 0) {
          setAllEvents(res.data.map(mapServerEvent));
        }
      })
      .catch(() => {
        // Keep static fallback events if API is unavailable
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  const count = allEvents.length;
  const rows = useMemo(() => [0, 1], []);

  const {
    regionRef,
    stageRef,
    progressRef,
    holdMarquee,
  } = useStageMotion({
    look: "marquee",
    count: Math.max(1, count),
    slotCount: Math.max(1, count),
    paused: selected !== null,
  });

  return (
    <>
      <Navbar />
      <EnvelopeShell>
        <main className={experienceStyles.page}>
          <section
            ref={regionRef}
            className={stageStyles.scrollRegion}
            style={{ "--steps": Math.max(1, count - 1) } as CustomProperties}
            data-look="marquee"
            aria-label="All events"
          >
            <div ref={stageRef} className={stageStyles.stage}>
              <div className={stageStyles.stageInner}>
                <div className={stageStyles.heading}>
                  <div>
                    <p className={`${sharedStyles.eyebrow} ${sharedStyles.darkEyebrow}`}>
                      <span lang="hi">कार्यक्रम</span> <span>/</span> NITRUTSAV ’27
                    </p>
                    <h1 className={stageStyles.stageTitle}>Events</h1>
                  </div>
                </div>

                <div
                  className={stageStyles.marquee}
                  role="group"
                  aria-label="All festival event posters"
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
                  {rows.map((row) => (
                    <div className={stageStyles.marqueeViewport} key={row}>
                      <div
                        className={stageStyles.marqueeTrack}
                        data-row={row}
                        data-copies={marqueeCopies.length}
                      >
                        {marqueeCopies.flatMap((copy) =>
                          allEvents.map((event, idx) => (
                            <PosterCard
                              key={`${row}-${copy}-${event.name}-${idx}`}
                              event={event}
                              onOpen={setSelected}
                              variant={row === 0 ? "marquee" : "marquee-reverse"}
                              duplicate={row === 1 || copy > 0}
                            />
                          )),
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className={stageStyles.controls}>
                  <div className={stageStyles.progress} aria-hidden="true">
                    <span ref={progressRef} style={{ transform: `scaleX(${1 / Math.max(1, count)})` }} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          <EventDialog
            selected={selected}
            dialogRef={dialogRef}
            onDismiss={() => setSelected(null)}
          />
        </main>
      </EnvelopeShell>
    </>
  );
}
