import HeroSection from "@/components/heroSection/heroSection";
import WeeklyPortion from "@/components/weekly-portion/WeeklyPortion";
import { getHomePageData, HomePageData } from "@/lib/homeData";

export const dynamic = "force-dynamic";

const emptyHomeData: HomePageData = {
  post: null,
  liveMatch: null,
  notice: null,
  sections: [],
};

export default async function HomePage() {
  let data = emptyHomeData;

  try {
    data = await getHomePageData();
  } catch (error) {
    console.error("Failed to load homepage data", error);
  }

  return (
    <div className="space-y-12 sm:space-y-16">
      <HeroSection
        post={data.post}
        liveMatch={data.liveMatch}
        notice={data.notice}
      />
      <WeeklyPortion sections={data.sections} />
    </div>
  );
}
