import HomeClient from "./HomeClient";
import { homePageData } from "@/services/dataAPI";
import { SITE_NAME, SITE_URL } from "@/utils/siteConfig";
import { slimHomePageData } from "@/utils/catalogLinks";

export const revalidate = 3600;

export const metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};

import Link from "next/link";

export default async function Home() {
  const initialData = await homePageData(["english"]);

  const slimInitialData = slimHomePageData(initialData);

  return (
    <div>
      <HomeClient initialData={slimInitialData} />
      <footer className="nox-home-footer"><span>NOXPLAYER <i>—</i> Music for the in-between.</span><nav aria-label="Legal"><Link href="/about">About</Link><Link href="/dmca">Content policy</Link></nav></footer>
    </div>
  );
}
