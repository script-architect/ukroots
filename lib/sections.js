import { buildSections, getPage, splitEmoji, therapyFacts } from "./content";
import { clean, programDays, splitLabel } from "./visual";

const BULLET = /^[✦✺✤✴◆◇•✨🔷🔹🌻🍀★➤✿♻🏵☘]\uFE0F?\s*/u;
const noEmoji = (s) => clean(splitEmoji(s)[1]);
const isTitleish = (s) => s.length <= 58 && !/[.!:]$/.test(s) && !/\+/.test(s);

/** "Short name" + "A sentence about it." paragraphs become titled items. */
function pairUp(paras) {
  const items = [];
  const left = [];
  for (let i = 0; i < paras.length; i++) {
    const a = paras[i], b = paras[i + 1];
    if (b && isTitleish(a) && a.split(" ").length <= 8 && (b.length > a.length || /[.+]/.test(b))) {
      items.push({ title: noEmoji(a), desc: [b], bullets: [], image: null });
      i++;
    } else left.push(a);
  }
  return items.length > 1 ? { items, paras: left } : { items: [], paras };
}

/** Section from the page builder -> { heading, id, paras, list, tags, items, media } */
function normalise(s) {
  const paras = [], list = [], tags = [];
  for (const b of s.body) {
    if (b.t === "li" || (b.t === "p" && BULLET.test(b.x) && b.x.length < 170)) list.push(noEmoji(b.x));
    else if (b.t === "h") { const x = noEmoji(b.x); if (/\p{L}/u.test(x)) tags.push(x); }
    else paras.push(b.x);
  }
  const media = [], items = [];
  for (const it of s.items) {
    if (it.image && !/placeholder|\.svg$/.test(it.image) && !it.title) media.push(it.image);
    const image = it.title && it.image && !/placeholder|\.svg$/.test(it.image) ? it.image : null;
    if (it.title) {
      items.push({
        title: noEmoji(it.title), image,
        desc: it.desc.filter((d) => !BULLET.test(d)),
        bullets: [...it.bullets, ...it.desc.filter((d) => BULLET.test(d))].map(noEmoji),
      });
    } else { paras.push(...it.desc); list.push(...it.bullets.map(noEmoji)); }
  }
  const paired = items.length ? { items: [], paras } : pairUp(paras);
  return { heading: clean(s.heading), id: s.id, paras: paired.paras, list, tags, items: [...items, ...paired.items], media: [...new Set(media)] };
}

const PROMOTE = /^(who|benefits|how we teach|what makes|pranayama techniques|key benefits)/i;

export function sectionsOf(page) {
  const blocks = ["hatha-yoga", "pranayama-breathwork"].includes(page.slug)
    ? page.blocks.map((b) => (b.t === "h3" && PROMOTE.test(b.x) ? { ...b, t: "h2" } : b))
    : page.blocks;
  return buildSections(blocks).map(normalise);
}

/* ---------- What is this section for? ---------- */
const ROLES = [
  ["skip", /^(understanding|what is) panchakarma|^(meditation|yoga) at ukroots$/i],
  ["benefits", /benefit/i],
  ["why", /^why |what makes|feels special|truly special|different\?/i],
  ["who", /\bwho\b|best for|suitable|when (is|manual)|conditions|ideal for/i],
  ["programs", /programs? |packages|signature .*ritual|rituals? at|care plans|commonly included|complements/i],
  ["with", /^integrated/i],
  ["safety", /safety/i],
  ["process", /process|^how |expect|experience at|what happens|in your session/i],
  ["types", /types|techniques|offered|offerings|options|systems|components|included|includes|core practices|energy centers|specialized|main treatments|therapies$/i],
  ["what", /^(what|understanding|the ukroots|our .*philosophy|chromotherapy|mud|heat|a |an )/i],
];
const roleOf = (h, isCategory) => {
  if (isCategory && /^what is panchakarma/i.test(h)) return "what";
  return ROLES.find(([, re]) => re.test(h))?.[0] || "other";
};

export function therapyStory(page) {
  const all = sectionsOf(page).map((s) => ({ ...s, role: s.heading ? roleOf(s.heading, page.isCategory) : "intro" }));
  const empty = (s) => !s.paras.length && !s.list.length && !s.items.length && !s.tags.length && !s.media.length;
  const seen = new Set();
  return all.filter((s) => {
    if (empty(s) || (s.role === "skip")) return false;
    if (seen.has(s.heading)) s.id = `${s.id}-more`;
    seen.add(s.heading);
    return true;
  });
}

/* ---------- Session length: the page's own text first, then the summary table ---------- */
export function sessionOf(page) {
  const text = page.blocks.map((b) => (b.t === "img" ? "" : b.x || "")).join("\n");
  const m = !page.isCategory && page.parent !== "panchkarma" && page.parent !== "physiotherapy"
    && (text.match(/(\d{2,3})\s*(?:–|-|to)\s*(\d{2,3})\s*min/i) || text.match(/(?:^|\n)(\d{2,3})()\s*min/i));
  if (m) return { label: m[2] ? `${m[1]}–${m[2]} mins` : `${m[1]} mins`, max: Number(m[2] || m[1]) };
  const label = therapyFacts(page.slug)?.duration;
  return label ? { label, max: Number(label.match(/(\d+) min/)?.[1]) || 0 } : null;
}

const lower = (s) => s.replace(/\.$/, "");
export function bestFor(page) {
  const known = therapyFacts(page.slug)?.bestFor;
  if (known) return known;
  const who = therapyStory(page).find((s) => s.role === "who");
  const src = who?.list.length ? who.list : who?.items.map((i) => i.title) || [];
  return src.slice(0, 2).map((x) => lower(splitLabel(x)[0])).join("; ") || page.tagline;
}

/** Rows for the "which one is right for me" table. */
export const compareRows = (slugs) =>
  slugs.map(getPage).map((p) => ({ slug: p.slug, name: p.name, path: p.path, session: sessionOf(p)?.label || "By consultation", best: bestFor(p) }));

/** 7 / 14 / 21 / 28-day programmes as bars. */
export function programs(section) {
  const src = [...section.items.map((i) => ({ name: i.title, text: i.desc.join(" "), bullets: i.bullets })), ...section.list.map((x) => { const [name, text] = splitLabel(x); return { name, text, bullets: [] }; })];
  const rows = src.map((r) => ({ ...r, days: programDays(r.name) }));
  return rows.length > 1 && rows.every((r) => r.days) ? rows : null;
}
