import { DockMap } from "./DockMap";
import { OptimizedImage } from "./OptimizedImage";
import { DOCK_MAP_URL, SITE_AREA } from "@/lib/site";

export function DockLocation() {
  return (
    <div className="surface-card mx-auto mt-10 max-w-4xl px-6 py-10 md:px-10">
      <h2 className="text-center font-hero text-[clamp(1.5rem,4vw,2.25rem)] leading-[1.18] font-semibold tracking-[0.06em] text-norse-950">
        Find Our Dock
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-iron">
        We&rsquo;re on D Dock at the Port of Poulsbo, right in front of the
        Brass Kraken. Our slip is circled in red.
      </p>
      <div className="mt-8 flex flex-col gap-6">
        <DockMap />
        <div className="overflow-hidden rounded-xl border border-iron/35">
          <OptimizedImage
            src="/images/blog/port-of-poulsbo.png"
            alt="Marina map of the Port of Poulsbo, with our slip on D Dock circled beside the Brass Kraken"
            sizes="(min-width: 960px) 816px, calc(100vw - 5rem)"
            className="block h-auto w-full"
          />
        </div>
      </div>
      <p className="mt-6 text-center text-norse-950">
        {SITE_AREA}
        <br />
        <a
          className="text-rust underline underline-offset-4 hover:text-rust-dim"
          href={DOCK_MAP_URL}
          target="_blank"
          rel="noreferrer noopener"
        >
          Open in Google Maps
        </a>
      </p>
    </div>
  );
}
