import { siteInfo, navigationItems } from "@/data/siteLayoutData";
import { SITE, waLink } from "@/lib/site";
import { getPage } from "@/lib/content";
import HeaderClient from "./HeaderClient";
import "./header.css";

// Preview photo for each menu link, taken from the page it opens.
const EXTRA = {
  "/treatment/yoga": "/images/treatment/ukroots_-Himalayan-Outdoor-Yoga.webp",
  "/meditation": "/images/home/everyday-ayurveda.webp",
  "/blog": "/images/blogs/Evening_at_Mussoorie.jpg",
  "/a-frame": "/images/pages/ukroots_A-Frame-Cottages.webp",
  "/ukroots-winterline": "/images/home/winterline-valley.webp",
  "/villa": "/images/home/luxury-stay.jpg",
  "/facilities": "/images/pages/ukroots_Indoor-Pool-with-Temperature-Control.webp",
  "/organic-farm": "/images/pages/ukroots_Harvest-of-fruit.webp",
  "/accommodations": "/images/accommodation/village-cottages.jpg",
  "/treatments": "/images/about/about-hero.jpg",
};
const photo = (href) => EXTRA[href] || getPage(href.split("/").pop())?.heroImage;

export default function Header() {
  const items = navigationItems.map((n) => ({
    ...n,
    photo: photo(n.href),
    columns: n.columns?.map((c) => ({ ...c, photo: photo(c.href) })),
    subItems: n.subItems?.map((s) => ({ ...s, photo: photo(s.href) })),
  }));
  return <HeaderClient info={{ ...siteInfo, phone: SITE.phone, address: siteInfo.locationText, chatHref: waLink("Hello Ukroots! I'd like to plan a stay.") }} items={items} />;
}
