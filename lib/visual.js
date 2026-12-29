import {
  Activity, Apple, Armchair, Baby, Bath, Bed, Bike, Bird, BookOpen, Brain, Building2, CalendarDays, Camera, Car, Check, ChefHat, Citrus, CloudSun, Coffee, Compass,
  Droplets, Dumbbell, Ear, Eye, Feather, Flame, Flower2, Footprints, Gauge, Hand, HeartHandshake, HeartPulse, House, Infinity as Loop, Landmark, Laptop,
  Leaf, Lock, Moon, MountainSnow, Music, Palette, PersonStanding, Pill, Recycle, Salad, Scale, ShieldCheck, Smile, Snowflake, Sofa, Soup, Sparkles, Sprout,
  Stethoscope, Sun, Sunrise, Sunset, Target, Thermometer, Timer, TreePine, Trees, Users, UtensilsCrossed, Waves, Wheat, Wifi, Wind, Zap,
} from "lucide-react";

/* ---------- Words -> icon. First match wins, so specific words come first. ---------- */
const ICONS = [
  [/wi-?fi/i, Wifi], [/laptop|desk|remote work|workation|professional|corporate|study/i, Laptop], [/photo|instagram|creator|camera/i, Camera],
  [/sunrise|morning/i, Sunrise], [/sunset|evening|winterline|dusk/i, Sunset], [/star|night|moon/i, Moon], [/sleep|insomnia/i, Moon],
  [/pregnan|postnatal|child|kids|baby/i, Baby], [/couple|partner|family|families|relationship|communit|together|loved/i, HeartHandshake],
  [/lung|breath|respirat|oxygen|airflow|air\b|breeze|sinus|nasal|mucus|congestion/i, Wind], [/heart|circulat|blood|cardio/i, HeartPulse],
  [/eye|vision|gaz/i, Eye], [/sound|music|mantra|hearing|chant|song/i, Music], [/listen/i, Ear], [/skin|glow|complexion|acne|collagen|wrinkle|hair|beauty/i, Sparkles],
  [/digest|gut|bloat|acid|stomach|constipat|appetite|liver|metabol|bowel/i, Soup], [/immun|protect|safe|hygien|resilien/i, ShieldCheck],
  [/toxin|detox|purif|cleans|lymph/i, Recycle], [/hormon|dosha|balance|harmon|constitution/i, Scale],
  [/stress|anxi|tension|overwhelm|burnout|calm|relax|peace|soothing|nervous/i, Feather], [/focus|concentrat|clarity|attention|disciplin/i, Target],
  [/mind|mental|memory|brain|emotion|thought|cognitive/i, Brain], [/mood|joy|happy|self-?(worth|esteem|compassion)/i, Smile],
  [/spine|spinal|back|posture|align|neck|shoulder|cervical/i, PersonStanding], [/joint|knee|mobility|flexib|stiff|movement|gait|walk|step|foot|heel/i, Footprints],
  [/muscle|strength|stamina|endurance|core|gym|fitness|sport|training|weight/i, Dumbbell], [/pain|inflammation|swelling|sore|injur|recover|rehab|discomfort/i, Activity],
  [/energy|vitality|boost|metabolic|electric/i, Zap], [/pool|swim|water|jacuzzi|hydro|lake|wave|spring/i, Waves], [/bath|shower|soak/i, Bath], [/rain|moist|hydrat|juice|drink|infus/i, Droplets],
  [/fire|heat|warm|steam|sauna|angithi|chulha/i, Flame], [/cold|cool|ice|snow|winter/i, Snowflake], [/temperature/i, Thermometer], [/colou?r|light\b|lighting/i, Palette],
  [/tea|coffee|caf/i, Coffee], [/chef|cook|recipe|kitchen/i, ChefHat], [/salad|diet|nutrition|vegan|gluten/i, Salad], [/fruit|apple|orchard|harvest/i, Apple], [/citrus|lemon|orange/i, Citrus],
  [/meal|food|dining|dish|thali|cuisine|bakery/i, UtensilsCrossed], [/millet|grain|bread|mandua/i, Wheat],
  [/soil|seed|compost|permacult|farm|grow/i, Sprout], [/bee|pollinat|flower|aroma|garden|bloom/i, Flower2], [/herb|plant|organic|natural|ayurved|leaf|eco|sustain/i, Leaf],
  [/forest|tree|wood|timber|deodar/i, Trees], [/pine|trail|trek|hike/i, TreePine], [/valley|mountain|himalaya|view|deck|balcony/i, MountainSnow], [/bird|wildlife|safari/i, Bird],
  [/temple|heritage|cultur|history|tradition|architect|craft|festival|stone/i, Landmark], [/library|book|read|writer|literature|learn/i, BookOpen],
  [/private|privacy|exclusive|vip|discreet/i, Lock], [/bed|linen|suite/i, Bed], [/lounge|sofa|seat|interior/i, Sofa], [/chair|cushion|comfort/i, Armchair],
  [/cottage|home|house|villa|stay|room|cabin/i, House], [/town|city|station/i, Building2], [/doctor|clinical|therapist|physio|assess|consult|expert/i, Stethoscope],
  [/medicin|remed/i, Pill], [/massage|touch|hand|oil/i, Hand], [/time|duration|session|minute/i, Timer], [/season|month|year|best time/i, CalendarDays], [/drive|road|taxi|bus|reach/i, Car],
  [/cycl|bike/i, Bike], [/sun|vitamin d/i, Sun], [/weather|climate/i, CloudSun], [/travel|explor|guide|adventure/i, Compass], [/group|guest|people|staff|friend/i, Users],
  [/habit|routine|lifestyle|long-term|sustained/i, Loop], [/pressure|pace|perform/i, Gauge], [/spirit|soul|inner|stillness|silence|aware|serenity|meditat|yoga/i, Feather],
];
export const iconFor = (text = "") => ICONS.find(([re]) => re.test(text))?.[1] || Check;

/* ---------- Words -> part of the body, for the body map ---------- */
export const REGIONS = {
  mind: "Mind", eyes: "Eyes", head: "Head & sinus", neck: "Neck & shoulders", chest: "Heart & lungs", spine: "Back & spine", belly: "Digestion",
  hips: "Hips & pelvis", arms: "Arms", joints: "Joints", muscles: "Muscles", skin: "Skin", body: "Whole body",
};
const BODY = [
  ["eyes", /\beyes?\b|vision|screen/i], ["head", /sinus|nasal|headache|migraine|\bear\b|congestion|\bhead\b/i], ["skin", /skin|glow|complexion|acne|hair|collagen|wrinkle|pigment/i],
  ["neck", /neck|cervical|shoulder/i], ["chest", /lung|breath|respirat|chest|oxygen|heart rate|cardio|circulat|blood pressure|asthma/i],
  ["belly", /digest|gut|bloat|acidity|liver|constipat|metabol|stomach|bowel|intestin|appetite|weight/i], ["hips", /hip|pelvi|menstru|fertil|pregnan|postnatal|hormon/i],
  ["spine", /spin(e|al)|back\b|posture|align|sciatica|disc/i], ["arms", /elbow|wrist|\barms?\b|\bhands?\b/i],
  ["joints", /joint|knee|arthrit|mobility|stiff|flexib|ankle|heel|gait|range of motion/i], ["muscles", /muscle|muscular|strength|stamina|endurance|coordination|balance and|tone|sore|physical tension/i],
  ["mind", /stress|anxi|calm|mind|mental|focus|concentrat|clarity|emotion|mood|sleep|memory|relax|aware|nervous|thought|peace|stillness|intuition|self-|compassion|creativ|spirit|inner|confiden|patience|discipline|connection|trust|attention|presence|anger/i],
];
export const regionOf = (text) => BODY.find(([, re]) => re.test(text))?.[0] || "body";

/* ---------- Text helpers ---------- */
export const clean = (s) => s.replace(/^[^\p{L}\p{N}"“'‘(…]+/u, "").replace(/^\d+[.)]\s+/, "").replace(/\s*:$/, "").trim();

/** "Privacy: feels like your own home" -> [title, description] */
export function splitLabel(s) {
  const m = s.match(/^([^:–—.]{3,48}?)\s*(?::|–|—|\s-\s)\s*(\S.{7,})$/u);
  return m ? [m[1].trim(), m[2][0].toUpperCase() + m[2].slice(1)] : [s, ""];
}

/** First sentence(s) up to `max` characters, and whatever is left. */
export function splitLead(text, max = 190) {
  const parts = text.match(/[^.!?]+[.!?]+["”']?(?=\s|$)|[^.!?]+$/g)?.map((x) => x.trim()) || [text];
  let lead = parts.shift();
  while (parts.length && lead.length + parts[0].length < max) lead += ` ${parts.shift()}`;
  return [lead, parts.join(" ")];
}

/** Lead line plus the rest, across several paragraphs. */
export function digest(paras, max) {
  const [first = "", ...others] = paras;
  const [lead, rest] = splitLead(first, max);
  return { lead, rest: [rest, ...others].filter(Boolean) };
}

/** "Himalayan Detox Ritual — Mud pack + Hydrotherapy + Steam" */
export function parseBlend(s) {
  const [name, desc] = splitLabel(clean(s));
  return desc.includes("+") ? { name, parts: desc.split("+").map((x) => x.trim()) } : null;
}

export const programDays = (s) => Number(s.match(/(\d+)[\s-]*day/i)?.[1]) || 0;
