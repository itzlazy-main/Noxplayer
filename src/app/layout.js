import Navbar from "@/components/Navbar";
import "./globals.css";
import MusicPlayer from "@/components/MusicPlayer";
import Providers from "@/redux/Providers";
import TopProgressBar from "@/components/topProgressBar/TopProgressBar";
import SongsHistory from "@/components/SongsHistory";
import { Toaster } from "react-hot-toast";
import AuthProvider from "./AuthProvider";
import AnalyticsScripts from "@/components/AnalyticsScripts";
import { serializeJsonLd } from "@/utils/structuredData";
import { Manrope, Space_Grotesk } from "next/font/google";
import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  OG_IMAGE,
  TWITTER_HANDLE,
  absoluteUrl,
} from "@/utils/siteConfig";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });

const googleSiteVerification =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION ||
  "xKWFwcLg7uqtQGOTNIKraZ8uxuWF9Jxa_By43QL3678";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  generator: "Next.js",
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "music",
  classification: "Music Streaming",
  referrer: "origin-when-cross-origin",
  verification: googleSiteVerification
    ? { google: googleSiteVerification }
    : undefined,
  // Versioned NOXPLAYER icons keep browser and PWA branding in sync.
  icons: {
    icon: [{ url: "/icon.svg?v=christmas-2026", type: "image/svg+xml", sizes: "any" }, { url: "/favicon.svg?v=christmas-2026", type: "image/svg+xml" }],
    shortcut: [{ url: "/favicon.svg?v=christmas-2026", type: "image/svg+xml" }],
  },
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    site: TWITTER_HANDLE,
    creator: TWITTER_HANDLE,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": SITE_NAME,
    "mobile-web-app-capable": "yes",
    "msapplication-TileColor": "#000000",
    "msapplication-TileImage": "/icon-256x256.png",
    "theme-color": "#000000",
  },
};

export const viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: ["LAZYNOX", "LAZYNOX Music"],
      description: DEFAULT_DESCRIPTION,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#organization` },
      potentialAction: [
        {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/search/{search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      legalName: "LAZYNOX MUSIC",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        "@id": `${SITE_URL}/#logo`,
        url: absoluteUrl(OG_IMAGE),
        width: 512,
        height: 512,
        caption: SITE_NAME,
      },
      image: { "@id": `${SITE_URL}/#logo` },
      foundingDate: "2023",
      slogan: SITE_TAGLINE,
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#webapp`,
      name: SITE_NAME,
      alternateName: "LAZYNOX MUSIC",
      description: DEFAULT_DESCRIPTION,
      url: SITE_URL,
      applicationCategory: "MusicApplication",
      applicationSubCategory: "Music Streaming",
      operatingSystem: "Web, Android, iOS, Windows, macOS, Linux",
      browserRequirements: "Requires JavaScript and a modern browser.",
      isAccessibleForFree: true,
      inLanguage: ["en", "hi", "pa", "ta", "te"],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      featureList: [
        "Free unlimited music streaming",
        "Custom playlist creation",
        "Favorite songs library",
        "Lyrics and album art",
        "Artist and album browsing",
        "Multi-language music (Hindi, English, Punjabi, Tamil, Telugu)",
        "Offline ready PWA",
        "Ad-free open-source web player",
      ],
      screenshot: absoluteUrl(OG_IMAGE),
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: `try { var noxTheme = localStorage.getItem("nox-theme") === "light" ? "light" : "dark"; document.documentElement.dataset.theme = noxTheme; document.documentElement.style.colorScheme = noxTheme; } catch (_) { document.documentElement.dataset.theme = "dark"; document.documentElement.style.colorScheme = "dark"; }` }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
        />
      </head>
      <body className={`${manrope.variable} ${spaceGrotesk.variable} nox-app-body`}>
        <AnalyticsScripts />
        <Providers>
          <AuthProvider>
            <TopProgressBar />
            <SongsHistory />
            <Navbar />
            <Toaster />
            {children}
            <div className="h-20"></div>
            <div className="fixed bottom-0 left-0 right-0 flex backdrop-blur-lg rounded-t-3 z-50">
              <MusicPlayer />
            </div>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
