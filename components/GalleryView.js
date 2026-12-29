import CtaBand from "./CtaBand";
import JsonLd from "./JsonLd";
import Lightbox from "./Lightbox";
import { Crumbs } from "./story/StoryView";
import { pageLd } from "@/lib/seo";
import "./story/story.css";
import "./pages.css";

const P = "/images/pages/";
const LAND = [
  { src: P + "468396647_1553261122060651_7296747582557913313_n.jpg", w: 1600, h: 1200, text: "The ridge path above the farm" },
  { src: P + "480230791_661540169534637_2947935809757457515_n.jpg", w: 2048, h: 1536, text: "A morning walk through the young orchard" },
  { src: P + "196581015_808382783215159_7519011590999616025_n.jpg", w: 2048, h: 1536, text: "Lunch cooked and shared outdoors" },
  { src: P + "475252547_649524000736254_8362458584919980402_n.jpg", w: 2048, h: 1356, text: "Tents and a fire on the meadow" },
  { src: P + "organic-farming-1200-x-797-wallpaper-r1pyz4031ljwd9ej-1.jpg", w: 1200, h: 797, text: "Harvesting greens" },
];
const SNOW = [
  { src: P + "WhatsApp-Image-2025-06-16-at-8.55.27-PM.jpeg", w: 960, h: 1280, text: "Out with the dog after the snow" },
  { src: P + "WhatsApp-Image-2025-06-16-at-8.55.28-PM-1.jpeg", w: 960, h: 1280, text: "First footprints of the day" },
  { src: P + "WhatsApp-Image-2025-06-16-at-8.55.28-PM.jpeg", w: 960, h: 1280, text: "Saplings under snow" },
];

export default function GalleryView({ page }) {
  return (
    <>
      <section className="album-head"><div className="container">
        <Crumbs trail={[{ label: "Home", href: "/" }, { label: "Media & Blogs", href: "/blog" }, { label: "Gallery", href: "/gallery" }]} ink />
        <h1>Moments at Ukroots</h1><p>Photos from the land, the farm and the trails. Tap any picture to see it full size.</p></div></section>
      <JsonLd data={pageLd(page)} />
      <section className="album-sec"><div className="container"><h2 className="sr-only">On the land</h2><Lightbox photos={LAND} /></div></section>
      <section className="album-sec album-sec--snow"><div className="container"><h2>Snowfall at Ukroots</h2><p>Winter here is slow and silent. Snow settles on the cottages and the forest goes quiet.</p><Lightbox photos={SNOW} /></div></section>
      <CtaBand title="See it for yourself" text="Send us your dates on WhatsApp and we'll tell you what the hills look like that month." about="visiting Ukroots" />
    </>
  );
}
