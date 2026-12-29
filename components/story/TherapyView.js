import Link from "next/link";
import { Clock, MapPin, Sparkles } from "lucide-react";
import "./story.css";
import Pic from "@/components/Pic";
import Faqs from "@/components/Faqs";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { WhatsApp } from "@/components/BrandIcons";
import { CATEGORY_SUBS, buildFaqs, buildSections, getPage, related } from "@/lib/content";
import { bestFor, compareRows, programs, sessionOf, therapyStory } from "@/lib/sections";
import { breadcrumbLd, pageLd } from "@/lib/seo";
import { waLink } from "@/lib/site";
import { splitLead } from "@/lib/visual";
import { MEDITATION_ART, PANCHA_POINTS } from "@/data/therapyMaps";
import { Altitude, Anchors, DoshaArt, Elements, FigureMap, MeditationArt, YogaMini } from "./Art";
import BodyMap from "./BodyMap";
import { Blends, blendsOf, Columns, Folds, Head, Icon, IconList, More, Mosaic, PhotoRow, Programs, Rows, Section, Statement, Tiles, Trail } from "./Blocks";

const CATEGORY = {
  yoga: { title: "Choose your altitude", text: "Sixteen styles, from lying completely still to a full-body climb. Start wherever suits you today.", map: <Altitude /> },
  meditation: { title: "What would you rest your attention on?", text: "Each practice gives the mind one simple thing to return to.", map: <Anchors /> },
  panchkarma: { title: "Five actions, five places", text: "Each therapy clears a different part of the body. A doctor's consultation decides which ones you need.", map: <FigureMap kind="pancha" /> },
  naturopathy: { title: "Healing with what nature already has", text: "Pick an element to see the therapy built around it.", map: <Elements /> },
  physiotherapy: { title: "Where does it hurt?", text: "Find the area that needs help, then the therapies that work on it.", map: <FigureMap kind="physio" /> },
};
const OPENING_PHOTO = { yoga: "/images/stock/tree-pose-on-rock.webp", physiotherapy: "/images/stock/woman-stretching-outdoors.webp" };
const PHASES = [
  { title: "Purvakarma", desc: ["Prepare: oil therapies and heat loosen what the body needs to release."], bullets: [] },
  { title: "Pradhana Karma", desc: ["Cleanse: the main therapy, chosen for your constitution."], bullets: [] },
  { title: "Paschatkarma", desc: ["Recover: light food, rest and routine rebuild strength."], bullets: [] },
];

function Dial({ max }) {
  const f = Math.min(max / 90, 1) * 94;
  return (
    <svg className="dial" viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" pathLength="94" /><circle cx="18" cy="18" r="15" pathLength="94" strokeDasharray={`${f} 94`} /></svg>
  );
}

export function TherapyHero({ page, crumbs }) {
  const session = sessionOf(page);
  const trail = [{ label: "Home", href: "/" }, ...crumbs];
  return (
    <section className="thero">
      <div className="thero__text">
        <nav className="crumbs crumbs--ink" aria-label="Breadcrumb">
          <ol>{trail.map((c, i) => <li key={c.href}>{i < trail.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}</li>)}</ol>
        </nav>
        <h1>{page.h1 || page.title}</h1>
        <p className="thero__tag">{page.tagline || splitLead(page.intro, 150)[0]}</p>
        <ul className="thero__facts">
          {session && <li>{session.max ? <Dial max={session.max} /> : <Clock size={26} strokeWidth={1.5} />}<span><b>{session.label}</b>per session</span></li>}
          {page.isCategory && CATEGORY_SUBS[page.slug]?.length > 0 ? <li><Sparkles size={26} strokeWidth={1.5} /><span><b>{CATEGORY_SUBS[page.slug].length} kinds</b>to choose from</span></li> : <li><Sparkles size={26} strokeWidth={1.5} /><span><b>Best for</b>{bestFor(page)}</span></li>}
          <li><MapPin size={26} strokeWidth={1.5} /><span><b>Motidhar</b>near Mussoorie</span></li>
        </ul>
        <div className="thero__cta">
          <a className="btn btn--primary" target="_blank" rel="noopener noreferrer" href={waLink(`Hello Ukroots! I'd like to know more about ${page.name}.`)}><WhatsApp /> Ask about {page.isCategory ? page.name : "this therapy"}</a>
        </div>
      </div>
      <div className="thero__pic"><Pic src={page.heroImage} alt={`${page.name} at Ukroots, Mussoorie`} sizes="(max-width: 860px) 100vw, 52vw" preload fetchPriority="high" quality={75} /></div>
      <JsonLd data={breadcrumbLd(trail)} />
    </section>
  );
}

function artFor(page) {
  if (MEDITATION_ART[page.slug]) return <MeditationArt kind={MEDITATION_ART[page.slug]} />;
  if (page.slug === "meditation") return <MeditationArt kind="breath" />;
  if (page.parent === "yoga" && page.slug !== "pranayama-breathwork" && page.slug !== "chakra-yoga") return <YogaMini slug={page.slug} />;
  if (page.slug === "pranayama-breathwork") return <MeditationArt kind="breath" />;
  if (page.slug === "chakra-yoga") return <MeditationArt kind="chakra" />;
  if (page.slug === "panchkarma" || page.parent === "panchkarma") return <DoshaArt on={PANCHA_POINTS.find((p) => p.slug === page.slug)?.dosha} />;
  return null;
}

const isOrdered = (s) => /process|^how (a|the) |what happens|expect|sauna ritual|conducted/i.test(s.heading) || /^(before|purva)/i.test(s.items[0]?.title || "");
const asItems = (s) => (s.items.length ? s.items : s.list.map((x) => ({ title: "", desc: [x], bullets: [] })));

/** Long sentences that were typed as headings belong to the therapy above them. */
const joinStrays = (items) => items.reduce((out, it) => {
  const last = out.at(-1);
  if (last && it.title.length > 58) out[out.length - 1] = { ...last, desc: [...last.desc, it.title, ...it.desc], bullets: [...last.bullets, ...it.bullets] };
  else out.push(it);
  return out;
}, []);

function Body({ s, page, photos }) {
  const many = page.isCategory && s.role !== "why" ? joinStrays(s.items) : [];
  if (many.length > 5 && !programs(s) && !blendsOf(s)) {
    const subs = (CATEGORY_SUBS[page.slug] || []).map(getPage);
    const key = (x) => x.toLowerCase().replace(/ (yoga|meditation|therapy|therapies|physiotherapy)\b/g, "");
    return <Section id={s.id} tone="alt"><Head title={/ritual/i.test(s.heading) && many.length > 9 ? `Inside each ${page.name.toLowerCase()} session` : s.heading} paras={s.paras} max={150} /><Folds items={many} linkOf={(t) => subs.find((p) => t.toLowerCase().includes(p.name.toLowerCase())) || subs.find((p) => key(t).startsWith(key(p.name)))} /></Section>;
  }
  const alt = `${page.name} at Ukroots, Mussoorie`;
  const spare = () => s.media[0] || photos.shift();
  switch (s.role) {
    case "benefits": {
      const items = s.list.length >= 3 ? s.list : s.items.length ? s.items.map((i) => `${i.title}: ${splitLead(i.desc.join(" "), 90)[0]}`) : s.tags;
      if (items.length < 3) break;
      return <Section id={s.id} tone="dark"><Head center title={s.heading} paras={s.paras} /><BodyMap items={items.slice(0, 12)} name={page.name} /></Section>;
    }
    case "process": {
      const items = asItems(s);
      if (items.length < 2) break;
      return <Section id={s.id} tone="sage"><Head title={s.heading} paras={s.paras} /><Trail items={items} numbered={isOrdered(s)} />{s.items.length > 0 && <IconList items={s.list} cols="3" />}</Section>;
    }
    case "programs": {
      const bars = programs(s), blends = !bars && blendsOf(s);
      if (bars) return <Section id={s.id} tone="alt"><Head title={s.heading} paras={s.paras} /><Programs rows={bars} /></Section>;
      if (blends) return <Section id={s.id} tone="alt"><Head title={s.heading} paras={s.paras} /><Blends items={blends} /></Section>;
      break;
    }
    case "who": case "with": {
      const items = s.list.length ? s.list : s.items.map((i) => `${i.title}: ${splitLead(i.desc.join(" "), 100)[0]}`);
      if (!items.length) break;
      const image = spare();
      return (
        <Section id={s.id}>
          <div className={`fit${image ? "" : " fit--solo"}`}>
            {image && <div className="fit__pic arch arch--left"><Pic src={image} alt={alt} /></div>}
            <div><h2 className="h-section">{s.heading}</h2><IconList items={items} />{s.list.length > 0 && s.items.length > 0 && <Rows items={s.items} compact />}<More paras={s.paras.filter((p) => p.length > 70)} label="How we decide" /></div>
          </div>
        </Section>
      );
    }
    case "safety": return <Section id={s.id} tone="alt"><Head title={s.heading} paras={s.paras.filter((p) => p.length < 80 && p.endsWith(":"))} /><Tiles items={[...s.paras.filter((p) => !p.endsWith(":")), ...s.list]} /></Section>;
    case "why": {
      const items = s.items.length ? s.items : s.list;
      if (!items.length) break;
      const pics = s.items.filter((i) => i.image);
      if (pics.length > 2) return <Section id={s.id} tone="dark"><Head title={s.heading} paras={s.paras} /><Mosaic items={s.items} alt={alt} /></Section>;
      return <Section id={s.id} tone="alt"><Head title={s.heading} paras={s.paras} max={120} /><Tiles items={items} /></Section>;
    }
    default:
  }
  const pics = s.items.filter((i) => i.image);
  if (pics.length > 2) return <Section id={s.id} tone="dark"><Head title={s.heading} paras={s.paras} /><Mosaic items={pics} alt={alt} />{s.items.length > pics.length && <Rows items={s.items.filter((i) => !i.image)} />}</Section>;
  if (s.items.length >= 3 && s.items.every((i) => i.bullets.length > 1)) return <Section id={s.id}><Head title={s.heading} paras={s.paras} /><Columns items={s.items} /></Section>;
  if (s.items.length > 1) return <Section id={s.id}><div className="rowsplit"><Head title={s.heading} paras={s.paras} /><div><Rows items={s.items} /><IconList items={s.list} /></div></div></Section>;
  if (s.list.length > 3) return <Section id={s.id}><Head title={s.heading} paras={s.paras} /><Tiles items={s.list} /></Section>;
  return <Statement s={s} image={spare()} alt={alt} />;
}

export default function TherapyView({ page }) {
  const story = therapyStory(page);
  const parent = page.parent && getPage(page.parent);
  const crumbs = [{ label: "Treatments", href: "/treatments" }, parent && { label: parent.name, href: parent.path }, { label: page.name, href: page.path }].filter(Boolean);
  const intro = story.find((s) => s.role === "intro");
  const what = story.find((s) => s.role === "what");
  // Some pages repeat their own name as a second introduction: read the two as one.
  const twin = !what && story.find((s) => s !== intro && s.role === "other" && s.items.length < 2 && s.heading.toLowerCase().startsWith(page.name.toLowerCase()));
  const rest = story.filter((s) => s !== intro && s !== what && s !== twin);
  const art = artFor(page);
  const photos = [...new Set([...(intro?.media || []), page.photo2].filter(Boolean))];
  const cat = page.isCategory ? CATEGORY[page.slug] : null;
  const siblings = page.isCategory ? CATEGORY_SUBS[page.slug] : [page.slug, ...related(page).map((p) => p.slug).filter((s) => s !== page.slug)].slice(0, 6);
  const rows = siblings.length > 1 && (page.parent || page.isCategory) ? compareRows(siblings) : [];
  const opening = what
    ? { ...what, paras: [...what.paras, ...(intro?.paras || [])], list: what.list.length ? what.list : intro?.list || [] }
    : { heading: `${page.name} at Ukroots`, id: "about", paras: [page.intro].filter(Boolean), list: [], items: [], tags: [], media: [], ...intro, ...twin, paras: [...new Set([...(intro?.paras || [page.intro]), ...(twin?.paras || [])].filter(Boolean))], heading: `${page.name} at Ukroots`, id: "about" };

  return (
    <>
      <TherapyHero page={page} crumbs={crumbs} />
      <JsonLd data={pageLd(page)} />
      {cat && <Section id="explore" tone="alt"><header className="st-head st-head--center"><h2 className="h-section">{cat.title}</h2><p className="lead">{cat.text}</p></header>{cat.map}</Section>}
      <Statement s={{ ...opening, items: opening.items.length > 4 ? [] : opening.items }} art={art} image={opening.media[0] || photos[0] || OPENING_PHOTO[page.slug]} alt={`${page.name} at Ukroots, Mussoorie`} />
      {opening.items.length > 4 && <Section tone="alt"><Rows items={opening.items} /></Section>}
      {(page.parent === "panchkarma" || page.slug === "panchkarma") && !story.some((s) => s.role === "process") && <Section tone="sage"><Head title="Three phases, in this order" /><Trail items={PHASES} /></Section>}
      {rest.map((s, i) => <Body key={s.id + i} s={s} page={page} photos={photos} />)}

      {rows.length > 1 && (
        <Section id="compare">
          <Head title={page.isCategory ? `All ${page.name.toLowerCase()} sessions, side by side` : `How ${page.name} compares`} />
          <table className="cmp">
            <thead><tr><th scope="col">Therapy</th><th scope="col">Session</th><th scope="col">Best for</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r.slug} className={r.slug === page.slug ? "on" : ""}><th scope="row">{r.slug === page.slug ? r.name : <Link href={r.path}>{r.name}</Link>}</th><td>{r.session}</td><td>{r.best}</td></tr>)}</tbody>
          </table>
          {parent && <p className="cmp__more"><Link className="btn btn--outline" href={parent.path}>All {parent.name}</Link></p>}
        </Section>
      )}
      <Faqs faqs={buildFaqs(page, buildSections(page.blocks))} />
      <p className="container note note--foot">This page is general wellness information, not medical advice. Please speak to your doctor before starting any therapy, especially if you are pregnant, have a health condition or take regular medication.</p>
      <CtaBand image={page.ctaImage || "/images/home/cta-trail.jpg"} title={`Plan your ${page.name} stay`} text="Tell us your dates and what you need. We'll suggest a therapy plan around them." about={page.name} />
    </>
  );
}
