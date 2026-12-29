import type { Metadata } from "next";
import { About } from "@/components/About";
import { Blog } from "@/components/Blog";
import { Gallery } from "@/components/Gallery";
import { LogbookTabs } from "@/components/LogbookTabs";
import { OPEN_GRAPH_DEFAULTS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Logbook: Poulsbo & Liberty Bay Guides",
  description:
    "Local guides, photos, and news from Little Norway Boats: Poulsbo trip planning, Liberty Bay wildlife, and Viking-themed electric boat rentals.",
  alternates: {
    canonical: "/logbook/",
  },
  openGraph: { ...OPEN_GRAPH_DEFAULTS, type: "website", url: "/logbook/" },
};

export default function LogbookPage() {
  return (
    <main
      id="main-content"
      className="min-w-0 flex-1 space-y-10 bg-parchment py-16 texture-noise"
    >
      <header className="px-4 text-center">
        <h1 className="text-3xl font-bold tracking-[0.08em] text-norse-950 uppercase md:text-4xl">
          Logbook
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-iron">
          News and updates from Little Norway Boats.
        </p>
      </header>
      <LogbookTabs blog={<Blog />} gallery={<Gallery />} about={<About />} />
    </main>
  );
}
