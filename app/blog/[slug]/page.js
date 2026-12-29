import { notFound } from "next/navigation";
import ArticleView from "@/components/story/ArticleView";
import { allBlogs, getPage } from "@/lib/content";
import { meta } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => allBlogs().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const p = getPage((await params).slug);
  if (!p) return {};
  return meta({
    title: p.seoTitle, description: p.description, path: p.path, og: p.slug, type: "article",
    keywords: [p.name, "places to visit near Mussoorie", "Uttarakhand travel guide"],
  });
}

export default async function Page({ params }) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  return <ArticleView page={page} />;
}
