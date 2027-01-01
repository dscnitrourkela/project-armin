import type { Metadata } from "next";
import { Baloo_2, Instrument_Sans, Yatra_One } from "next/font/google";
import { EventsExperience } from "../../../components/events/events-experience";
import { defaultDay, isDayId } from "../../../components/events/events-data";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: "800",
  variable: "--events-display",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--events-body",
});
const yatra = Yatra_One({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--events-hindi",
});

export const metadata: Metadata = {
  title: "Schedule | Nitrutsav ’27",
  description: "Explore the day-wise Nitrutsav ’27 event schedule.",
};

export default async function EventsSchedulePage({
  searchParams,
}: {
  searchParams: Promise<{ day?: string | string[] }>;
}) {
  const { day } = await searchParams;
  const initialDay = typeof day === "string" && isDayId(day) ? day : defaultDay;

  return (
    <div className={`${baloo.variable} ${instrument.variable} ${yatra.variable}`}>
      <EventsExperience initialDay={initialDay} />
    </div>
  );
}
