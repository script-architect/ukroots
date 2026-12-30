import Hub, { tourItem } from "@/components/story/Hubs";
import { Head, Section } from "@/components/story/Blocks";
import { Flow } from "@/components/story/Diagrams";
import { inSection } from "@/lib/content";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Organic Farm Stay in Mussoorie",
  description: "Walk the orchard, permaculture farm and herbal garden at Ukroots, an organic farm stay in Motidhar village near Mussoorie.",
  path: "/organic-farm", og: "organic-farm",
  keywords: ["organic farm stay Mussoorie", "farm stay Uttarakhand", "permaculture farm Himalayas"],
});

export default function Page() {
  return (
    <Hub
      hero={{ image: "/images/pages/organic-farming-1200-x-797-wallpaper-r1pyz4031ljwd9ej-1.jpg", video: "hill-village", trail: [{ label: "Home", href: "/" }, { label: "Organic Farm", href: "/organic-farm" }], title: "From soil to plate", tag: "An orchard, a permaculture farm and a herbal garden feed the kitchen and the therapies.", facts: ["Seasonal fruit", "Food forest", "Medicinal herbs"] }}
      title="Three gardens to walk through" items={inSection("Organic Farm").map(tourItem)} about="the organic farm" ctaTitle="Come and pick something" listName="Ukroots organic farm"
    >
      <Section id="farm-to-plate" tone="alt"><Head title="Farm, kitchen, plate" /><Flow /></Section>
    </Hub>
  );
}
