import { allPages } from "@/lib/content";
import { abs } from "@/lib/seo";
import { llmsHeader, text } from "@/lib/llms";

export const dynamic = "force-static";

const MARK = { h2: "### ", h3: "#### ", h4: "#### ", li: "- " };
const line = (b) => (b.t === "img" ? null : b.t === "faq" ? `**${b.q}** ${b.a}` : (MARK[b.t] || "") + b.x);

export const GET = () =>
  text(
    [
      llmsHeader,
      ...allPages().map((p) => [`## ${p.title}`, `URL: ${abs(p.path)}`, p.tagline, ...p.blocks.map(line)].filter(Boolean).join("\n\n")),
    ].join("\n\n---\n\n"),
  );
