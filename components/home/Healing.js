import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Pic from "@/components/Pic";
import AskCard from "./AskCard";
import Deck from "./Deck";
import LoadAhead from "./LoadAhead";

/** Six kinds of care as a pile of cards: scrolling lays each one on the last, and every title stays in view. */
export default function Healing({ intro, items, ask }) {
  return (
    <section className="heal" id="treatments">
      <LoadAhead />
      <div className="container heal__head reveal"><h2>{intro.title}</h2><div><p>{intro.description}</p><Link href="/treatments" className="btn btn--outline">All treatments</Link></div></div>
      <Deck>
        {items.map((t, i) => {
          const name = t.short || t.ariaLabel;
          return (
            <div className="card" key={t.href} style={{ "--i": i }}>
              <Link href={t.href} className="card__in">
                <h3>{name}<ArrowRight size={19} aria-hidden="true" /></h3>
                <div className="card__pic"><Pic src={t.photo} alt={t.alt} sizes="(max-width: 860px) 160vw, 60vw" /></div>
                <div className="card__text"><p>{t.text}</p><span className="btn">More about {name}</span></div>
                <i className="card__shade" />
              </Link>
            </div>
          );
        })}
        {/* lies over the whole pile, so none of the titles above can be mistaken for its own */}
        <div className="card" style={{ "--i": 0 }}>
          <div className="card__in card__in--ask">
            <AskCard {...ask} />
            <div className="card__pic"><Pic src={ask.image} alt={ask.alt} sizes="50vw" /></div>
            <i className="card__shade" />
          </div>
        </div>
      </Deck>
    </section>
  );
}
