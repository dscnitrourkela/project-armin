"use client";

import { useEffect, useRef, useState } from "react";
import { apiClient } from "../../lib/api";
import { EventDialog } from "./components/event-dialog";
import { FeaturedStage } from "./components/featured-stage";
import { days, defaultDay, isDayId } from "./events-data";
import type { DayId, EventCategory, FestivalEvent } from "./events-data";
import styles from "./components/events-experience.module.css";
import { EnvelopeShell } from "../EnvelopeShell";
import { Navbar } from "../Navbar";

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
  const d = new Date(record.startDate);
  const sortMinutes =
    typeof meta.sortMinutes === "number"
      ? meta.sortMinutes
      : Number.isNaN(d.getTime())
        ? undefined
        : d.getHours() * 60 + d.getMinutes();

  const time = meta.time || undefined;

  const day: DayId | undefined =
    meta.day && isDayId(meta.day) ? meta.day : undefined;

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
    ...(day ? { day } : {}),
    ...(time ? { time } : {}),
    ...(sortMinutes !== undefined ? { sortMinutes } : {}),
    venue: record.location || "TBA",
    description: record.description,
    color: meta.color || "#5c478e",
    ink: meta.ink === "dark" ? "dark" : "light",
    ...(artwork ? { artwork } : {}),
    ...(meta.link ? { link: meta.link } : {}),
  };
}

export function EventsExperience({ initialDay }: { initialDay: DayId }) {
  const [dayId, setDayId] = useState(initialDay);
  const [selected, setSelected] = useState<FestivalEvent | null>(null);
  const [liveEvents, setLiveEvents] = useState<FestivalEvent[] | undefined>(undefined);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const day = days.find((item) => item.id === dayId)!;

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
          setLiveEvents(res.data.map(mapServerEvent));
        }
      })
      .catch(() => {
        // Gracefully fall back to bundled static events when API is offline
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const value = new URLSearchParams(window.location.search).get("day");
      setDayId(isDayId(value) ? value : defaultDay);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selected && !dialog.open) dialog.showModal();
    if (!selected && dialog.open) dialog.close();
  }, [selected]);

  function chooseDay(next: DayId) {
    setDayId(next);
    const url = new URL(window.location.href);
    url.searchParams.set("day", next);
    window.history.pushState(null, "", url);
  }

  return (
    <>
      <Navbar />
      <EnvelopeShell>
        <main className={styles.page}>
          <FeaturedStage
            day={day}
            paused={selected !== null}
            onDayChange={chooseDay}
            onOpen={setSelected}
            events={liveEvents}
          />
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
