import { publicConfig } from "./config";

export const SITE_NAME = "Little Norway Boats";

export const SITE_TITLE =
  "Electric Boat Rentals in Poulsbo, WA | Little Norway Boats";

export const SITE_DESCRIPTION =
  "Rent a Viking-themed electric Duffy boat in Poulsbo, WA. Self-captained Liberty Bay harbor cruises for up to 10 guests, no boating experience required.";

export const SITE_AREA = "D Dock, 18809 Front St NE, Poulsbo, WA 98370";

/** Port of Poulsbo / D Dock — used in LocalBusiness JSON-LD. */
export const SITE_ADDRESS = {
  streetAddress: "D Dock, 18809 Front St NE",
  addressLocality: "Poulsbo",
  addressRegion: "WA",
  postalCode: "98370",
  addressCountry: "US",
} as const;

export const SITE_PHONE = "+1-360-755-8552";

export const SITE_GEO = {
  latitude: 47.732883,
  longitude: -122.647126,
} as const;

/** Google Maps pin for the slip. DOCK_COORDINATES is the same spot, for the embedded map. */
export const DOCK_MAP_URL = "https://maps.app.goo.gl/XjWCvHrNLzANRiK98";

export const DOCK_COORDINATES = "47.732883,-122.647126";

export const INSTAGRAM_URL = "https://www.instagram.com/littlenorwayboats";

export const FACEBOOK_URL =
  "https://www.facebook.com/littlenorwayboats";

export const YOUTUBE_URL = "https://www.youtube.com/@LittleNorwayBoats";

export const OG_IMAGE = {
  url: "/images/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Poulsbo's waterfront on Liberty Bay reflected in calm water",
} as const;

/** A page's `openGraph` replaces the layout's instead of merging, so spread this into each one. */
export const OPEN_GRAPH_DEFAULTS = {
  locale: "en_US",
  siteName: SITE_NAME,
  images: [OG_IMAGE],
};

function originFromEnv(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/$/, "");
  if (explicit) return explicit;

  if (process.env.NODE_ENV === "development") {
    return "http://localhost:3000";
  }

  return publicConfig.siteUrl;
}

function basePathFromEnv(): string {
  return (
    process.env.NEXT_PUBLIC_BASE_PATH ||
    process.env.PAGES_BASE_PATH ||
    ""
  ).replace(/\/$/, "");
}

export function getSiteUrl(): string {
  const origin = originFromEnv();
  const basePath = basePathFromEnv();
  if (!basePath || origin.endsWith(basePath)) return origin;
  return `${origin}${basePath}`;
}

export const siteUrl = new URL(`${getSiteUrl()}/`);

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") return `${base}/`;
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  const pathname = withSlash.split("#")[0].split("?")[0];
  const isFile = /\.[a-z0-9]+$/i.test(pathname);
  if (isFile || withSlash.includes("#") || withSlash.includes("?")) {
    return `${base}${withSlash}`;
  }
  return withSlash.endsWith("/")
    ? `${base}${withSlash}`
    : `${base}${withSlash}/`;
}
