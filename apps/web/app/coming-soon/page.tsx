import type { Metadata } from "next";
import { ComingSoon } from "../../components/coming-soon";

export const metadata: Metadata = {
  title: "Coming Soon | NITRUTSAV 2027",
  description:
    "Something grand is taking shape for NITRUTSAV 2027. Check back soon for the full reveal.",
};

export default function ComingSoonPage() {
  return <ComingSoon />;
}
