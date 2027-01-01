import { HomeSection } from "@/lib/homeData";
import ArticleSection from "./ArticleSection";

export { dropdownsToSections } from "@/lib/sections";

const WeeklyPortion = ({ sections }: { sections: HomeSection[] }) => {
  if (sections.length === 0) {
    return (
      <p className="py-12 text-center text-sm text-muted-foreground">
        No stories loaded.
      </p>
    );
  }

  return (
    <div className="space-y-12 sm:space-y-16">
      {sections.map((section, index) => (
        <div key={section.heading} className={index > 0 ? "border-t border-border pt-10 sm:pt-16" : ""}>
          <ArticleSection
            heading={section.heading}
            articles={section.articles}
            showAllLink={section.showAllLink}
          />
        </div>
      ))}
    </div>
  );
};

export default WeeklyPortion;
