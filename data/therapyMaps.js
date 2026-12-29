// Editorial groupings behind the category diagrams. Therapists can adjust these in one place.

/** Yoga styles from stillest to strongest. `at` is 0 (still) to 100 (strong). */
export const YOGA_ALTITUDE = [
  { band: "Still", note: "Lying down or fully supported", styles: [["yoga-nidra", 4], ["restorative-yoga", 12], ["yin-yoga", 20], ["pranayama-breathwork", 25]] },
  { band: "Slow", note: "Gentle movement, long breaths", styles: [["meditation-integrated-yoga", 32], ["yoga-therapy", 38], ["sunset-yoga", 43], ["chakra-yoga", 48]] },
  { band: "Steady", note: "Standing poses at an even pace", styles: [["hatha-yoga", 54], ["himalayan-outdoor-yoga", 58], ["couples-partner-yoga", 62], ["sunrise-yoga", 66], ["detox-yoga", 72]] },
  { band: "Strong", note: "Continuous, warming, athletic", styles: [["vinyasa-flow-yoga", 82], ["ashtanga-yoga", 91], ["power-yoga", 96]] },
];

/** Meditations by what you rest your attention on. */
export const MEDITATION_ANCHORS = [
  ["breath", "Your breath", ["breath-awareness-meditationpranadhyan"]],
  ["guide", "A guiding voice", ["guided-meditation", "yoga-nidra-yogic-sleep-meditation"]],
  ["flame", "A candle flame", ["tratak-candle-gazing-meditation"]],
  ["sound", "Singing bowls", ["sound-healing-meditation"]],
  ["mantra", "A repeated mantra", ["mantra-meditation"]],
  ["present", "The present moment", ["mindfulness-meditation"]],
  ["forest", "The forest", ["forest-bathing-meditation"]],
  ["kindness", "Kindness", ["loving-kindness-meditation"]],
  ["chakra", "The energy centres", ["chakra-meditation"]],
  ["sun", "The rising or setting sun", ["sunrise-sunset-meditation"]],
  ["silence", "Silence itself", ["vipassana-inspired-silent-meditation"]],
];
export const MEDITATION_ART = Object.fromEntries(MEDITATION_ANCHORS.flatMap(([kind, , slugs]) => slugs.map((s) => [s, kind])));

/** Panchakarma: where each of the five actions works. y = height on the figure. */
export const PANCHA_POINTS = [
  { slug: "nasya-nasal-detox-therapy", place: "Head and sinuses", how: "Oils or herbal drops through the nose", spots: ["head"] },
  { slug: "vamana-therapeutic-emesis", place: "Stomach and chest", how: "Supervised emesis, for excess Kapha", spots: ["chest"], dosha: "Kapha" },
  { slug: "virechana-therapeutic-purgation", place: "Liver and intestines", how: "Supervised purgation, for excess Pitta", spots: ["belly"], dosha: "Pitta" },
  { slug: "basti-medicated-enema-therapy", place: "Colon", how: "Medicated oils and decoctions, for Vata", spots: ["hips"], dosha: "Vata" },
  { slug: "raktamokshana-blood-detox-therapy", place: "Blood and skin", how: "Localised blood cleansing, as advised", spots: ["arms"] },
];

export const NATURE_ELEMENTS = [
  ["Water", "hydrotherapy-water-based-physiotherapy", "water"], ["Earth", "mud-therapy-full-body-local-packs", "soil"], ["Heat & cold", "heat-cold-therapies", "heat"],
  ["Light", "chromotherapy-color-healing", "colour"], ["Plants", "herbal-nature-based-therapies", "herb"], ["Food", "naturopathy-diet-detox-programs", "meal"],
  ["Touch", "manipulative-physiotherapy-treatments", "massage"], ["Mind", "mind-body-healing-therapies", "mind"], ["Skin", "beauty-skin-naturopathy", "skin"],
];

export const PHYSIO_POINTS = [
  { place: "Neck and shoulders", spots: ["neck"], slugs: ["posture-correction-therapy", "manual-therapy"] },
  { place: "Chest and breathing", spots: ["chest"], slugs: ["respiratory-physiotherapy"] },
  { place: "Back and spine", spots: ["spine"], slugs: ["chiropractic-inspired-alignment", "orthopedic-physiotherapy"] },
  { place: "Pelvis and core", spots: ["hips"], slugs: ["womens-physiotherapy"] },
  { place: "Muscles", spots: ["muscles"], slugs: ["myotherapy-myodetox-therapy", "cupping-therapy-dry-wet", "electrotherapy", "sports-physiotherapy"] },
  { place: "Joints and balance", spots: ["joints"], slugs: ["heat-cold-therapies-2", "geriatric-senior-citizen-physiotherapy", "neurological-physiotherapy"] },
];
