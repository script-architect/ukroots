import { SITE } from "./site";

export const abs = (p) => (p.startsWith("http") ? p : SITE.url + (p === "/" ? "" : p));
const ORG = { "@id": `${SITE.url}/#resort` };

const BASE_KEYWORDS = [
  "wellness retreat in Mussoorie", "eco resort Mussoorie", "boutique resort near Dehradun",
  "Ayurveda retreat Uttarakhand", "Ukroots",
];

/** Complete metadata for a page: title, description, keywords, canonical, Open Graph, Twitter. */
export function meta({ title, description, path, og = "home", keywords = [], type = "website", absolute = false }) {
  const images = [{ url: `/og/${og}.jpg`, width: 1200, height: 630, alt: title }];
  const full = absolute ? title : `${title} | ${SITE.name}`;
  return {
    title: { absolute: full },
    description,
    keywords: [...keywords, ...BASE_KEYWORDS],
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: SITE.name, locale: "en_IN", type, images },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}

/* ---------- JSON-LD builders ---------- */
export const resortLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Resort", "HealthAndBeautyBusiness"],
      ...ORG,
      name: SITE.name,
      legalName: SITE.legalName,
      slogan: SITE.tagline,
      description: SITE.description,
      url: SITE.url,
      telephone: SITE.phone,
      email: SITE.email,
      logo: abs("/images/logo/ukroots-logo.png"),
      image: ["/og/home.jpg", "/og/luxury.jpg", "/og/villa.jpg"].map(abs),
      hasMap: SITE.map,
      sameAs: SITE.social,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.street,
        addressLocality: SITE.city,
        addressRegion: SITE.region,
        addressCountry: "IN",
      },
      areaServed: ["Mussoorie", "Dehradun", "Kanatal", "Dhanaulti", "Uttarakhand"],
      amenityFeature: [
        "Swimming pool", "Indoor heated pool", "Jacuzzi", "Sauna", "Gym", "Library", "Wi-Fi",
        "Ayurvedic restaurant", "Yoga and meditation sessions", "Organic farm",
      ].map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "reservations",
        telephone: SITE.phone,
        email: SITE.email,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "en-IN",
      publisher: ORG,
    },
  ],
};

export const breadcrumbLd = (crumbs) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.label,
    item: abs(c.href),
  })),
});

export const faqLd = (faqs) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const listLd = (name, pages) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name,
  itemListElement: pages.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: abs(p.path) })),
});

export function pageLd(page) {
  const base = {
    "@context": "https://schema.org",
    name: page.name,
    description: page.description,
    url: abs(page.path),
    image: abs(`/og/${page.slug}.jpg`),
  };
  if (page.section === "Treatment")
    return { ...base, "@type": "Service", serviceType: page.category, provider: ORG, areaServed: "Mussoorie, Uttarakhand, India" };
  if (page.section === "Accommodation")
    return { ...base, "@type": "Accommodation", containedInPlace: ORG };
  if (page.section === "Blog")
    return {
      ...base, "@type": "BlogPosting", headline: page.title, author: ORG, publisher: ORG,
      mainEntityOfPage: abs(page.path), inLanguage: "en-IN",
    };
  return { ...base, "@type": "WebPage", about: ORG, isPartOf: { "@id": `${SITE.url}/#website` } };
}
