import Link from "next/link";
import { FooterLinks } from "./FooterLinks";
import { Logo } from "./Logo";
import { Wordmark } from "./Wordmark";
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  SITE_AREA,
  YOUTUBE_URL,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="w-full min-w-0 bg-norse-950 texture-noise">
      <div className="gradient-band w-full" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="inline-flex flex-col items-start gap-2 rounded-sm">
            <Logo className="h-28 w-28" />
            <Wordmark className="h-auto w-30 text-gold" labelled={false} />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-mist">
            Quiet longship rentals for harbor cruises, sunsets, and small crews.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-bold tracking-section text-gold uppercase">
            Address
          </h2>
          <address className="mt-3 not-italic text-sm text-parchment">
            {SITE_AREA}
            <br />
            Exact dock directions arrive with your booking confirmation.
            <br />
            <a
              className="mt-2 inline-block hover:text-rust"
              href={INSTAGRAM_URL}
              rel="noreferrer noopener"
            >
              Instagram @littlenorwayboats
            </a>
            <br />
            <a
              className="mt-2 inline-block hover:text-rust"
              href={FACEBOOK_URL}
              rel="noreferrer noopener"
            >
              Facebook
            </a>
          </address>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-bold tracking-section text-gold uppercase">
            Links
          </h2>
          <FooterLinks />
        </nav>
        <div>
          <h2 className="text-sm font-bold tracking-section text-gold uppercase">
            Social
          </h2>
          <ul className="mt-3 flex gap-3">
            <li>
              <a
                className="inline-flex size-10 items-center justify-center rounded-full border border-parchment/70 text-parchment hover:border-rust hover:text-rust"
                href={INSTAGRAM_URL}
                rel="noreferrer noopener"
              >
                <span className="sr-only">Instagram</span>
                <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 4.5A4.5 4.5 0 1 0 16.5 12 4.5 4.5 0 0 0 12 7.5zm0 2A2.5 2.5 0 1 1 9.5 12 2.5 2.5 0 0 1 12 9.5zM17.2 6.8a1 1 0 1 0 1 1 1 1 0 0 0-1-1z"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="inline-flex size-10 items-center justify-center rounded-full border border-parchment/70 text-parchment hover:border-rust hover:text-rust"
                href={FACEBOOK_URL}
                rel="noreferrer noopener"
              >
                <span className="sr-only">Facebook</span>
                <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                  />
                </svg>
              </a>
            </li>
            <li>
              <a
                className="inline-flex size-10 items-center justify-center rounded-full border border-parchment/70 text-parchment hover:border-rust hover:text-rust"
                href={YOUTUBE_URL}
                rel="noreferrer noopener"
              >
                <span className="sr-only">YouTube</span>
                <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
                  <path
                    fill="currentColor"
                    d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.8 15.5v-7l6.2 3.5-6.2 3.5z"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
