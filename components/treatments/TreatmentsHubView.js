import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import Pic from "@/components/Pic";
import CtaBand from "@/components/CtaBand";
import FeelingFinder from "@/components/FeelingFinder";
import { FullHero } from "@/components/story/StoryView";
import { CATEGORY_SUBS } from "@/lib/content";
import { compareRows } from "@/lib/sections";
import { TREATMENT_CATEGORIES } from "@/data/treatmentsData";
import { homeContent } from "@/data/homeContent";
import "@/components/pages.css";

const key = (slug) => slug.replace("treatment/", "");
const photo = (slug) => homeContent.treatments.items.find((i) => i.href === `/${slug}`)?.photo;

const List = ({ rows }) => (
  <ul className="disc__list">
    {rows.map((r) => (
      <li key={r.slug}><Link href={r.path}><b>{r.name}</b><span>{r.best}</span><small>{r.session}</small><ArrowRight size={18} aria-hidden="true" /></Link></li>
    ))}
  </ul>
);

/** Every therapy on one page: pick by feeling, or read down the six disciplines. */
export default function TreatmentsHubView() {
  return (
    <>
      <FullHero
        image="/images/home/mountain-yoga.webp" about="your treatments" cta="Help me choose"
        trail={[{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }]}
        title="Treatments and therapies" tag="Six traditions of care, more than fifty therapies, and no hurry about any of them."
        facts={["Yoga and meditation", "Ayurveda and Panchakarma", "Hands-on physiotherapy"]}
      />
      <FeelingFinder />
      <nav className="jump" aria-label="Treatment types"><div className="container">{TREATMENT_CATEGORIES.map((c) => <a key={c.slug} href={`#${key(c.slug)}`}>{c.name}</a>)}</div></nav>
      {TREATMENT_CATEGORIES.map((c, i) => {
        const subs = CATEGORY_SUBS[key(c.slug)] || [];
        const rows = compareRows(subs.length ? subs : [c.slug]);
        return (
          <section className={`disc${i % 2 ? " disc--alt" : ""}`} id={key(c.slug)} key={c.slug}>
            <div className="container disc__in">
              <div className="disc__side">
                <div className="disc__pic"><Pic src={photo(c.slug)} alt={`${c.name} at Ukroots, Mussoorie`} sizes="(max-width: 960px) 90vw, 32vw" /></div>
                <h2>{c.name}</h2><p>{c.summary}</p>
                <Link href={`/${c.slug}`} className="btn btn--outline">{subs.length ? `All about ${c.name}` : `See ${c.name}`}</Link>
              </div>
              <div><List rows={rows.slice(0, 6)} />{rows.length > 6 && <details className="more"><summary>Show {rows.length - 6} more <Plus size={17} aria-hidden="true" /></summary><List rows={rows.slice(6)} /></details>}</div>
            </div>
          </section>
        );
      })}
      <CtaBand title="Not sure where to begin?" text="Tell us your goals and dates. We'll suggest a calm, balanced plan for your stay." about="which treatments would suit me" />
    </>
  );
}
