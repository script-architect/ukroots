import Link from "next/link";
import Image from "next/image";
import Ridge from "./Ridge";
import { WhatsApp, Instagram, Facebook } from "./BrandIcons";
import { SITE } from "@/lib/site";

const COLS = [
  ["Wellness", [["Yoga", "/treatment/yoga"], ["Meditation", "/meditation"], ["Panchakarma", "/panchkarma"], ["Naturopathy", "/naturopathy"], ["Physiotherapy", "/physiotherapy"], ["Infrared Sauna", "/infrared-sauna-therapy"]]],
  ["Stay & Explore", [["Accommodation", "/accommodations"], ["Facilities", "/facilities"], ["Organic Farm", "/organic-farm"], ["Packages", "/ukroots-packages"], ["Discover", "/discover"], ["Journal", "/blog"]]],
  ["Nearby", [["Surkanda Devi Temple", "/blog/surkanda-devi-temple"], ["Tehri Dam & Lake", "/blog/tehri-dam-lake-adventure-from-engineering-marvels-to-water-thrills-in-uttarakhand"], ["Kanatal", "/blog/kanatal-a-hidden-jewel-in-uttarakhands-highlands"], ["Mussoorie", "/blog/mussoorie-the-queen-of-hills"]]],
];

const BUILD_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <Ridge color="var(--bg-dark)" />
      <div className="container footer__grid">
        <div>
          <Image src="/images/logo/ukroots-logo-white.webp" alt="Ukroots" width={110} height={110} />
          <p>A thoughtful eco-boutique Himalayan retreat in Motidhar, Mussoorie, where conscious luxury meets natural healing.</p>
          <div className="footer__social">
            <a href={SITE.social[0]} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a>
            <a href={SITE.social[1]} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook /></a>
            <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsApp /></a>
          </div>
        </div>
        {COLS.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2>{title}</h2>
            <ul>{links.map(([label, href]) => <li key={href}><Link href={href} prefetch={false}>{label}</Link></li>)}</ul>
          </nav>
        ))}
        <address>
          <h2>Contact</h2>
          <p>{SITE.street}, Mussoorie, Dehradun, Uttarakhand, India</p>
          <p><a href={SITE.phoneHref}>{SITE.phone}</a><br /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </address>
      </div>
      <div className="container footer__base">
        <span>© {BUILD_YEAR} {SITE.legalName}</span>
        <Link href="/privacy" prefetch={false}>Privacy Policy</Link>
      </div>
    </footer>
  );
}
