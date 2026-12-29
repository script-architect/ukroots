import TreatmentsHubView from "@/components/treatments/TreatmentsHubView";
import JsonLd from "@/components/JsonLd";
import { inSection } from "@/lib/content";
import { breadcrumbLd, listLd, meta } from "@/lib/seo";

export const metadata = meta({
  title: "Wellness Treatments & Therapies in Mussoorie",
  description: "Yoga, meditation, Panchakarma, naturopathy, physiotherapy and infrared sauna at Ukroots, Mussoorie. Compare 50+ therapies by goal and duration.",
  path: "/treatments", og: "treatments",
  keywords: ["Ayurveda treatments Mussoorie", "Panchakarma Uttarakhand", "naturopathy centre Mussoorie", "yoga therapy Dehradun"],
});

export default function TreatmentsPage() {
  return (
    <>
      <TreatmentsHubView />
      <JsonLd data={listLd("Ukroots treatments and therapies", inSection("Treatment"))} />
      <JsonLd data={breadcrumbLd([{ label: "Home", href: "/" }, { label: "Treatments", href: "/treatments" }])} />
    </>
  );
}
