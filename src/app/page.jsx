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
  let initialData = null;

  try {
    const response = await homePageData(["english"]);
    initialData = slimHomePageData(response);
  } catch (error) {
    // Keep the discovery route available when the upstream catalogue is down.
    console.error("Unable to load homepage catalogue:", error);
  }

  return (
    <div>
      <HomeClient initialData={initialData} />
    </div>
  );
}
