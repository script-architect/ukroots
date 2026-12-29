// Tells Bing (which also feeds ChatGPT search and Copilot), Yandex and others that pages changed.
// Run after each deploy: npm run indexnow
import fs from "node:fs";

const site = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.ukroots.in").replace(/\/$/, "");
const key = fs.readdirSync("public").find((f) => /^[a-f0-9]{32}\.txt$/.test(f)).replace(".txt", "");
const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error(`No URLs found in ${site}/sitemap.xml. Is the new site deployed?`);
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
