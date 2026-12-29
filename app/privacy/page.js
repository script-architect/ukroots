import { Crumbs } from "@/components/story/StoryView";
import "@/components/pages.css";
import { SITE } from "@/lib/site";
import { meta } from "@/lib/seo";

export const metadata = meta({
  title: "Privacy Policy",
  description: "How the Ukroots website handles your information when you browse, enquire or book.",
  path: "/privacy",
});

export default function Page() {
  return (
    <section className="plain">
      <div className="container">
        <Crumbs ink trail={[{ label: "Home", href: "/" }, { label: "Privacy Policy", href: "/privacy" }]} />
        <h1>Privacy policy</h1>
        <p className="lead">This policy covers {SITE.url.replace("https://", "")}, run by {SITE.legalName}.</p>
        <div className="plain__grid">
          <div><h2>What we collect</h2><p>The website itself does not store your details. When you use the contact or booking form, your answers are placed in a WhatsApp message that you choose to send. We use what you send only to reply and to arrange your stay.</p></div>
          <div><h2>Other services</h2><p>WhatsApp, Google Maps, Instagram and Facebook handle data under their own policies when you use them. Our hosting provider may keep standard technical logs, such as IP addresses, for security.</p></div>
          <div><h2>Your choices</h2><p>You can ask us to correct or delete details you have sent by writing to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or calling <a href={SITE.phoneHref}>{SITE.phone}</a>.</p></div>
        </div>
      </div>
    </section>
  );
}
