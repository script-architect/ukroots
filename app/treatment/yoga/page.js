import TherapyView from "@/components/story/TherapyView";
import { getPage } from "@/lib/content";
import { meta } from "@/lib/seo";

const page = getPage("yoga");

export const metadata = meta({
  title: page.seoTitle, description: page.description, path: page.path, og: "yoga",
  keywords: ["yoga retreat Mussoorie", "yoga in Uttarakhand", "Himalayan yoga retreat", "yoga near Dehradun"],
});

export default function Page() {
  return <TherapyView page={page} />;
}
