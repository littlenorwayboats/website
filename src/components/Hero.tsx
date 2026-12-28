"use client";

import { useRef, useState, type ReactNode } from "react";
import { bookingHref } from "@/lib/nav";
import { withBasePath } from "@/lib/paths";
import { LaunchBanner } from "./LaunchBanner";
import { HeroParallax } from "./HeroParallax";
import { OptimizedImage } from "./OptimizedImage";
import { useHeroVideo } from "./useHeroVideo";

const PORTRAIT_PHONE = "(max-width: 767px) and (orientation: portrait)";

/** First match wins: portrait crops for phones, then AV1 before the larger H.264. */
const HERO_VIDEO_SOURCES = [
  {
    src: "/videos/hero-portrait.av1.mp4",
    type: 'video/mp4; codecs="av01.0.08M.08"',
    media: PORTRAIT_PHONE,
  },
  {
    src: "/videos/hero-portrait.h264.mp4",
    type: "video/mp4",
    media: PORTRAIT_PHONE,
  },
  {
    src: "/videos/hero-landscape.av1.mp4",
    type: 'video/mp4; codecs="av01.0.08M.08"',
  },
  { src: "/videos/hero-landscape.h264.mp4", type: "video/mp4" },
];

/** Opening frame of the video, so playback starts without a visible jump. */
function HeroPoster({ decorative = false }: { decorative?: boolean }) {
  return (
    <OptimizedImage
      src="/images/hero-poster.jpg"
      alt={
        decorative
          ? ""
          : "Viking-themed electric boat with a red canopy cruising Liberty Bay in Poulsbo"
      }
      fill
      priority
      className="object-cover object-[center_42%]"
      // Drawn width: a 16:9 frame covering a layer 136% of the hero's height.
      sizes="max(100vw, 242vh)"
    />
  );
}

export function Hero({ action }: { action?: ReactNode }) {
  const underlayRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [playing, setPlaying] = useState(false);

  useHeroVideo(videoRef, canvasRef);

  const mediaClassName = `absolute inset-0 h-full w-full object-cover object-[center_42%] transition-opacity duration-500 ${
    playing ? "opacity-100" : "opacity-0"
  }`;

  return (
    <div className="hero-screen relative">
      <LaunchBanner />
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="absolute inset-0 overflow-hidden [transform:translateZ(0)]">
          <div ref={underlayRef} className="hero-image-layer will-change-transform">
            <HeroPoster decorative />
            <canvas ref={canvasRef} className={mediaClassName} />
          </div>
        </div>
        <div className="hero-veil absolute inset-0" />
      </div>
      <section
        id="home"
        aria-labelledby="hero-heading"
        className="hero-wave relative z-10 min-h-[inherit] overflow-hidden"
      >
        <HeroParallax
          underlayRef={underlayRef}
          className="hero-legible w-full min-w-0 max-w-full overflow-hidden text-center md:w-[54%] md:pr-6 lg:w-[48%]"
          image={
            <>
              <HeroPoster />
              <video
                ref={videoRef}
                muted
                loop
                playsInline
                preload="none"
                disablePictureInPicture
                aria-hidden="true"
                onPlaying={() => setPlaying(true)}
                className={mediaClassName}
              >
                {HERO_VIDEO_SOURCES.map(({ src, type, media }) => (
                  <source key={src} src={withBasePath(src)} type={type} media={media} />
                ))}
              </video>
            </>
          }
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- static export serves SVGs as-is */}
          <img
            src={withBasePath("/images/primary-icon-without-text-cream.svg")}
            alt=""
            aria-hidden="true"
            width={489}
            height={356}
            decoding="async"
            className="hero-icon mx-auto mt-16 mb-4 block h-auto w-28 sm:mt-20 sm:w-36"
          />
          <h1
            id="hero-heading"
            className="w-full max-w-full font-hero text-[clamp(1.85rem,5.6vw,3.65rem)] leading-[1.18] font-semibold tracking-[0.06em] text-balance text-gold-bright sm:tracking-[0.08em]"
          >
            <span className="block sm:inline">Electric Boat Rentals</span>{" "}
            <span className="block sm:inline">in Poulsbo, WA</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[24rem] text-lg leading-7 text-balance text-parchment">
          Rent your own Viking-themed electric Duffy boat from the Port of Poulsbo. Hourly self-captained rentals for up to 10 guests.{" "}
            <a
              href={withBasePath("/faq#no-experience")}
              className="text-gold-bright"
            >
              No experience required.
            </a>
          </p>
          <div className="mt-7">
            {action ?? (
              <a
                href={withBasePath(bookingHref)}
                className="neon-btn inline-flex rounded-sm px-7 py-2.5 text-sm"
              >
                Book Your Odyssey
              </a>
            )}
          </div>
        </HeroParallax>
      </section>
    </div>
  );
}
