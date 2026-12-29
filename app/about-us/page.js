import AboutView from "@/components/AboutView";
import JsonLd from "@/components/JsonLd";
import { aboutContent } from "@/data/aboutContent";
import { breadcrumbLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "About Us: Eco Retreat in Motidhar, Mussoorie",
  description: aboutContent.meta.description,
  path: "/about-us", og: "about-us",
  keywords: ["about Ukroots", "eco retreat Uttarakhand", "sustainable resort Mussoorie"],
});

export default function AboutPage() {
  return (
    <>
      <AboutView content={aboutContent} />
      <JsonLd data={breadcrumbLd([{ label: "Home", href: "/" }, { label: "About Us", href: "/about-us" }])} />
    </>
  );
}
