import EnquiryForm from "@/components/EnquiryForm";
import { Crumbs } from "@/components/story/StoryView";
import { SITE } from "@/lib/site";
import { meta } from "@/lib/seo";
import "@/components/pages.css";

export const metadata = meta({
  title: "Book Your Stay in Mussoorie",
  description: "Request dates at Ukroots, Motidhar, Mussoorie. Choose a cottage, villa, luxury room or A-frame and we'll confirm availability and rates on WhatsApp.",
  path: "/booking", og: "booking",
  keywords: ["book resort in Mussoorie", "Mussoorie resort booking", "Ukroots booking"],
});

const STAYS = [
  ["Village Cottage", "/images/accommodation/village-cottages.jpg"], ["Wellness Eco Cottage", "/images/accommodation/wellness-eco-cottages.webp"], ["Villa", "/images/pages/ukroots_Luxury-Villas.webp"],
  ["Luxury", "/images/pages/ukroots_Luxury-Suites.webp"], ["A-Frame", "/images/pages/ukroots_A-Frame-Cottages.webp"],
];

export default function Page() {
  return (
    <section className="bookwrap">
      <div className="container">
        <Crumbs ink trail={[{ label: "Home", href: "/" }, { label: "Booking", href: "/booking" }]} />
        <h1>Book your stay</h1>
        <p className="lead">Pick a place to sleep, add your dates, and send. No payment is taken here.</p>
        <div className="bookwrap__in">
          <EnquiryForm booking stays={STAYS} />
          <aside className="nextup">
            <h2>What happens next</h2>
            <ol>
              <li><b>WhatsApp opens</b>Your request is already written. Press send.</li>
              <li><b>We check your dates</b>We reply with availability and the rate.</li>
              <li><b>You confirm</b>Nothing is booked until you say yes.</li>
            </ol>
            <p>Prefer to talk? <a href={SITE.phoneHref}><b>{SITE.phone}</b></a></p>
          </aside>
        </div>
      </div>
    </section>
  );
}
