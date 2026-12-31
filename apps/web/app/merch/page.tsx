import type { Metadata } from "next";
import { Baloo_2, Instrument_Sans, Yatra_One } from "next/font/google";
import { MerchExperience } from "../../components/merch/merch-experience";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: "800",
  variable: "--merch-display",
});
const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--merch-body",
});
const yatra = Yatra_One({
  subsets: ["latin", "devanagari"],
  weight: "400",
  variable: "--merch-hindi",
});

export const metadata: Metadata = {
  title: "Merch | NITRUTSAV 2027",
  description:
    "Shop official NITRUTSAV 2027 merchandise — T-shirts, oversized tees, hoodies, zippers, sweatshirts, and totes.",
};

export default function MerchPage() {
  return (
    <div className={`${baloo.variable} ${instrument.variable} ${yatra.variable}`}>
      <MerchExperience />
    </div>
  );
}
