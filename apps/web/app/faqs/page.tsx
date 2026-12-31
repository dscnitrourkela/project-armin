import type { Metadata } from "next";
import FaqsClient from "../../components/faqs/faqs-client";

export const metadata: Metadata = {
  title: "FAQs | NITRUTSAV 2027",
  description:
    "Frequently asked questions for NITRUTSAV 2027, the annual cultural fest of NIT Rourkela.",
};

export default function FaqsPage() {
  return <FaqsClient />;
}
