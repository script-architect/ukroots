import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./story.css";
import Pic from "@/components/Pic";
import Faqs from "@/components/Faqs";
import CtaBand from "@/components/CtaBand";
import HeroVideo from "@/components/HeroVideo";
import JsonLd from "@/components/JsonLd";
import { WhatsApp } from "@/components/BrandIcons";
import { buildFaqs, related } from "@/lib/content";
import { sectionsOf } from "@/lib/sections";
import { breadcrumbLd, pageLd } from "@/lib/seo";
import { waLink } from "@/lib/site";
import { splitLead } from "@/lib/visual";
import { INTERNAL, LAYOUTS } from "@/data/storyLayouts";
import BodyMap from "./BodyMap";
import { AreaMap, Flow, ForestLayers, Loop, Months, Units, WinterlineDiagram } from "./Diagrams";
import { Columns, keep, Head, Icon, IconList, More, Mosaic, PhotoRow, Rows, Section, Statement, Tabs, Tiles, Trail } from "./Blocks";

const HUBS = {
  Facilities: { label: "Facilities", href: "/facilities" }, "Organic Farm": { label: "Organic Farm", href: "/organic-farm" }, Accommodation: { label: "Accommodation", href: "/accommodations" },
};

export function Crumbs({ trail, ink }) {
  return (
    <nav className={`crumbs${ink ? " crumbs--ink" : ""}`} aria-label="Breadcrumb">
      <ol>{trail.map((c, i) => <li key={c.href}>{i < trail.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}</ol>
      <JsonLd data={breadcrumbLd(trail)} />
    </nav>
  );
}

/** Full-height photograph (or film) with the facts along the bottom edge. */
export function FullHero({ image, video, trail, title, tag, facts = [], about, cta = "Ask about dates" }) {
  return (
    <section className="shero">
      <div className="shero__bg"><Pic src={image} alt="" sizes="100vw" preload fetchPriority="high" quality={60} /></div>
      {video && <HeroVideo src={`/videos/loops/${video}.mp4`} />}
      <div className="container shero__in">
        <Crumbs trail={trail} />
        <h1>{keep(title)}</h1>
        {tag && <p className="shero__tag">{tag}</p>}
        <ul className="shero__bar">
          {facts.map((f) => <li key={f}><Icon text={f} size={24} />{f}</li>)}
          <li><a className="btn btn--light" target="_blank" rel="noopener noreferrer" href={waLink(`Hello Ukroots! I'd like to know more about ${about}.`)}><WhatsApp /> {cta}</a></li>
        </ul>
      </div>
    </section>
  );
}

function TrioHero({ trail, title, tag, pics, name }) {
  return (
    <section className="trio">
      <div className="container"><Crumbs trail={trail} ink /><div className="trio__head"><h1>{title}</h1><div><p>{tag}</p><a className="btn btn--primary" target="_blank" rel="noopener noreferrer" href={waLink(`Hello Ukroots! I'd like to know more about ${name}.`)}><WhatsApp /> Ask about this</a></div></div></div>
      <div className={`trio__pics trio__pics--${pics.length}`}>{pics.map((p, i) => <div key={p}><Pic src={p} alt={i ? "" : `${name}, Mussoorie`} sizes={i ? "30vw" : "(max-width: 640px) 60vw, 45vw"} {...(i ? {} : { preload: true, fetchPriority: "high" })} /></div>)}</div>
    </section>
  );
}

function WinterHero({ trail, title, tag }) {
  return (
    <section className="winterline winterline--hero">
      <div className="winterline__sky" aria-hidden="true"><i /></div>
      <div className="winterline__text"><Crumbs trail={trail} /><h1 className="h-display">{title}</h1><p>{tag}</p><a className="btn btn--light" target="_blank" rel="noopener noreferrer" href={waLink("Hello Ukroots! I'd like to visit during the winterline season.")}><WhatsApp /> Plan a winterline evening</a></div>
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
        <path className="r1" d="M0 170 120 120l90 34 160-84 130 72 100-30 150 60 140-92 130 66 120-40 130 52 170-46v210H0Z" /><path className="r2" d="M0 220 150 170l130 40 150-72 170 70 120-34 160 48 150-70 140 58 130-30 140 24v116H0Z" /><path className="r3" d="M0 270 180 226l150 34 190-52 160 48 170-30 170 38 180-50 240 44v62H0Z" />
      </svg>
    </section>
  );
}

const NODES = {
  units: (s) => <Section id={s.id} tone="alt"><Head title="Four ways to stay" paras={s.paras.slice(0, 1)} /><Units /></Section>,
  flow: (s) => <Section id={s.id}><Head center title="Farm, kitchen, plate" paras={s.paras.slice(0, 1)} /><Flow /><IconList items={s.list} cols="3" /></Section>,
  winterline: (s) => (
    <>
      <Section id={s.id}><Head title={s.heading} paras={s.paras.filter((p) => p.length > 60)} /><WinterlineDiagram /></Section>
      <Section id="when" tone="alt"><Head title="When to see it" paras={["Come between October and January, and be on the deck before sunset."]} /><Months on={["Oct", "Nov", "Dec", "Jan"]} /></Section>
    </>
  ),
  layers: (s) => {
    const loop = s.items.find((i) => i.bullets.some((b) => b.includes("→")));
    const rest = s.items.filter((i) => i !== loop && !/multi-layer/i.test(i.title));
    return (
      <>
        <Section id={s.id} tone="alt"><Head title="Five layers, one garden" paras={["Fruit trees, vines, shrubs, groundcover and roots grow together the way they do in a natural forest."]} /><ForestLayers /></Section>
        <Section id="practices"><Head title="How the land looks after itself" /><Columns items={rest} /></Section>
        {loop && <Section id="nothing-wasted" tone="sage"><Head title="Nothing is wasted" /><Loop items={loop.bullets} /></Section>}
      </>
    );
  },
};

const DAY = /^(early )?(morning|midday|afternoon|evening|night)\s*:/i;

function Block({ s, name, type, flip, tone }) {
  const alt = `${name} at Ukroots, Mussoorie`;
  const pics = s.items.filter((i) => i.image);
  const plain = s.items.filter((i) => !i.image);
  const extra = <PhotoRow images={s.media} alt={alt} />;
  const benefit = /benefit/i.test(s.heading) && !type;
  const days = s.paras.filter((p) => DAY.test(p));
  if (type === "day" || days.length > 1)
    return <Section id={s.id} tone="sage"><Head title={s.heading} paras={s.paras.filter((p) => !DAY.test(p))} /><Trail numbered={false} items={days.map((d) => { const [t, x] = d.split(/:\s*(.+)/s); return { title: t, desc: [x], bullets: [] }; })} />{extra}</Section>;
  if (type === "tabs") {
    const lead = s.items.filter((i) => !i.bullets.length).flatMap((i) => i.desc);
    return <Section id={s.id} tone="alt"><Head title={s.heading} paras={[...s.paras, ...lead]} /><Tabs id={s.id} items={s.items.filter((i) => i.bullets.length).map((i) => ({ ...i, tab: i.title.split(/\s+[—–]\s+/)[0] }))} /></Section>;
  }
  if (type === "trail") return <Section id={s.id} tone="sage"><Head title={s.heading} paras={s.paras} /><Trail items={s.list.map((x) => ({ title: "", desc: [x], bullets: [] }))} /></Section>;
  if (benefit) {
    const items = s.items.length > 3 ? s.items.map((i) => i.title) : s.list.length > 3 ? s.list : s.tags.length > 3 ? s.tags : null;
    if (items) return <Section id={s.id} tone="dark"><Head center title={s.heading} paras={s.paras} /><BodyMap items={items} name={name} /></Section>;
  }
  if (type === "columns" || (!type && s.items.length > 1 && s.items.every((i) => i.bullets.length > 2)))
    return <Section id={s.id} tone={tone}><Head title={s.heading} paras={s.paras} /><Columns items={s.items.filter((i) => i.bullets.length)} />{s.items.some((i) => !i.bullets.length) && <div className="gap-top"><Rows items={s.items.filter((i) => !i.bullets.length)} /></div>}{extra}</Section>;
  if (pics.length > 1)
    return <Section id={s.id} tone="dark"><Head title={s.heading} paras={s.paras} /><Mosaic items={pics} alt={alt} />{plain.length > 0 && <div className="gap-top"><Tiles items={plain} /></div>}<IconList items={s.list} cols="3" />{s.media.length > 1 && extra}</Section>;
  if (s.items.length > 4 && type !== "rows")
    return <Section id={s.id} tone={tone}><Head title={s.heading} paras={s.paras} /><Tiles items={s.items} />{extra}</Section>;
  if (s.items.length > 1)
    return <Section id={s.id} tone={tone}><div className="rowsplit"><Head title={s.heading} paras={s.paras} /><div><Rows items={s.items} /><IconList items={s.list} /></div></div>{extra}</Section>;
  const list = [...s.list, ...(s.list.length > 3 ? s.tags.filter((t) => t.length < 45) : s.tags)].filter((x, i, all) => all.length < 5 || !/^(to |every(thing| corner)|the architecture reflects)/i.test(x));
  if (list.length > 2 && s.media.length)
    return (
      <Section id={s.id} tone={tone}>
        <div className={`fit${flip ? " fit--flip" : ""}`}><div className="fit__pic arch arch--left"><Pic src={s.media[0]} alt={alt} /></div><div><Head title={s.heading} paras={s.paras} max={140} /><IconList items={list} /></div></div>
        <PhotoRow images={s.media.slice(1)} alt={alt} />
      </Section>
    );
  if (list.length > 2) return <Section id={s.id} tone={tone}><Head title={s.heading} paras={s.paras} /><Tiles items={list} />{s.items.length > 0 && <Rows items={s.items} />}</Section>;
  return <Statement s={s} image={s.media[0]} alt={alt} flip={flip} tone={tone} />;
}

const empty = (s) => !s.paras.length && !s.list.length && !s.items.length && !s.tags.length && !s.media.length;

export default function StoryView({ page }) {
  const L = LAYOUTS[page.slug] || {};
  const hub = HUBS[page.section];
  const title = L.h1 || page.title;
  const tag = L.tag || splitLead(page.tagline || page.intro, 160)[0];
  const trail = [{ label: "Home", href: "/" }, hub, { label: page.name, href: page.path }].filter(Boolean);
  const isPublic = (x) => !INTERNAL.test(x);
  const sections = sectionsOf(page)
    .map((s) => ({ ...s, paras: s.paras.filter((p) => isPublic(p) && !/^[“"]/.test(p)), list: s.list.filter(isPublic), items: s.items.filter((i) => !/^(want|ready) to /i.test(i.title)).map((i) => ({ ...i, desc: i.desc.filter(isPublic), bullets: i.bullets.filter(isPublic) })) }))
    .filter((s) => !empty(s));
  const intro = sections.find((s) => !s.heading);
  const main = sections.filter((s) => s.heading && !(L.skip && L.skip.test(s.heading)));
  const all = sections.flatMap((s) => [...s.media, ...s.items.map((i) => i.image).filter(Boolean)]);
  const pics = [...new Set([page.heroImage, ...all])].slice(0, 3);
  const hero = L.hero || "trio";
  const find = (map, h) => Object.entries(map || {}).find(([k]) => h.toLowerCase().includes(k))?.[1];
  const faqs = buildFaqs(page, []);
  const more = related(page).slice(0, 8);
  let n = 0;

  return (
    <>
      {hero === "full" && <FullHero image={L.image || page.heroImage} video={L.video} trail={trail} title={title} tag={tag} facts={L.facts} about={page.name} />}
      {hero === "winter" && <WinterHero trail={trail} title={title} tag={tag} />}
      {(hero === "trio" || hero === "farm") && <TrioHero trail={trail} title={title} tag={tag} pics={hero === "farm" ? [page.heroImage] : pics} name={page.name} />}
      <JsonLd data={pageLd(page)} />
      {intro && [...intro.paras, ...intro.tags].join("").length > 90 && (
        <Section className="st--intro"><p className="say__lead">{splitLead([...intro.paras, ...intro.tags].find((p) => p.length > 60) || intro.paras[0], 240)[0]}</p><More paras={intro.paras.filter((p) => p.length > 60).slice(1)} /><IconList items={intro.list} cols="3" /></Section>
      )}
      {main.map((s) => {
        const node = find(L.node, s.heading);
        if (node) return <div key={s.id}>{NODES[node](s)}</div>;
        const i = n++;
        return <Block key={s.id} s={s} name={page.name} type={find(L.type, s.heading)} flip={i % 2 === 1} tone={["", "alt"][i % 2]} />;
      })}
      {L.map && <Section id="map" tone="alt"><Head title="What is nearby" paras={["Temples, lakes and hill towns within a day trip of the retreat."]} /><AreaMap /></Section>}
      <Faqs faqs={faqs} />
      {more.length > 0 && hub && (
        <Section id="more"><Head title={`More at Ukroots`} /><Mosaic items={more.slice(0, more.length > 6 ? 6 : more.length).map((p) => ({ title: <Link className="cover" href={p.path}>{p.name} <ArrowRight size={18} aria-hidden="true" /></Link>, key: p.slug, image: p.heroImage }))} alt="" /></Section>
      )}
      <CtaBand image="/images/home/cta-trail.jpg" title={hero === "full" && hub?.label === "Accommodation" ? "Is it free on your dates?" : "Come and see for yourself"} text="Send us your dates on WhatsApp. We'll reply with availability and a plan for your stay." about={page.name} />
    </>
  );
}
