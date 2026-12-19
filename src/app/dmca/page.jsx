import Link from "next/link";
import { SITE_NAME, SITE_URL, ORG_CONTACT_EMAIL } from "@/utils/siteConfig";
import { buildBreadcrumbJsonLd, serializeJsonLd } from "@/utils/structuredData";

export const metadata = {
  title: "DMCA & Copyright Policy",
  description: `${SITE_NAME} is a music search engine using open source APIs. Read our copyright and takedown policy.`,
  alternates: { canonical: `${SITE_URL}/dmca` },
  robots: { index: true, follow: true },
};

export default function DmcaPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    ...buildBreadcrumbJsonLd([
      { name: "Home", url: SITE_URL },
      { name: "Copyright policy", url: `${SITE_URL}/dmca` },
    ]),
  };

  return (
    <main className="nox-dmca-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }} />
      <span className="nox-dmca-kicker">NOXPLAYER / TRANSPARENCY</span>
      <h1>Copyright &amp;<br />content policy<span style={{ color: "var(--nox-accent)" }}>.</span></h1>
      <p className="nox-dmca-intro">
        We respect the work of artists, labels and rights holders. This page explains how content is indexed and how to contact us about a copyright concern.
      </p>
      <div className="nox-dmca-rule" />
      <h2>How NOXPLAYER works</h2>
      <p>{SITE_NAME} is a music discovery and search interface that uses third-party open APIs. We do not upload or host audio files on our own servers. Media availability and delivery are handled by the relevant third-party services.</p>
      <h2>Submit a copyright notice</h2>
      <p>If you are a rights holder or an authorised representative and believe that material surfaced through NOXPLAYER infringes your rights, contact us with enough information to identify the material and review your request.</p>
      <div className="nox-dmca-callout">
        <span className="nox-dmca-kicker">CONTACT</span>
        <p>Send your notice to <a href={`mailto:${ORG_CONTACT_EMAIL}`}>{ORG_CONTACT_EMAIL}</a>.</p>
      </div>
      <h2>Information to include</h2>
      <ul>
        <li>Your name and contact information, including a working email address.</li>
        <li>Identification of the copyrighted work you believe is affected.</li>
        <li>The exact URL or search result details that help us locate the material.</li>
        <li>A clear explanation of your relationship to the rights holder and why you believe the use is unauthorised.</li>
        <li>A statement that the information in your notice is accurate and that you are authorised to submit it.</li>
        <li>Your physical or electronic signature.</li>
      </ul>
      <h2>Review and response</h2>
      <p>We will review complete notices and take appropriate action where material is within our control. Because audio is supplied by third-party services, some requests may need to be directed to the service that hosts or provides the media.</p>
      <div className="nox-dmca-rule" />
      <p>For general questions, return to <Link href="/">NOXPLAYER</Link>.</p>
    </main>
  );
}
