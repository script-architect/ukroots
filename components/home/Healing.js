import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Pic from "@/components/Pic";
import AskCard from "./AskCard";
import LoadAhead from "./LoadAhead";

/** Desktop: windows that widen. Phones and tablets: cards that stack up as you scroll. */
export default function Healing({ intro, items, ask }) {
  return (
    <section className="heal" id="treatments">
      <LoadAhead />
      <div className="container">
        <div className="heal__head reveal"><h2>{intro.title}</h2><div><p>{intro.description}</p><Link href="/treatments" className="btn btn--outline">All treatments</Link></div></div>
        <div className="fans">
          {items.map((t, i) => (
            <Link href={t.href} className="fan" key={t.href} style={{ "--i": i }}>
              <div className="fan__pic"><Pic src={t.photo} alt={`${t.ariaLabel} at Ukroots, Mussoorie`} sizes="(max-width: 1099px) 100vw, 40vw" /><p>{t.text}</p></div>
              <h3>{t.short || t.ariaLabel}<ArrowRight size={19} aria-hidden="true" /></h3>
            </Link>
          ))}
          <AskCard className="heal__ask" {...ask} />
        </div>
      </div>
    </section>
  );
}
