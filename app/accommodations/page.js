import Hub, { tourItem } from "@/components/story/Hubs";
import { Head, Section } from "@/components/story/Blocks";
import { Units } from "@/components/story/Diagrams";
import { inSection } from "@/lib/content";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Cottages, Villas & Luxury Stays in Mussoorie",
  description: "Stay at Ukroots near Mussoorie: a private villa, boutique luxury rooms and a glass-front A-frame cottage in quiet Motidhar village.",
  path: "/accommodations", og: "accommodations",
  keywords: ["cottages in Mussoorie", "luxury stay Mussoorie", "A-frame cottage Uttarakhand", "villa in Mussoorie"],
});

export default function Page() {
  return (
    <Hub
      hero={{ image: "/images/accommodation/village-cottages.jpg", trail: [{ label: "Home", href: "/" }, { label: "Accommodation", href: "/accommodations" }], title: "Cottages, villas and suites", tag: "Designed to feel like a mountain home, not a city hotel planted in the hills.", facts: ["Stone, timber and clay", "Fireside evenings", "Valley-facing balconies"] }}
      title="Three ways to wake up here" items={inSection("Accommodation").map(tourItem)} about="accommodation" ctaTitle="Is it free on your dates?" listName="Accommodation at Ukroots"
    >
      <Section id="compare" tone="alt"><Head title="Compare every stay" /><Units /></Section>
    </Hub>
  );
}
