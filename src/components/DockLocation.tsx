import { DockMap } from "./DockMap";
import { ImageLightbox } from "./ImageLightbox";
import { OptimizedImage } from "./OptimizedImage";
import { DOCK_MAP_URL, SITE_AREA } from "@/lib/site";

const MARINA_MAP = {
  src: "/images/blog/port-of-poulsbo.png",
  alt: "Marina map of the Port of Poulsbo, with our slip on D Dock circled beside the Brass Kraken",
};

export function DockLocation() {
  return (
    <div className="surface-card mx-auto mt-10 max-w-4xl px-6 py-10 md:px-10">
      <h2 className="text-center font-hero text-[clamp(1.5rem,4vw,2.25rem)] leading-[1.18] font-semibold tracking-[0.06em] text-norse-950">
        Find Our Dock
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-iron">
        We&rsquo;re on D Dock at the Port of Poulsbo, right in front of the
        Brass Kraken. Our slip is shown in the map below and circled in red on the right.
      </p>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <DockMap />
        <ImageLightbox
          src={MARINA_MAP.src}
          alt={MARINA_MAP.alt}
          className="border border-iron/35"
        >
          <OptimizedImage
            src={MARINA_MAP.src}
            alt={MARINA_MAP.alt}
            sizes="(min-width: 928px) 396px, (min-width: 768px) calc(50vw - 4.25rem), calc(100vw - 5rem)"
            className="block h-auto w-full"
          />
        </ImageLightbox>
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
