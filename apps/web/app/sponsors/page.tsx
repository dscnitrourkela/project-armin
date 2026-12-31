import type { Metadata } from "next";
import { EnvelopeShell } from "../../components/EnvelopeShell";
import { Navbar } from "../../components/Navbar";
import { SponsorsExperience } from "../../components/sponsors/sponsors-experience";

export const metadata: Metadata = {
  title: "Sponsors | NITRUTSAV 2027",
  description: "Sponsors and partners supporting NITRUTSAV 2027 at NIT Rourkela.",
};

export default function SponsorsPage() {
  return (
    <>
      <Navbar />
      <EnvelopeShell>
        <SponsorsExperience />
      </EnvelopeShell>
    </>
  );
}
