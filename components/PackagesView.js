import CtaBand from "./CtaBand";
import Faqs from "./Faqs";
import JsonLd from "./JsonLd";
import { FullHero } from "./story/StoryView";
import { Columns, Head, IconList, Section, Trail } from "./story/Blocks";
import { buildFaqs } from "@/lib/content";
import { pageLd } from "@/lib/seo";

const col = (title, bullets) => ({ title, desc: [], bullets });
const EVERY = ["Handcrafted Himalayan room or cottage", "Daily breakfast with organic ingredients", "Nature walks and mountain-view sit-outs", "Meditation spaces", "Forest trails and scenic viewpoints", "Optional Ayurvedic therapy sessions"];
const CARE = [
  col("Ayurveda therapies", ["Doctor consultation and Prakriti analysis", "Abhyangam with steam Swedana", "Shirodhara", "Udwarthanam (herbal powder massage)", "Kizhi and Elakizhi (herbal bundles)", "Kati Basti or Netra Tarpana", "Marma and mud therapy"]),
  col("Yoga and stillness", ["Morning yoga and pranayama", "Evening guided meditation", "Yoga Nidra", "Forest yoga", "Silent meditation", "Mindfulness and breathwork"]),
  col("Food for your body type", ["Satvik full-board meals", "Diet matched to your body type", "Herbal teas and detox drinks"]),
  col("Nature and switching off", ["Himalayan nature walks", "Weekly treks on long stays", "Digital detox"]),
  col("Support for longer goals", ["Sleep improvement", "Healthy weight guidance", "Hormonal balance therapy", "Anxiety management coaching", "30-day follow-up after your retreat"]),
];
const PHASES = [
  { title: "Prepare", desc: ["Purva Karma: Snehana (oiling) and Swedana (steam) loosen and soften."], bullets: [] },
  { title: "Cleanse", desc: ["Pradhana Karma: Virechana, Basti and Nasyam, as the doctor advises."], bullets: [] },
  { title: "Rebuild", desc: ["Paschat Karma: Rasayana therapy and a recovery diet restore strength."], bullets: [] },
];
const PLAN = [
  { title: "Send your dates", desc: ["Tell us how long you have and who is coming."], bullets: [] },
  { title: "Talk it through", desc: ["We suggest therapies, food and a pace that suits you."], bullets: [] },
  { title: "Get your plan", desc: ["You receive the full plan and price on WhatsApp before you book."], bullets: [] },
];

export default function PackagesView({ page }) {
  return (
    <>
      <FullHero image="/images/accommodation/village-cottages.jpg" about="holiday packages" cta="Plan my package"
        trail={[{ label: "Home", href: "/" }, { label: "Facilities", href: "/facilities" }, { label: "Packages", href: page.path }]}
        title="Packages shaped around you" tag="From a short weekend away to a full Panchakarma stay, built from the same good ingredients."
        facts={["Weekend escapes", "Wellness retreats", "Long healing stays"]} />
      <JsonLd data={pageLd(page)} />
      <Section id="every-stay"><div className="rowsplit"><Head title="In every package" paras={["Whether you come as a couple, a family, a group or on your own."]} /><IconList items={EVERY} /></div></Section>
      <Section id="add" tone="alt"><Head title="Then add what you need" paras={["Longer stays include more sessions and closer guidance."]} /><Columns items={CARE} /></Section>
      <Section id="panchakarma" tone="sage"><Head title="How a Panchakarma stay unfolds" /><Trail items={PHASES} /></Section>
      <Section id="plan"><Head title="Planning takes three messages" /><Trail items={PLAN} /></Section>
      <Faqs faqs={buildFaqs(page, [])} />
      <CtaBand title="Tell us how long you have" text="We'll shape the days around you and send the full plan before you commit." about="a holiday package" />
    </>
  );
}
