import { CATEGORY_SUBS, allBlogs, getPage, inSection } from "./content";
import { abs } from "./seo";
import { SITE } from "./site";
import { homeFaqs } from "@/data/homeFaqs";

const row = (p) => `- [${p.name}](${abs(p.path)}): ${p.description}`;
const group = (title, pages) => `## ${title}\n\n${pages.map(row).join("\n")}\n`;

export const llmsHeader = `# ${SITE.name}

> ${SITE.description}

- Business: ${SITE.legalName}
- Address: ${SITE.street}, ${SITE.city}, ${SITE.district}, ${SITE.region}, India
- Phone and WhatsApp: ${SITE.phone}
- Email: ${SITE.email}
- Website: ${SITE.url}
- Nearby: Surkanda Devi Temple, Tehri Dam and Lake, Kanatal, Dhanaulti
- Booking: by WhatsApp, phone or ${abs("/booking")}
`;

export const llmsIndex = () =>
  [
    llmsHeader,
    group("Treatment categories", [...Object.keys(CATEGORY_SUBS), "infrared-sauna-therapy"].map(getPage)),
    ...Object.entries(CATEGORY_SUBS).map(([c, subs]) => group(`${getPage(c).category} therapies`, subs.map(getPage))),
    group("Accommodation", inSection("Accommodation")),
    group("Facilities", inSection("Facilities")),
    group("Organic farm", inSection("Organic Farm")),
    group("Experiences and media", inSection("Media")),
    group("Local guides", allBlogs()),
    `## Common questions\n\n${homeFaqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}\n`,
    `## Optional\n\n- [Full site text](${abs("/llms-full.txt")})\n`,
  ].join("\n");

export const text = (body) => new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
