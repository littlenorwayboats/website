import { ImageLightbox } from "./ImageLightbox";
import { OptimizedImage } from "./OptimizedImage";

const photos = [
  {
    src: "/images/gallery/little-norway-viking-boat-at-dock.webp",
    alt: "Little Norway electric boat with Viking shields, a wood-look hull, and a red canopy at the marina dock",
    imageClassName: "object-cover",
  },
  {
    src: "/images/gallery/little-norway-boat-interior-seating.jpg",
    alt: "View from the helm of a Little Norway electric boat with striped cushioned seating, a center table, and a red canopy",
    imageClassName: "object-cover object-[50%_40%]",
  },
  {
    src: "/images/gallery/family-toast-on-liberty-bay-cruise.jpg",
    alt: "Family raising their drinks around the table on a sunny Little Norway cruise with fall color along the shoreline",
    imageClassName: "object-cover",
  },
  
];

export function PhotoCards() {
  return (
    // Raised so the next section's background doesn't cover the card shadows; the 1px
    // overlap hides seams where the dark page background shows between sections.
    <section
      aria-label="Photos of our boats"
      className="relative z-[1] -my-px bg-parchment px-4 py-px"
    >
      <ul className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {photos.map((photo) => (
          <li key={photo.src} className="surface-card p-4">
            <ImageLightbox src={photo.src} alt={photo.alt}>
              <OptimizedImage
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={600}
                sizes="(min-width: 1184px) 336px, (min-width: 768px) 30vw, calc(100vw - 4rem)"
                className={`aspect-4/3 w-full ${photo.imageClassName}`}
              />
            </ImageLightbox>
          </li>
        ))}
      </ul>
    </section>
  );
}
