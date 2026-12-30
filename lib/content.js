import fs from "node:fs";
import path from "node:path";
import { TREATMENT_CATEGORIES } from "@/data/treatmentsData";
import { PHOTOS, SWAPS } from "@/data/photos";

/* ---------- Category -> therapies (order used in nav and hubs) ---------- */
export const CATEGORY_SUBS = {
  yoga: ["hatha-yoga", "ashtanga-yoga", "vinyasa-flow-yoga", "restorative-yoga", "yin-yoga", "pranayama-breathwork", "yoga-therapy", "detox-yoga", "sunrise-yoga", "sunset-yoga", "yoga-nidra", "chakra-yoga", "power-yoga", "meditation-integrated-yoga", "himalayan-outdoor-yoga", "couples-partner-yoga"],
  meditation: ["guided-meditation", "mindfulness-meditation", "sound-healing-meditation", "tratak-candle-gazing-meditation", "breath-awareness-meditationpranadhyan", "mantra-meditation", "yoga-nidra-yogic-sleep-meditation", "forest-bathing-meditation", "loving-kindness-meditation", "chakra-meditation", "sunrise-sunset-meditation", "vipassana-inspired-silent-meditation"],
  panchkarma: ["vamana-therapeutic-emesis", "virechana-therapeutic-purgation", "basti-medicated-enema-therapy", "nasya-nasal-detox-therapy", "raktamokshana-blood-detox-therapy"],
  naturopathy: ["hydrotherapy-water-based-physiotherapy", "mud-therapy-full-body-local-packs", "heat-cold-therapies", "manipulative-physiotherapy-treatments", "chromotherapy-color-healing", "herbal-nature-based-therapies", "naturopathy-diet-detox-programs", "mind-body-healing-therapies", "beauty-skin-naturopathy"],
  physiotherapy: ["orthopedic-physiotherapy", "neurological-physiotherapy", "myotherapy-myodetox-therapy", "manual-therapy", "chiropractic-inspired-alignment", "electrotherapy", "heat-cold-therapies-2", "cupping-therapy-dry-wet", "posture-correction-therapy", "sports-physiotherapy", "womens-physiotherapy", "geriatric-senior-citizen-physiotherapy", "respiratory-physiotherapy"],
};

/* ---------- Short names and SEO titles where the source title is a slogan or duplicate ---------- */
const NAMES = {
  electrotherapy: "Electrotherapy",
  "heat-cold-therapies-2": "Heat & Cold Physiotherapy",
  "yoga-nidra-yogic-sleep-meditation": "Yoga Nidra Meditation",
  "hatha-yoga": "Hatha Yoga",
  "sunset-yoga": "Sunset & Winterline Yoga",
  "couples-partner-yoga": "Couples Yoga",
  "myotherapy-myodetox-therapy": "Myotherapy",
  "manipulative-physiotherapy-treatments": "Manipulative Physiotherapy",
  "pranayama-breathwork": "Pranayama & Breathwork",
  villa: "Ukroots Villa",
  luxury: "Luxury Stays",
  "a-frame": "A-Frame Cottage",
  dining: "Dining",
  "ukroots-restaurant-ayurvedic-kitchen": "Restaurant & Ayurvedic Kitchen",
  "ukroots-gym": "Ukroots Gym",
  "ukroots-library": "Ukroots Library",
  "swimming-pool": "Swimming Pool",
  "indoor-pool-with-temperature-control": "Indoor Heated Pool",
  "ukroots-packages": "Holiday Packages",
  gallery: "Gallery",
  experiences: "Experiences",
};
const SEO_TITLES = {
  yoga: "Yoga Retreat in Mussoorie, Uttarakhand",
  meditation: "Meditation Retreat in Mussoorie, Uttarakhand",
  panchkarma: "Panchakarma Treatment in Mussoorie",
  naturopathy: "Naturopathy Centre in Mussoorie",
  physiotherapy: "Physiotherapy in Mussoorie, Dehradun",
  villa: "Private Villa Stay in Mussoorie",
  luxury: "Luxury Boutique Resort in Mussoorie",
  "a-frame": "A-Frame Cottage Stay in Mussoorie",
  dining: "Organic Himalayan Dining in Mussoorie",
  "ukroots-restaurant-ayurvedic-kitchen": "Ayurvedic Restaurant in Mussoorie",
  "ukroots-gym": "Resort with Gym in Mussoorie",
  "ukroots-library": "Resort Library & Reading Retreat, Mussoorie",
  "swimming-pool": "Resort with Swimming Pool in Mussoorie",
  "jacuzzi-with-sauna": "Resort with Jacuzzi & Sauna in Mussoorie",
  "indoor-pool-with-temperature-control": "Indoor Heated Pool Resort in Mussoorie",
  "outdoor-pool-with-jacuzzi": "Outdoor Pool with Jacuzzi in Mussoorie",
  "orchard-farm": "Orchard Farm Stay in Mussoorie",
  "permaculture-farm": "Permaculture Farm Stay in Mussoorie",
  "ukroots-herbal-garden": "Himalayan Herbal Garden in Mussoorie",
  "ukroots-packages": "Mussoorie Wellness & Holiday Packages",
  "ukroots-winterline": "Mussoorie Winterline: When & Where to See It",
  gallery: "Photo Gallery: Himalayan Retreat, Mussoorie",
  experiences: "Things to Do Near Mussoorie: Experiences",
  discover: "Discover Ukroots: Motidhar, Mussoorie",
  "chandrabadni-temple-a-revered-shakti-peeth-in-uttarakhand": "Chandrabadni Temple, Tehri Garhwal: Visitor Guide",
  "dobra-chanti-bridge-indias-longest-motorable-suspension-bridge-in-the-lap-of-tehri": "Dobra Chanti Bridge, Tehri Lake: Visitor Guide",
};

const shortName = (title, slug) =>
  NAMES[slug] || title.replace(/\s*at uk\s?roots.*$/i, "").replace(/\s*\([^)]*\)/g, "").trim();

export const clip = (s, n = 155) => {
  if (s.length <= n) return s;
  return s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[\s,;:—–-]+$/, "") + "…";
};

const isText = (b) => b.t === "p" || b.t === "h5";

/* ---------- Tidy scraped blocks: drop site furniture, turn FAQ sections into real FAQs ---------- */
const tidyText = (s) =>
  s
    .replace(/(\d+ minutes)(?=[A-Z(])/g, "$1. ") // words the old site ran together
    .replace(/(Cold Therapy|Cooling Breath|Oleation)\)(?=[A-Z])/g, "$1): ")
    .replace(/(Fomentation|Therapy|Detoxification|Healing|Boost|Sleep|Rejuvenation|Hydration|Timing|Pregnancy|Conditions|Living)(?=[A-Z][a-z])/g, "$1: ")
    .replace(/\bour(?=About)/g, "our ")
    .replace(/\*\*/g, "")
    .replace(/Burns 300–600 calories naturally per session/, "Supports a healthy metabolism") // unproven figures from the old site
    .replace(/Eliminates heavy metals, pollutants, and stored toxins/, "Encourages deep sweating")
    .replace(/^Weight loss: 3–8 kg average$/, "Guidance on healthy weight")
    .replace(/&#9654;/g, "").replace(/\s+--\s+/g, " – ").replace(/\?\s*\+$/, "?").trim();

function tidy(blocks) {
  const out = [];
  let inFaq = false;
  let q = null;
  for (const raw of blocks) {
    const b = raw.x && raw.t !== "img" ? { ...raw, x: tidyText(raw.x) } : raw;
    if (b.t === "h2" && /^(post navigation|leave a reply)/i.test(b.x)) break; // WordPress comment form
    if (b.t === "h2") {
      inFaq = /\bfaqs?\b|frequently asked/i.test(b.x);
      q = null;
      if (!inFaq) out.push(b);
    } else if (!inFaq || b.t === "faq") {
      out.push(b);
      if (b.t === "faq") q = "";
    } else if (/^h[3-6]$/.test(b.t)) {
      if (b.x.endsWith("?")) q = b.x.replace(/^\d+\.\s*/, "");
      else {
        out.push({ t: "h2", x: b.x }); // closing section such as "Begin Your Yoga Journey"
        inFaq = false;
      }
    } else if (q) {
      out.push({ t: "faq", q, a: b.x });
      q = "";
    } else if (q === "") out.push(b);
    // text before the first question is only a lead-in, so it is skipped
  }
  return out;
}

/* ---------- Load everything once ---------- */
const ROOT = path.join(process.cwd(), "content");
const PAGES = new Map();
for (const dir of ["treatments", "pages", "blogs"]) {
  for (const file of fs.readdirSync(path.join(ROOT, dir)).sort()) {
    const page = JSON.parse(fs.readFileSync(path.join(ROOT, dir, file), "utf8"));
    if (page.slug === "contact-us") continue; // has its own page
    page.blocks = tidy(page.blocks).filter((b) => b.t !== "img" || SWAPS[b.x] !== null).map((b) => (b.t === "img" && SWAPS[b.x] ? { ...b, x: SWAPS[b.x] } : b));
    page.heroImage = PHOTOS[page.slug] || SWAPS[page.heroImage] || page.heroImage;
    page.name = shortName(page.title, page.slug);
    if (NAMES[page.slug] && page.title.length < page.name.length) page.title = page.name;
    page.intro = page.blocks.find((b) => isText(b) && b.x.length > 60)?.x || page.tagline;
    page.parent =
      page.section === "Treatment"
        ? Object.keys(CATEGORY_SUBS).find((c) => CATEGORY_SUBS[c].includes(page.slug)) || null
        : null;
    page.isCategory = page.slug in CATEGORY_SUBS;
    page.path =
      page.section === "Blog" ? `/blog/${page.slug}` : page.slug === "yoga" ? "/treatment/yoga" : `/${page.slug}`;
    page.seoTitle =
      SEO_TITLES[page.slug] || (page.section === "Treatment" ? `${page.name} in Mussoorie` : page.title);
    page.description = clip(page.intro.length < 70 ? `${page.name} at Ukroots, Motidhar, Mussoorie. ${page.intro}` : page.intro);
    PAGES.set(page.slug, page);
  }
}

export const getPage = (slug) => PAGES.get(slug);
export const allPages = () => [...PAGES.values()];
export const inSection = (section) => allPages().filter((p) => p.section === section);
export const allBlogs = () => inSection("Blog");

/** Sibling pages for "explore more" links. */
export function related(page) {
  if (page.section === "Treatment") {
    const cat = page.isCategory ? page.slug : page.parent;
    const slugs = cat ? CATEGORY_SUBS[cat] : Object.keys(CATEGORY_SUBS);
    return slugs.filter((s) => s !== page.slug).map(getPage);
  }
  return inSection(page.section).filter((p) => p.slug !== page.slug);
}

/** Duration / best-for facts that exist for some therapies. */
export function therapyFacts(slug) {
  for (const c of TREATMENT_CATEGORIES) {
    const hit = c.items.find((i) => i.slug === slug);
    if (hit) return { duration: hit.duration, bestFor: hit.bestFor };
  }
  return null;
}

/* ---------- Flat blocks -> semantic sections (port of FacilitySectionBuilder.cs) ---------- */
export const anchor = (s) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "").slice(0, 60);

export const splitEmoji = (s) => {
  const m = s.match(/^([^\p{L}\p{N}"“'‘(]+)\s*(.+)$/u);
  return m ? [m[1].trim(), m[2]] : ["", s];
};

export function buildSections(blocks) {
  const sections = [];
  let cur = { heading: "", body: [], items: [] };
  let item = null;
  sections.push(cur);

  const flush = () => {
    if (!item) return;
    if (item.desc.length || item.bullets.length || item.image) cur.items.push(item);
    else if (item.title) cur.body.push({ t: "h", x: item.title });
    item = null;
  };
  const blank = () => ({ title: "", desc: [], bullets: [], image: null });

  for (const { t, x } of blocks) {
    if (t === "faq") continue;
    if (t === "h2") {
      flush();
      cur = { heading: splitEmoji(x)[1].replace(/\s*:$/, ""), body: [], items: [] };
      sections.push(cur);
    } else if (t === "img") {
      flush();
      item = { ...blank(), image: x };
    } else if (t === "h3" || t === "h4") {
      if (x.endsWith(":") && item) continue; // label such as "Signature Dishes:"
      if (item?.title) flush();
      item ??= blank();
      item.title = x;
    } else if (t === "li") {
      const text = splitEmoji(x)[1];
      if (item) item.bullets.push(text);
      else cur.body.push({ t: "li", x: text });
    } else if (item) item.desc.push(x);
    else cur.body.push({ t: "p", x });
  }
  flush();
  const seen = {};
  return sections
    .filter((s) => s.heading || s.body.length || s.items.length)
    .map((s) => {
      const id = anchor(s.heading);
      seen[id] = (seen[id] || 0) + 1;
      return { ...s, id: seen[id] > 1 ? `${id}-${seen[id]}` : id };
    });
}

/* ---------- FAQs: source FAQs first, then answers built from the page's own text ---------- */
const CLINICAL = ["panchkarma", "physiotherapy", "naturopathy", "infrared-sauna-therapy"];

function listFrom(sections, re) {
  const s = sections.find((x) => re.test(x.heading));
  if (!s) return null;
  const lines = [
    ...s.body.filter((b) => b.t === "li").map((b) => b.x),
    ...s.items.flatMap((i) => (i.title ? [splitEmoji(i.title)[1]] : i.bullets)),
  ].map((l) => l.replace(/^\d+[.)]\s*/, "").replace(/[.:;]+$/, ""));
  return lines.length > 1 ? lines.slice(0, 6).join("; ") : null;
}

export function buildFaqs(page, sections) {
  const own = page.blocks.filter((b) => b.t === "faq").map(({ q, a }) => ({ q, a }));
  if (page.section !== "Treatment") return own;
  const n = page.name;
  const clinical = CLINICAL.includes(page.slug) || CLINICAL.includes(page.parent);
  const benefits = listFrom(sections, /benefit/i);
  const who = listFrom(sections, /\bwho\b|best for|ideal for|suitable/i);
  return [
    ...own,
    { q: `What is ${n}?`, a: page.intro },
    benefits && { q: `What are the benefits of ${n}?`, a: `At Ukroots, ${n} is offered to support: ${benefits}.` },
    who && { q: `Who is ${n} best for?`, a: `${who}.` },
    {
      q: `Is ${n} suitable for beginners?`,
      a: clinical
        ? `First-time guests are welcome, but ${n} should follow a personal consultation. Tell our team about any medical condition, pregnancy, recent surgery or medication, and check with your own doctor first.`
        : `Yes. Sessions are adapted to your experience, comfort and goals, so first-time guests and regular practitioners can both take part. Tell us about any injury or health condition beforehand.`,
    },
    {
      q: `Where can I try ${n} near Mussoorie or Dehradun?`,
      a: `At Ukroots Eco-Resort in Motidhar, Kaflani, near Woodstock School, Post Barloganj, Mussoorie, in the Dehradun district of Uttarakhand. Surkanda Devi Temple, Kanatal, Dhanaulti and Tehri Lake are nearby.`,
    },
    {
      q: `How do I book ${n} at Ukroots?`,
      a: `Message or call +91-8650429333 (WhatsApp available) or use the contact page. Booking ahead lets the team plan sessions around your stay.`,
    },
  ].filter(Boolean);
}
