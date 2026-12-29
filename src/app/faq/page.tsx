import type { Metadata } from "next";
import { FaqPageView } from "@/components/FaqPageView";
import { OPEN_GRAPH_DEFAULTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Boat Rental FAQ & Policies",
  description:
    "Basics, voyage day details, safety rules, and booking policies for Little Norway Boats rentals on Liberty Bay in Poulsbo.",
  alternates: {
    canonical: "/faq/",
  },
  openGraph: { ...OPEN_GRAPH_DEFAULTS, type: "website", url: "/faq/" },
};

export default function FAQPage() {
  return (
    <main id="main-content" className="min-w-0 flex-1">
      <FaqPageView />
    </main>
  );
}
