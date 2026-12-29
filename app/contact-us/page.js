import { MapPin, Phone, Mail } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import { WhatsApp } from "@/components/BrandIcons";
import Pic from "@/components/Pic";
import { Crumbs } from "@/components/story/StoryView";
import { AreaMap } from "@/components/story/Diagrams";
import { Head, Section } from "@/components/story/Blocks";
import { SITE } from "@/lib/site";
import { meta } from "@/lib/seo";
import "@/components/pages.css";

export const metadata = meta({
  title: "Contact Us: Location, Phone & WhatsApp",
  description: "Contact Ukroots in Motidhar, Kaflani, near Woodstock School, Mussoorie. Call or WhatsApp +91-8650429333 to plan your stay or book a session.",
  path: "/contact-us", og: "contact-us",
  keywords: ["Ukroots contact number", "Ukroots address", "Motidhar Mussoorie"],
});

const WAYS = [
  { Icon: WhatsApp, title: "WhatsApp us", text: "The quickest way to plan or book", href: SITE.whatsapp },
  { Icon: Phone, title: SITE.phone, text: "Call the retreat", href: SITE.phoneHref },
  { Icon: Mail, title: SITE.email, text: "Email", href: `mailto:${SITE.email}` },
  { Icon: MapPin, title: "Motidhar, Mussoorie", text: `${SITE.street}, Dehradun, Uttarakhand`, href: SITE.map },
];

export default function Page() {
  return (
    <>
      <section className="reach">
        <div className="reach__text">
          <Crumbs ink trail={[{ label: "Home", href: "/" }, { label: "Contact Us", href: "/contact-us" }]} />
          <h1>Talk to us</h1>
          <p className="lead">Ask a question, plan a stay or book a wellness session.</p>
          <ul className="reach__ways">
            {WAYS.map(({ Icon, title, text, href }) => (
              <li key={title}><a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}><Icon size={26} /><span><b>{title}</b><span>{text}</span></span></a></li>
            ))}
          </ul>
        </div>
        <div className="reach__pic"><Pic src="/images/accommodation/wellness-eco-cottages.webp" alt="Cottage deck looking over the valley" sizes="(max-width: 960px) 100vw, 45vw" preload fetchPriority="high" /></div>
      </section>
      <Section id="write">
        <div className="write">
          <div><h2 className="h-section">Write to us</h2><p className="muted">Fill this in and WhatsApp opens with your message ready to send.</p><EnquiryForm /></div>
          <iframe className="map" title="Map showing Motidhar, Mussoorie" src={SITE.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </Section>
      <Section id="nearby" tone="alt"><Head title="What is around us" paras={["Temples, lakes and hill towns you can visit from the retreat."]} /><AreaMap /></Section>
    </>
  );
}
