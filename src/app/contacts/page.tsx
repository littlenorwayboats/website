import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { OPEN_GRAPH_DEFAULTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us in Poulsbo, WA",
  description:
    "Reach Little Norway Boats for reservations, private charters, and harbor questions on Liberty Bay.",
  alternates: {
    canonical: "/contacts/",
  },
  openGraph: { ...OPEN_GRAPH_DEFAULTS, type: "website", url: "/contacts/" },
};

export default function ContactsPage() {
  return (
    <main id="main-content" className="flex min-w-0 flex-1 flex-col">
      <Contact />
    </main>
  );
}
