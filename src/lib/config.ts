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
} as const;
