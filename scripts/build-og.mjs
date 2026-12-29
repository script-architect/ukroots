// Makes 1200x630 share images (WhatsApp, Facebook, X, AI previews) from each page's hero.
// Run after adding or changing a page: npm run og
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const heroes = {
  home: "/images/hero/hero-himalaya.jpg",
  "about-us": "/images/about/about-hero.jpg",
  "contact-us": "/images/hero/hero-himalaya.jpg",
  booking: "/images/home/luxury-stay.jpg",
  treatments: "/images/treatments/yoga.jpg",
  accommodations: "/images/accommodation/village-cottages.jpg",
  facilities: "/images/home/luxury-banner.jpg",
  "organic-farm": "/images/about/farm-harvest.jpg",
  blog: "/images/home/cta-trail.jpg",
};
for (const dir of ["treatments", "pages", "blogs"])
  for (const f of fs.readdirSync(path.join("content", dir))) {
    const p = JSON.parse(fs.readFileSync(path.join("content", dir, f), "utf8"));
    heroes[p.slug] = p.heroImage;
  }

const shade = Buffer.from(
  `<svg width="1200" height="630"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
  <stop offset=".45" stop-color="#14171d" stop-opacity="0"/><stop offset="1" stop-color="#14171d" stop-opacity=".8"/>
  </linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/></svg>`,
);
const logo = await sharp("public/images/logo/ukroots-logo-white.webp").trim().resize({ height: 150 }).toBuffer();
const { width } = await sharp(logo).metadata();

fs.mkdirSync("public/og", { recursive: true });
await Promise.all(
  Object.entries(heroes).map(([slug, src]) =>
    sharp(path.join("public", src))
      .resize(1200, 630, { fit: "cover" })
      .composite([{ input: shade }, { input: logo, left: Math.round((1200 - width) / 2), top: 450 }])
      .jpeg({ quality: 72, mozjpeg: true })
      .toFile(`public/og/${slug}.jpg`),
  ),
);
console.log(`${Object.keys(heroes).length} share images written to public/og`);
