import type { Metadata } from "next";
import { Baloo_2, Instrument_Sans, Yatra_One } from "next/font/google";
import { AllEventsExperience } from "./all-events-experience";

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
  title: "Events | Nitrutsav ’27",
  description: "Explore the Nitrutsav ’27 event lineup.",
};

export default function EventsPage() {
  // Original day-wise EventsExperience is preserved at ../../components/events/events-experience.tsx (and /events/schedule)
  return (
    <div className={`${baloo.variable} ${instrument.variable} ${yatra.variable}`}>
      <AllEventsExperience />
    </div>
  );
}
