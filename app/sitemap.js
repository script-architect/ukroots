import { allPages } from "@/lib/content";
import { abs } from "@/lib/seo";
import { SITE } from "@/lib/site";

const FIXED = [
  ["/", "home"], ["/about-us", "about-us"], ["/treatments", "treatments"], ["/accommodations", "accommodations"],
  ["/facilities", "facilities"], ["/organic-farm", "organic-farm"], ["/blog", "blog"], ["/booking", "booking"],
  ["/contact-us", "contact-us"], ["/privacy"],
];

export default function sitemap() {
  const pages = allPages().map((p) => [p.path, p.slug]);
  return [...FIXED, ...pages].map(([path, og]) => ({
    url: path === "/" ? `${SITE.url}/` : abs(path),
    lastModified: SITE.updated,
    ...(og && { images: [abs(`/og/${og}.jpg`)] }),
  }));
}
