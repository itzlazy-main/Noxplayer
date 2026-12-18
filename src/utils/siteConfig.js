// Single source of truth for SEO + metadata.
// Forks/clones should override NEXT_PUBLIC_SITE_URL in their own environment.

const rawSiteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://hayasaka.8man.in"
).replace(/\/+$/, "");

export const SITE_URL = rawSiteUrl.startsWith("http")
  ? rawSiteUrl
  : `https://${rawSiteUrl}`;

export const SITE_HOST = (() => {
  try {
    return new URL(SITE_URL).host;
  } catch {
    return "hayasaka.8man.in";
  }
})();

export const SITE_NAME = "LAZYNOX MUSIC";
export const SITE_BRAND = "LAZYNOX MUSIC";
export const SITE_TAGLINE = "Your sound. Your space.";
export const GITHUB_URL = "https://github.com/itzlazy-main/Noxplayer";

export const DEFAULT_TITLE = `${SITE_NAME} — ${SITE_TAGLINE}`;
export const DEFAULT_DESCRIPTION =
  "LAZYNOX MUSIC is your space to discover songs, explore artists and albums, and build playlists around every mood.";

export const DEFAULT_KEYWORDS = [
  "lazynox music",
  "lazynox",
  "music streaming",
  "open source music streaming",
  "music streaming web app",
  "online music player",
  "listen songs online",
  "hindi songs",
  "bollywood songs",
  "punjabi songs",
  "english songs",
  "tamil songs",
  "telugu songs",
  "trending songs",
  "music playlists",
];

export const OG_IMAGE = "/icon-512x512.png";
export const TWITTER_HANDLE = "";

export const ORG_CONTACT_EMAIL = "fryingpanuu@gmail.com";

export const absoluteUrl = (path = "/") =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
