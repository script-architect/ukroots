import { Phone } from "lucide-react";
import { WhatsApp } from "@/components/BrandIcons";
import { SITE, waLink } from "@/lib/site";

/** The invitation that closes a section on phones and tablets. */
export default function AskCard({ title, text, button, message, className = "" }) {
  return (
    <div className={`ask ${className}`}>
      <h3>{title}</h3>
      <p>{text}</p>
      <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn--light"><WhatsApp size={17} /> {button}</a>
      <a href={SITE.phoneHref} className="ask__call"><Phone size={17} /> {SITE.phone}</a>
    </div>
  );
}
