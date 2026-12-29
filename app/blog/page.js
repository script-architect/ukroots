import Hub, { tourItem } from "@/components/story/Hubs";
import { AreaMap } from "@/components/story/Diagrams";
import { allBlogs } from "@/lib/content";
import { meta } from "@/lib/seo";

const description = "Travel stories and local guides from Ukroots: Mussoorie, Kanatal, Tehri Lake, Surkanda Devi, Dehradun and village life in Garhwal.";
export const metadata = meta({
  title: "Mussoorie Travel Guide & Journal", description, path: "/blog", og: "blog",
  keywords: ["places to visit near Mussoorie", "Mussoorie travel guide", "Kanatal", "Tehri Lake", "Surkanda Devi Temple"],
});

const GROUPS = [
  ["Around Ukroots and Tehri", ["tehri-dam", "surkanda", "kanatal", "dobra-chanti", "chandrabadni", "water-sports", "mussoorie-the"]],
  ["Down in Dehradun", ["forest-research", "buddha-temple", "ima-dehradun"]],
  ["On wellness", ["hydrotherapy"]],
];

export default function Page() {
  const all = allBlogs();
  return (
    <Hub
      hero={{ image: "/images/blogs/Evening_at_Mussoorie.jpg", video: "pine-ridge", trail: [{ label: "Home", href: "/" }, { label: "Journal", href: "/blog" }], title: "Stories from the hills", tag: "Village life, forest lore, hidden spots and local legends around Ukroots.", facts: ["Temples", "Lakes", "Hill towns"] }}
      groups={GROUPS.map(([name, keys]) => [name, keys.map((k) => tourItem(all.find((b) => b.slug.includes(k))))])} about="places to visit near Ukroots" ctaTitle="Stay among these hills" listName="Ukroots journal" lead={<AreaMap />} leadTitle="Pick a place on the map"
    />
  );
}
