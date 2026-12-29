// Single source of truth for business facts. Used by pages, JSON-LD, sitemap and llms.txt.
export const SITE = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ukroots.in").replace(/\/$/, ""),
  name: "Ukroots",
  legalName: "Ukroots Ayurveda & Wellness Centre Private Limited",
  tagline: "Eco Boutique Himalayan Retreat",
  description:
    "Ukroots is an eco-boutique wellness retreat in Motidhar, Mussoorie: eco-built cottages, organic food, yoga, Ayurveda and natural healing in the Himalayas.",
  phone: "+91-8650429333",
  phoneHref: "tel:+918650429333",
  email: "ukrootsbooking@gmail.com",
  whatsapp: "https://wa.me/918650429333",
  street: "Ukroots Eco-Resort, Motidhar, Kaflani, near Woodstock School, Post Barloganj",
  city: "Mussoorie",
  district: "Dehradun",
  region: "Uttarakhand",
  map: "https://www.google.com/maps/search/?api=1&query=Ukroots%20Motidhar%20Mussoorie%20Uttarakhand",
  mapEmbed: "https://www.google.com/maps?q=Motidhar%20Mussoorie%20Uttarakhand&output=embed",
  social: [
    "https://www.instagram.com/ukrootsresort/",
    "https://www.facebook.com/p/Ukroots-100070359797739/",
  ],
  updated: "2026-12-28", // bump when content changes; feeds sitemap lastmod
};

export const waLink = (text) => `${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
