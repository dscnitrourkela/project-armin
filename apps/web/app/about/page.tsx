import type { Metadata } from "next";
import { AboutContacts } from "../../components/about-us/AboutContacts";
import { AboutUsSection } from "../../components/about-us/AboutUsSection";
import { EnvelopeShell } from "../../components/EnvelopeShell";
import { Navbar } from "../../components/Navbar";

export const metadata: Metadata = {
  title: "About | NITRUTSAV 2027",
  description:
    "About NITRUTSAV 2027 — A celebration of Indian Maximalism, culture, creativity, and chaos at NIT Rourkela.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <EnvelopeShell>
        <main className="flex flex-1 flex-col">
          <AboutUsSection />
          <AboutContacts />
        </main>
      </EnvelopeShell>
    </>
  );
}
