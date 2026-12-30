"use client";

import { useEffect, useRef, useState } from "react";
import longshipMarker from "@/assets/longship-marker.webp";
import { publicConfig } from "@/lib/config";
import {
  DOCK_COORDINATES,
  DOCK_MAP_URL,
  SITE_AREA,
  SITE_NAME,
} from "@/lib/site";

// Palette tokens matching tailwind.config.ts
const PALETTE = {
  norse700: "#3a4e5c",
  norse950: "#1c2832",
  rust: "#9a5234",
  iron: "#6a6560",
} as const;

const [dockLat, dockLng] = DOCK_COORDINATES.split(",").map(Number);
const DOCK_POSITION = { lat: dockLat, lng: dockLng };

const MARKER_ICON = {
  // Exported at 4x from longship-marker.svg, which is 95 KB: too heavy for an icon this small.
  url: longshipMarker.src,
  // Above 54px tall it covers the Brass Kraken label, the landmark we point people to.
  width: 33,
  height: 40,
  // Bottom of the keel, which points at the dock.
  anchorX: 16,
  anchorY: 40,
} as const;

interface MapTypeStyle {
  featureType?: string;
  elementType?: string;
  stylers?: Array<Record<string, string | number>>;
}

const DOCK_MAP_STYLES: MapTypeStyle[] = [
  {
    elementType: "geometry",
    stylers: [
      { hue: "#ff4400" },
      { saturation: -68 },
      { lightness: -4 },
      { gamma: 0.72 },
    ],
  },
  {
    featureType: "road",
    elementType: "labels.icon",
  },
  {
    featureType: "landscape.man_made",
    elementType: "geometry",
    stylers: [{ hue: "#0077ff" }, { gamma: 3.1 }],
  },
  {
    featureType: "water",
    stylers: [{ hue: "#00ccff" }, { gamma: 0.44 }, { saturation: -33 }],
  },
  {
    featureType: "poi.park",
    stylers: [{ hue: "#44ff00" }, { saturation: -23 }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [
      { hue: "#007fff" },
      { gamma: 0.77 },
      { saturation: 65 },
      { lightness: 99 },
    ],
  },
  {
    featureType: "water",
    elementType: "labels.text.stroke",
    stylers: [
      { gamma: 0.11 },
      { weight: 5.6 },
      { saturation: 99 },
      { hue: "#0091ff" },
      { lightness: -86 },
    ],
  },
  {
    featureType: "transit.line",
    elementType: "geometry",
    stylers: [
      { lightness: -48 },
      { hue: "#ff5e00" },
      { gamma: 1.2 },
      { saturation: -23 },
    ],
  },
  {
    featureType: "transit",
    elementType: "labels.text.stroke",
    stylers: [
      { saturation: -64 },
      { hue: "#ff9100" },
      { lightness: 16 },
      { gamma: 0.47 },
      { weight: 2.7 },
    ],
  },
];

interface GoogleMapsPoint {
  x: number;
  y: number;
}

interface GoogleMapsSize {
  width: number;
  height: number;
}

interface GoogleMapInstance {
  setCenter?: (latLng: { lat: number; lng: number }) => void;
}

interface GoogleMarkerInstance {
  addListener: (eventName: string, handler: () => void) => { remove: () => void };
  setMap: (map: GoogleMapInstance | null) => void;
}

interface GoogleInfoWindowInstance {
  open: (options: {
    anchor: GoogleMarkerInstance;
    map: GoogleMapInstance;
  }) => void;
  close: () => void;
}

interface MapsLibrary {
  Map: new (
    mapDiv: HTMLElement,
    opts: {
      center: { lat: number; lng: number };
      zoom: number;
      styles: MapTypeStyle[];
      backgroundColor: string;
      mapTypeControl: boolean;
      streetViewControl: boolean;
      fullscreenControl: boolean;
      zoomControl: boolean;
      cameraControl: boolean;
    },
  ) => GoogleMapInstance;
  InfoWindow: new (opts: { content: HTMLElement }) => GoogleInfoWindowInstance;
}

interface CoreLibrary {
  Point: new (x: number, y: number) => GoogleMapsPoint;
  Size: new (width: number, height: number) => GoogleMapsSize;
}

type MarkerConstructor = new (opts: {
  position: { lat: number; lng: number };
  map: GoogleMapInstance;
  title: string;
  icon: {
    url: string;
    scaledSize: GoogleMapsSize;
    anchor: GoogleMapsPoint;
  };
}) => GoogleMarkerInstance;

interface MarkerLibrary {
  Marker?: MarkerConstructor;
}

interface GoogleMapsApi {
  importLibrary: {
    (name: "maps"): Promise<MapsLibrary>;
    (name: "core"): Promise<CoreLibrary>;
    (name: "marker"): Promise<MarkerLibrary>;
  };
  Marker?: MarkerConstructor;
  Point?: CoreLibrary["Point"];
  Size?: CoreLibrary["Size"];
}

type WindowWithGoogleMaps = Window & {
  google?: { maps?: GoogleMapsApi };
  gm_authFailure?: () => void;
  __littleNorwayGoogleMapsReady?: () => void;
};

const CALLBACK_NAME = "__littleNorwayGoogleMapsReady";
const SCRIPT_ID = "little-norway-google-maps";

let mapsLoadPromise: Promise<GoogleMapsApi> | null = null;
const authFailureListeners = new Set<() => void>();

function loadGoogleMapsApi(apiKey: string): Promise<GoogleMapsApi> {
  const win = window as WindowWithGoogleMaps;

  if (win.google?.maps?.importLibrary) {
    return Promise.resolve(win.google.maps);
  }

  if (mapsLoadPromise) {
    return mapsLoadPromise;
  }

  mapsLoadPromise = new Promise<GoogleMapsApi>((resolve, reject) => {
    const existingScript = document.getElementById(SCRIPT_ID);

    win[CALLBACK_NAME] = () => {
      delete win[CALLBACK_NAME];
      if (win.google?.maps?.importLibrary) {
        resolve(win.google.maps);
      } else {
        mapsLoadPromise = null;
        reject(new Error("Google Maps API loaded without importLibrary"));
      }
    };

    const previousAuthFailure = win.gm_authFailure;
    win.gm_authFailure = () => {
      previousAuthFailure?.();
      authFailureListeners.forEach((listener) => listener());
    };

    if (existingScript) {
      return;
    }

    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.defer = true;
    // The key is limited by referrer, so the origin has to be sent.
    script.referrerPolicy = "strict-origin-when-cross-origin";
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey,
    )}&v=weekly&loading=async&callback=${CALLBACK_NAME}`;
    script.onerror = () => {
      delete win[CALLBACK_NAME];
      mapsLoadPromise = null;
      script.remove();
      reject(new Error("Failed to load Google Maps JavaScript API"));
    };

    document.head.appendChild(script);
  });

  return mapsLoadPromise;
}

function buildInfoWindowContent(): HTMLElement {
  const wrapper = document.createElement("div");
  wrapper.style.fontFamily =
    "var(--font-alegreya-sans), ui-sans-serif, system-ui, sans-serif";
  wrapper.style.color = PALETTE.norse950;
  wrapper.style.padding = "2px 4px";
  wrapper.style.maxWidth = "210px";

  const title = document.createElement("strong");
  title.textContent = SITE_NAME;
  title.style.display = "block";
  title.style.fontSize = "14px";
  title.style.fontWeight = "700";
  title.style.color = PALETTE.norse950;

  const address = document.createElement("span");
  address.textContent = SITE_AREA;
  address.style.display = "block";
  address.style.marginTop = "2px";
  address.style.fontSize = "12px";
  address.style.color = PALETTE.iron;

  const link = document.createElement("a");
  link.href = DOCK_MAP_URL;
  link.target = "_blank";
  link.rel = "noreferrer noopener";
  link.textContent = "Open in Google Maps";
  link.style.display = "inline-block";
  link.style.marginTop = "6px";
  link.style.fontSize = "12px";
  link.style.fontWeight = "600";
  link.style.color = PALETTE.rust;
  link.style.textDecoration = "underline";
  link.style.textUnderlineOffset = "3px";

  wrapper.append(title, address, link);
  return wrapper;
}

const mapsApiKey =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || publicConfig.googleMapsApiKey;

export function DockMap() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [status, setStatus] = useState<"idle" | "ready" | "error">(
    mapsApiKey ? "idle" : "error",
  );

  useEffect(() => {
    if (!mapsApiKey) return;
    const node = wrapperRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad || !mapsApiKey) return;

    let cancelled = false;
    let marker: GoogleMarkerInstance | null = null;
    let clickListener: { remove: () => void } | null = null;
    let infoWindow: GoogleInfoWindowInstance | null = null;

    const handleAuthFailure = () => {
      if (!cancelled) {
        setStatus("error");
      }
    };
    authFailureListeners.add(handleAuthFailure);

    loadGoogleMapsApi(mapsApiKey)
      .then(async (mapsApi) => {
        if (cancelled) return;

        const [mapsLib, coreLib, markerLib] = await Promise.all([
          mapsApi.importLibrary("maps"),
          mapsApi.importLibrary("core"),
          mapsApi.importLibrary("marker"),
        ]);

        const container = mapContainerRef.current;
        if (cancelled || !container) return;

        const map = new mapsLib.Map(container, {
          center: DOCK_POSITION,
          zoom: 17,
          styles: DOCK_MAP_STYLES,
          backgroundColor: PALETTE.norse700,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
          zoomControl: true,
          cameraControl: false,
        });

        const MarkerCtor = markerLib.Marker ?? mapsApi.Marker;
        const SizeCtor = coreLib.Size ?? mapsApi.Size;
        const PointCtor = coreLib.Point ?? mapsApi.Point;

        if (MarkerCtor && SizeCtor && PointCtor) {
          marker = new MarkerCtor({
            position: DOCK_POSITION,
            map,
            title: `${SITE_NAME} — Port of Poulsbo, D Dock`,
            icon: {
              url: MARKER_ICON.url,
              scaledSize: new SizeCtor(MARKER_ICON.width, MARKER_ICON.height),
              anchor: new PointCtor(MARKER_ICON.anchorX, MARKER_ICON.anchorY),
            },
          });

          infoWindow = new mapsLib.InfoWindow({
            content: buildInfoWindowContent(),
          });

          clickListener = marker.addListener("click", () => {
            if (marker && infoWindow) {
              infoWindow.open({ anchor: marker, map });
            }
          });
        }

        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) {
          setStatus("error");
        }
      });

    return () => {
      cancelled = true;
      authFailureListeners.delete(handleAuthFailure);
      clickListener?.remove();
      infoWindow?.close();
      marker?.setMap(null);
    };
  }, [shouldLoad]);

  return (
    <div
      ref={wrapperRef}
      // Same proportions as the marina map image (1382x840) so the two match in height when
      // stacked; from md up they sit side by side and this stretches to the image's height.
      className="relative aspect-[1382/840] overflow-hidden rounded-xl border border-iron/35 bg-norse-700 md:aspect-auto"
    >
      <div
        ref={mapContainerRef}
        role="region"
        aria-label="Google map of our dock at the Port of Poulsbo"
        className="h-full w-full"
      />
      {status === "idle" && (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center bg-parchment/85 text-sm text-iron"
          aria-live="polite"
        >
          Loading map&hellip;
        </div>
      )}
      {status === "error" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-parchment p-6 text-center">
          <p className="font-hero text-base font-semibold text-norse-950">
            {SITE_NAME}
          </p>
          <p className="text-sm text-iron">{SITE_AREA}</p>
          <a
            className="text-sm font-semibold text-rust underline underline-offset-4 hover:text-rust-dim"
            href={DOCK_MAP_URL}
            target="_blank"
            rel="noreferrer noopener"
          >
            Open in Google Maps
          </a>
        </div>
      )}
    </div>
  );
}
