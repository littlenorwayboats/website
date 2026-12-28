import { OptimizedImage } from "./OptimizedImage";

const photos = [
  {
    src: "/images/gallery/mount-rainier-from-liberty-bay.jpg",
    alt: "Mount Rainier visible across Liberty Bay on a cloudy day",
  },
  {
    src: "/images/gallery/little-norway-boat-mount-rainier-liberty-bay.jpg",
    alt: "Little Norway electric tour boat with a red canopy cruising Liberty Bay with Mount Rainier and Poulsbo Marina in the background",
  },
  {
    src: "/images/gallery/little-norway-boat-poulsbo-waterfront.jpg",
    alt: "Little Norway boat tour on Poulsbo waterfront with downtown Poulsbo, the marina, and sailboats in the background",
  },
  {
    src: "/images/gallery/little-norway-viking-boat-marina-sunny-day.jpg",
    alt: "Viking-style Little Norway electric boat with colorful shields cruising Poulsbo Marina on a sunny day",
  },
  {
    src: "/images/gallery/little-norway-family-viking-boat-tour.jpg",
    alt: "Family on a Little Norway harbor tour with a child in a Viking helmet aboard the red-canopy electric boat",
  },
  {
    src: "/images/gallery/little-norway-boat-cruise-liberty-bay.jpg",
    alt: "Little Norway sightseeing boat crossing Liberty Bay with forested shoreline under a cloudy sky",
  },
  {
    src: "/images/gallery/little-norway-boat-marina-at-sunset.jpg",
    alt: "Little Norway electric boat leaving Poulsbo Marina at sunset with sailboat masts and sun rays through the clouds",
  },
  {
    src: "/images/gallery/group-cruise-with-toddlers.jpg",
    alt: "Families with toddlers enjoying a group harbor cruise on Little Norway boats",
  },
  {
    src: "/images/gallery/seal-in-liberty-bay.jpg",
    alt: "Harbor seal swimming in Liberty Bay near Poulsbo",
  },
];

export function Gallery() {
  return (
    <section aria-label="Gallery" className="px-4">
      <div className="mx-auto max-w-6xl">
        <ul
          tabIndex={0}
          aria-label="Photo gallery, scroll horizontally"
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4"
        >
          {photos.map((photo) => (
            <li
              key={photo.src}
              className="w-[80%] shrink-0 snap-start sm:w-[45%] lg:w-[32%]"
            >
              <figure className="overflow-hidden stone-frame">
                <OptimizedImage
                  src={photo.src}
                  alt={photo.alt}
                  width={1200}
                  height={900}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 80vw"
                  className="aspect-4/3 w-full object-cover"
                />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
