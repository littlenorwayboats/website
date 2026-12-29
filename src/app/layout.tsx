import type { Metadata, Viewport } from "next";
import { Alegreya, Alegreya_Sans, Amatic_SC } from "next/font/google";
import { SkipLink } from "@/components/SkipLink";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Gtm } from "@/components/Gtm";
import { JsonLd } from "@/components/JsonLd";
import {
  OG_IMAGE,
  OPEN_GRAPH_DEFAULTS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  siteUrl,
} from "@/lib/site";
import { organizationJsonLd } from "@/lib/structured-data";
import "./globals.css";

const hero = Amatic_SC({
  subsets: ["latin"],
  weight: "700",
  display: "swap",
  variable: "--font-hero",
});

const alegreya = Alegreya({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-alegreya",
});

const alegreyaSans = Alegreya_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-alegreya-sans",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    ...OPEN_GRAPH_DEFAULTS,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${hero.variable} ${alegreya.variable} ${alegreyaSans.variable} h-full bg-norse-950`}
    >
      <body className="flex min-h-full min-w-0 flex-col bg-norse-950 font-alegreya text-lg font-normal text-parchment antialiased">
        <Gtm />
        <JsonLd data={organizationJsonLd()} />
        <SkipLink />
        <Header />
        <div className="header-offset flex min-w-0 w-full flex-1 flex-col overflow-x-clip">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
