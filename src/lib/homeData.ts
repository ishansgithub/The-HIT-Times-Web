import dbConnect from "@/lib/dbConnect";
import { dropdownsToSections, HOME_SECTION_ORDER } from "@/lib/sections";
import MatchPost, { MatchPosts } from "@/models/Match";
import NoticeModel from "@/models/Notices";
import Post, { Posts } from "@/models/Post";

export type HomeNotice = {
  noticeTitle: string;
  noticeLink: string;
};

export type HomeSection = {
  heading: string;
  showAllLink: string;
  articles: Posts[];
};

export type HomePageData = {
  post: Posts | null;
  liveMatch: MatchPosts | null;
  notice: HomeNotice | null;
  sections: HomeSection[];
};

function serialize<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function hasHttpLink(article: { link?: string }) {
  return Boolean(article.link && article.link.startsWith("http"));
}

export async function getHomePageData(): Promise<HomePageData> {
  await dbConnect();

  const [featured, notices, latestMatch, sectionArticles] = await Promise.all([
    Post.findOne().sort({ updatedAt: -1 }).lean(),
    NoticeModel.find().lean(),
    MatchPost.findOne().sort({ is_live: -1, match_date: -1 }).lean(),
    Promise.all(
      HOME_SECTION_ORDER.map((dropdown) =>
        Post.find({ dropdown }).sort({ createdAt: -1 }).limit(3).lean()
      )
    ),
  ]);

  const noticeList = serialize(notices).reverse();
  const latestNotice = noticeList[0]
    ? {
        noticeTitle: noticeList[0].noticeTitle ?? "",
        noticeLink: noticeList[0].noticeLink ?? "",
      }
    : null;

  const match = latestMatch
    ? serialize(latestMatch as unknown as MatchPosts)
    : null;
  const liveMatch = match?.is_live ? match : null;

  const sections = HOME_SECTION_ORDER.map((dropdown, index) => ({
    heading: dropdownsToSections[dropdown],
    articles: serialize(sectionArticles[index] as unknown as Posts[]).filter(
      hasHttpLink
    ),
    showAllLink: `/posts/category/${dropdown}`,
  })).filter((section) => section.articles.length > 0);

  return {
    post: featured ? serialize(featured as unknown as Posts) : null,
    liveMatch,
    notice: latestNotice,
    sections,
  };
}
