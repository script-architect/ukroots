import { notFound } from "next/navigation";
import TherapyView from "@/components/story/TherapyView";
import StoryView from "@/components/story/StoryView";
import GalleryView from "@/components/GalleryView";
import PackagesView from "@/components/PackagesView";
import { allPages, getPage } from "@/lib/content";
import { meta } from "@/lib/seo";

const SPECIAL = { gallery: GalleryView, "ukroots-packages": PackagesView };

export const dynamicParams = false; // unknown slugs are real 404s

// Yoga lives at /treatment/yoga and posts at /blog/*, as on the original site.
export const generateStaticParams = () =>
  allPages().filter((p) => p.section !== "Blog" && p.slug !== "yoga").map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const p = getPage((await params).slug);
  if (!p) return {};
  return meta({
    title: p.seoTitle, description: p.description, path: p.path, og: p.slug,
    keywords: [`${p.name} in Mussoorie`, `${p.name} Uttarakhand`, `${p.name} near Dehradun`, p.category],
  });
}

export default async function Page({ params }) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  const View = page.section === "Treatment" ? TherapyView : SPECIAL[page.slug] || StoryView;
  return <View page={page} />;
}
