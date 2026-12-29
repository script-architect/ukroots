import HomeView from "@/components/HomeView";
import { homeContent } from "@/data/homeContent";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: homeContent.meta.title,
  description: homeContent.meta.description,
  path: "/",
  absolute: true,
  keywords: ["yoga retreat Mussoorie", "Panchakarma Mussoorie", "luxury cottages Mussoorie", "Motidhar"],
});

export default function HomePage() {
  return <HomeView content={homeContent} />;
}
