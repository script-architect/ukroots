import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./story.css";
import Pic from "@/components/Pic";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { listLd } from "@/lib/seo";
import { splitLead } from "@/lib/visual";
import { LAYOUTS } from "@/data/storyLayouts";
import { Head, Mosaic, Section } from "./Blocks";
import { FullHero } from "./StoryView";

/** Hub pages: film or photograph, then a tour of what is inside. `items` = { name, href, image, text, chips } */
export default function Hub({ hero, title, items, groups, lead, leadTitle, children, about, ctaTitle, listName }) {
  const every = items || groups.flatMap(([, g]) => g);
  return (
    <>
      <FullHero {...hero} about={about} cta="Ask us anything" />
      {lead && <Section id="map"><Head title={leadTitle} />{lead}</Section>}
      {groups?.map(([name, g], i) => (
        <Section key={name} id={`group-${i + 1}`} tone={(i + (lead ? 1 : 0)) % 2 ? "alt" : ""}><Head title={name} /><Mosaic items={g.map((p) => ({ key: p.href, image: p.image, title: <Link className="cover" href={p.href}>{p.name}</Link>, desc: [p.text] }))} alt="" /></Section>
      ))}
      {items && <Section id="tour"><Head title={title} />
        <div className="tour">
          {items.map((p) => (
            <article key={p.href} className="tour__row">
              <div className="tour__pic"><Pic src={p.image} alt={`${p.name} at Ukroots, Mussoorie`} sizes="(max-width: 960px) 100vw, 55vw" /></div>
              <div><h3><Link className="tour__link" href={p.href}>{p.name}</Link></h3><p>{p.text}</p>
                {p.chips && <ul className="chipline">{p.chips.map((c) => <li key={c.href}><Link href={c.href}>{c.label}</Link></li>)}</ul>}
                <span className="stay-link" aria-hidden="true">Take a look <ArrowRight size={15} /></span></div>
            </article>
          ))}
        </div>
      </Section>}
      {children}
      <JsonLd data={listLd(listName || title, every.map((i) => ({ name: i.name, path: i.href })))} />
      <CtaBand title={ctaTitle || "Tell us what you need"} text="Share your dates and what you would like from the mountains. We'll help you plan the rest." about={about} />
    </>
  );
}
export const tourItem = (p) => ({ name: LAYOUTS[p.slug]?.h1 || p.name, href: p.path, image: LAYOUTS[p.slug]?.image || p.heroImage, text: LAYOUTS[p.slug]?.tag || splitLead(p.tagline || p.intro, 150)[0] });
