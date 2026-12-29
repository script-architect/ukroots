import Hub, { tourItem } from "@/components/story/Hubs";
import { getPage } from "@/lib/content";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Resort Facilities: Pool, Sauna, Gym & Dining",
  description: "Facilities at Ukroots, Mussoorie: indoor and outdoor pools, jacuzzi with sauna, gym, library, organic dining and an Ayurvedic kitchen.",
  path: "/facilities", og: "facilities",
  keywords: ["resort with pool in Mussoorie", "jacuzzi and sauna Mussoorie", "resort facilities Mussoorie"],
});

const GROUPS = [
  ["Warm water, open sky", ["outdoor-pool-with-jacuzzi", "jacuzzi-with-sauna", "indoor-pool-with-temperature-control", "swimming-pool"]],
  ["Good food", ["ukroots-restaurant-ayurvedic-kitchen", "dining"]],
  ["Move, read, plan", ["ukroots-gym", "ukroots-library", "ukroots-packages"]],
];

export default function Page() {
  return (
    <Hub
      hero={{ image: "/images/home/luxury-banner.jpg", trail: [{ label: "Home", href: "/" }, { label: "Facilities", href: "/facilities" }], title: "Everything you need to slow down", tag: "Pools, sauna, gym, library and an Ayurvedic kitchen, all within the retreat.", facts: ["Heated indoor pool", "Sauna and jacuzzi", "Ayurvedic kitchen"] }}
      groups={GROUPS.map(([name, slugs]) => [name, slugs.map((s) => tourItem(getPage(s)))])} about="your facilities" listName="Facilities at Ukroots"
    />
  );
}
