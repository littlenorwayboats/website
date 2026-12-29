import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { HashScroll } from "@/components/HashScroll";
import { PhotoCards } from "@/components/PhotoCards";
import { SimpleBooking } from "@/components/SimpleBooking";
import MailingList from "@/components/MailingList";
import { publicConfig } from "@/lib/config";
import { OPEN_GRAPH_DEFAULTS, SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: { ...OPEN_GRAPH_DEFAULTS, type: "website", url: "/" },
};

export default function Home() {
  return (
    <main id="main-content" className="min-w-0 flex-1">
      <HashScroll />
      <Hero />
      <Features />
      <PhotoCards />
      <SimpleBooking />
      {publicConfig.showLaunchNotices && (
        <section
          aria-labelledby="mailing-list-heading"
          className="bg-norse-900 px-4 py-16 texture-noise"
        >
          <MailingList />
        </section>
      )}
    </main>
  );
}
