import Link from "next/link";
import { CalendarDays, Car, Compass } from "lucide-react";
import "./story.css";
import Pic from "@/components/Pic";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { related } from "@/lib/content";
import { sectionsOf } from "@/lib/sections";
import { pageLd } from "@/lib/seo";
import { splitLead } from "@/lib/visual";
import small from "@/data/smallPhotos.json";
import { AreaMap } from "./Diagrams";
import { Head, IconList, More, Mosaic, PhotoRow, Rows, Section } from "./Blocks";
import { Crumbs } from "./StoryView";

const NEAR = ["mussoorie", "surkanda", "kanatal", "tehri-dam", "dobra-chanti", "chandrabadni", "forest-research"];

/** Travel guides: big opening photo, a quick "before you go" strip, then short illustrated chapters. */
export default function ArticleView({ page }) {
  const all = sectionsOf(page);
  const trail = [{ label: "Home", href: "/" }, { label: "Journal", href: "/blog" }, { label: page.name, href: page.path }];
  const pick = (re) => all.find((s) => re.test(s.heading));
  const time = pick(/best time/i), reach = pick(/reach/i), visit = pick(/civilians|plan your|why visit/i);
  const glance = [[CalendarDays, "When to go", time], [Car, "Getting there", reach], [Compass, "Why go", visit]].filter(([, , s]) => s?.paras[0]);
  const chapters = all.filter((s) => s !== time && s !== reach && (s.heading || s.paras.length || s.items.length || s.media.length));
  const spare = [...new Set(all.flatMap((s) => (chapters.includes(s) && s.heading ? [] : s.media)))].filter((x) => x !== page.heroImage);
  const alt = `${page.name}, Uttarakhand`;
  const more = related(page).slice(0, 4);
  const here = page.path.split("/").pop();
  const near = NEAR.find((n) => page.slug.includes(n));

  return (
    <>
      <header className={`ahero${small[page.slug] ? " ahero--small" : ""}`}>
        <div className="container"><Crumbs trail={trail} ink /><h1>{page.title}</h1><p className="ahero__tag">{splitLead(page.intro, 170)[0]}</p></div>
        <div className="container--pic"><div className="ahero__pic"><Pic src={page.heroImage} alt={alt} sizes="100vw" preload fetchPriority="high" /></div></div>
      </header>
      <JsonLd data={pageLd(page)} />
      {glance.length > 1 && (
        <Section id="before-you-go"><h2 className="h-section">Before you go</h2>
          <ul className="glance">{glance.map(([I, t, s]) => { const [a, ...b] = s.paras; const [lead, rest] = splitLead(a, 170); return <li key={t}><I size={30} strokeWidth={1.5} aria-hidden="true" /><b>{t}</b>{lead}<More paras={[rest, ...b].filter(Boolean)} label="Details" /></li>; })}</ul>
        </Section>
      )}
      <Section tone="alt" id="guide">
        {chapters.map((s, i) => {
          const pics = s.items.filter((x) => x.image);
          const image = s.media.find((m) => m !== page.heroImage) || (s.heading ? spare.shift() : null);
          if (s.media.length > 3) return <div className="chapter-wide" key={i}><Head title={s.heading || "In pictures"} paras={s.paras} /><Mosaic items={s.media.slice(0, 7).map((m) => ({ image: m }))} alt={alt} /></div>;
          if (pics.length > 1) return <div className="chapter-wide" key={i}>{s.heading && <Head title={s.heading} paras={s.paras} />}<Mosaic items={pics} alt={alt} />{s.items.length > pics.length && <Rows items={s.items.filter((x) => !x.image)} />}<IconList items={s.list} cols="3" /></div>;
          if (!s.heading && !s.paras.length && !s.items.length) return null;
          const [lead, rest] = splitLead(s.paras[0] || "", 230);
          const body = <><h2 className="h-section">{s.heading || page.name}</h2>{lead && <p className="say__lead">{lead}</p>}<IconList items={s.list} />{s.items.length > 0 && <Rows items={s.items} compact />}<More paras={[rest, ...s.paras.slice(1)].filter(Boolean)} /></>;
          return <div className={`chapter${image ? "" : " chapter--solo"}`} key={i}>{image && <div className="chapter__pic"><Pic src={image} alt={`${s.heading || page.name}, Uttarakhand`} /></div>}<div>{body}</div></div>;
        })}
        {spare.length > 1 && <PhotoRow images={spare} alt={alt} />}
      </Section>
      {near && <Section id="map"><Head title="Where it is" paras={["Combine it with other places on the same side of the hills."]} /><AreaMap here={here} /></Section>}
      <Section id="more" tone={near ? "alt" : ""}><Head title="More from the journal" /><Mosaic items={more.map((p) => ({ key: p.slug, image: p.heroImage, title: <Link className="cover" href={p.path}>{p.name}</Link> }))} alt="" /></Section>
      <CtaBand title="Stay among these hills" text="Use Ukroots as your base and explore the area at an easy pace." about="staying at Ukroots" />
    </>
  );
}
