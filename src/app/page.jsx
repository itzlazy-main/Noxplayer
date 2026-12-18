import HomeClient from "./HomeClient";
import { homePageData } from "@/services/dataAPI";
import { SITE_URL } from "@/utils/siteConfig";
import { slimHomePageData } from "@/utils/catalogLinks";

export const revalidate = 3600;

export const metadata = {
  alternates: {
    canonical: SITE_URL,
  },
};


export default async function Home() {
  const initialData = await homePageData(["english"]);

  const slimInitialData = slimHomePageData(initialData);

  return (
    <div>
      <HomeClient initialData={slimInitialData} />
    </div>
  );
}
