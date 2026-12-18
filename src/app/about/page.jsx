import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/utils/siteConfig";

export const metadata = {
  title: `About ${SITE_NAME}`,
  description: "A focused music space for discovery, listening and building your own collection.",
  alternates: { canonical: `${SITE_URL}/about` },
  robots: { index: true, follow: true },
};

const features = [
  ["01", "Discover", "Explore songs, albums, artists and playlists in one calm listening space."],
  ["02", "Make it yours", "Save favourites, create playlists and keep the music you return to close."],
  ["03", "Stay in the moment", "A persistent player, queue controls and a clean interface that keeps the focus on music."],
];

export default function AboutPage() {
  return (
    <main className="nox-about-page">
      <div className="nox-about-shell">
        <header className="nox-about-hero">
          <span className="nox-about-eyebrow">THE SPACE BETWEEN PLAY AND DISCOVERY</span>
          <div className="nox-about-symbol" aria-hidden="true">n.</div>
          <h1>Music, without<br /><em>the noise.</em></h1>
          <p>{SITE_NAME} is a listening space built around the simple things: finding music, keeping what you love, and pressing play.</p>
          <Link href="/" className="nox-about-cta">Start listening <span>↗</span></Link>
        </header>
        <section className="nox-about-features">
          <div className="nox-about-section-title"><span>WHAT MATTERS</span><h2>Made for your<br/>listening rhythm.</h2></div>
          <div className="nox-about-feature-list">
            {features.map(([number, title, description]) => (
              <article className="nox-about-feature" key={number}>
                <span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><b>↗</b>
              </article>
            ))}
          </div>
        </section>
        <footer className="nox-about-footer"><span>NOXPLAYER / MUSIC</span><Link href="/">Back to your music</Link></footer>
      </div>
    </main>
  );
}
