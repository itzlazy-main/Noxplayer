"use client";

import { useEffect, useMemo, useState } from "react";

function hashText(value = "") {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) hash = (hash * 31 + value.charCodeAt(i)) | 0;
  return Math.abs(hash);
}

export function getArtworkUrl(item) {
  const images = Array.isArray(item?.image)
    ? item.image
    : item?.image
    ? [item.image]
    : [];
  const candidates = images
    .flatMap((entry) => [entry?.url, entry?.link, entry?.src, typeof entry === "string" ? entry : null])
    .filter((value) => typeof value === "string" && value.trim());
  return candidates[candidates.length - 1] || candidates[0] || "";
}

export function makeArtworkFallback(item, kind = "song") {
  const title = String(item?.name || item?.title || item?.label || (kind === "artist" ? "Artist" : kind === "album" ? "Album" : kind === "playlist" ? "Playlist" : "NOXPLAYER"))
    .replace(/&amp;/g, "&")
    .replace(/&#039;/g, "'");
  const artist = String(item?.subtitle || item?.artists?.primary?.[0]?.name || item?.artists?.[0]?.name || "NOXPLAYER");
  const seed = hashText(`${kind}:${item?.id || title}`);
  const hue = seed % 360;
  const hue2 = (hue + 48 + (seed % 70)) % 360;
  const shortTitle = title.length > 23 ? `${title.slice(0, 21)}…` : title;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="hsl(${hue} 28% 18%)"/><stop offset="1" stop-color="hsl(${hue2} 35% 7%)"/></linearGradient><radialGradient id="r"><stop stop-color="hsl(${hue2} 55% 52% / .65)"/><stop offset="1" stop-color="hsl(${hue2} 55% 20% / 0)"/></radialGradient></defs><rect width="600" height="600" fill="url(#g)"/><circle cx="470" cy="130" r="250" fill="url(#r)"/><circle cx="300" cy="300" r="178" fill="none" stroke="white" stroke-opacity=".13" stroke-width="2"/><circle cx="300" cy="300" r="132" fill="none" stroke="white" stroke-opacity=".12" stroke-width="2"/><path d="M0 470 Q160 390 300 470 T600 450 V600 H0Z" fill="white" fill-opacity=".035"/><text x="48" y="78" fill="#d9e7d8" font-family="Arial,sans-serif" font-size="19" letter-spacing="5">NOXPLAYER / ${kind.toUpperCase()}</text><text x="48" y="475" fill="#fff" font-family="Arial,sans-serif" font-size="36" font-weight="700">${shortTitle.replace(/[&<>"]/g, "")}</text><text x="50" y="515" fill="#d2d8d1" font-family="Arial,sans-serif" font-size="18">${artist.slice(0, 42).replace(/[&<>"]/g, "")}</text><text x="515" y="555" fill="#c5d9c5" font-family="Arial,sans-serif" font-size="44" text-anchor="middle">${kind === "album" ? "◉" : kind === "playlist" ? "▤" : kind === "artist" ? "✳" : "♫"}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export default function ArtworkImage({ item, kind = "song", alt, className = "", width, height, priority = false, forceFallback = false }) {
  const source = useMemo(() => getArtworkUrl(item), [item]);
  const fallback = useMemo(() => makeArtworkFallback(item, kind), [item, kind]);
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [source, forceFallback]);

  const src = forceFallback || failed || !source ? fallback : source;
  return (
    <img
      src={src}
      alt={alt || item?.name || item?.title || `${kind} artwork`}
      className={className}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => {
        if (!failed && !forceFallback) setFailed(true);
      }}
    />
  );
}
