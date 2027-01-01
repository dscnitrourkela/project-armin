export type EventCategory =
  | "Theatre"
  | "Dance"
  | "Literary"
  | "Fashion"
  | "Performance";

/**
 * The 3 festival days. `look` is the visual treatment the featured stage uses
 * for that day (see featured-stage.module.css).
 */
export const days = [
  { id: "1", name: "Day 1", look: "gallery" },
  { id: "2", name: "Day 2", look: "spiral" },
  { id: "3", name: "Day 3", look: "marquee" },
] as const;

export type FestivalDay = (typeof days)[number];
export type DayId = FestivalDay["id"];

export type FestivalEvent = {
  name: string;
  label: string;
  category: EventCategory;
  day?: DayId;
  time?: string;
  /** Optional minutes since midnight, used to sort each day chronologically. */
  sortMinutes?: number;
  venue: string;
  description: string;
  color: string;
  ink: "dark" | "light";
  artwork?: string;
  link?: { href: string; label: string };
};

const eventInformation = {
  href: "https://drive.google.com/drive/folders/1mhJPIqkhvivsAPsKli1a7xEq2tXqdt91",
  label: "Official event information",
};

export const events: FestivalEvent[] = [
  // Day 1 — chronological order
  {
    name: "MUN",
    label: "Model United Nations",
    category: "Literary",
    day: "1",
    time: "10:00 AM",
    sortMinutes: 600,
    venue: "Main Seminar Hall",
    description:
      "Debate, negotiate and draft resolutions with delegates from across the country.",
    color: "#ffbd35",
    ink: "dark",
    artwork: "/assets/events/mun-artwork.png",
  },
  {
    name: "Lalkaar",
    label: "Street play",
    category: "Theatre",
    day: "1",
    time: "2:30 PM",
    sortMinutes: 870,
    venue: "SAC Lawn",
    description:
      "A nukkad natak competition where teams use street theatre to bring real-life issues and social messages to the crowd.",
    color: "#e76832",
    ink: "dark",
    artwork: "/assets/events/lalkaar-artwork.png",
    link: eventInformation,
  },
  {
    name: "Open Mic",
    label: "Performance",
    category: "Performance",
    day: "1",
    time: "6:00 PM",
    sortMinutes: 1080,
    venue: "Amphitheatre",
    description:
      "Music, mimicry, poetry and stand-up under the evening lights. Event details are pending.",
    color: "#5c478e",
    ink: "light",
  },

  // Day 2 — chronological order
  {
    name: "Spotlight",
    label: "Monoact",
    category: "Theatre",
    day: "2",
    time: "11:00 AM",
    sortMinutes: 660,
    venue: "BBA Auditorium",
    description:
      "One performer, one stage, one round. Bring drama, satire or a story of your own.",
    color: "#57409a",
    ink: "light",
    artwork: "/assets/events/spotlight-artwork.png",
    link: eventInformation,
  },
  {
    name: "Breakbeats",
    label: "Street dance",
    category: "Dance",
    day: "2",
    time: "5:00 PM",
    sortMinutes: 1020,
    venue: "Main Stage",
    description: "A 1 vs 1 Open Style and 3 vs 3 All Style street dance battle.",
    color: "#c22b60",
    ink: "light",
    artwork: "/assets/events/breakbeats-artwork.png",
    link: eventInformation,
  },

  // Day 3 — chronological order
  {
    name: "Fashionista",
    label: "Fashion",
    category: "Fashion",
    day: "3",
    time: "4:30 PM",
    sortMinutes: 990,
    venue: "Main Stage",
    description:
      "Runway event celebrating bold style and Indian maximalist couture. Event details are pending.",
    color: "#d05e48",
    ink: "dark",
  },
  {
    name: "Footloose",
    label: "Flagship dance",
    category: "Dance",
    day: "3",
    time: "7:30 PM",
    sortMinutes: 1170,
    venue: "Main Stage",
    description:
      "NITR’s flagship dance event welcomes solos, duets and full crews across dance styles.",
    color: "#007d70",
    ink: "light",
    artwork: "/assets/events/footloose-artwork.png",
    link: eventInformation,
  },
];

export function eventsForDay(dayId: DayId): FestivalEvent[] {
  return events
    .filter((event) => event.day === dayId)
    .sort((a, b) => (a.sortMinutes ?? 0) - (b.sortMinutes ?? 0));
}

export const defaultDay: DayId = "1";

export function isDayId(value: string | null): value is DayId {
  return days.some((day) => day.id === value);
}
