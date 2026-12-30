/**
 * Public site configuration. Safe to commit — no secrets belong here.
 *
 * Optional local overrides go in `.env.local` (gitignored). See `.env.example`.
 */
export const publicConfig = {
  siteUrl: "https://littlenorwayboats.com",
  /** Launch banner, FAQ launch note, and homepage mailing list. Set to false once open. */
  showLaunchNotices: true as boolean,
  /** Google Tag Manager container ID (override with NEXT_PUBLIC_GTM_ID). */
  gtmId: "GTM-TKTLX3WM",
  /**
   * Google Maps JavaScript API key (override with NEXT_PUBLIC_GOOGLE_MAPS_API_KEY).
   * Visible to every visitor by design; it is restricted to the live domain in
   * Google Cloud, so the map shows a fallback on localhost without an override.
   */
  googleMapsApiKey: "AIzaSyAFK5mhP5aFedhv8OAZTXsdblqA8j5_xWE",
} as const;
