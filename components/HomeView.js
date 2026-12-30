import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./home/home.css";
import "./home/pile.css";
import Pic from "./Pic";
import LaunchCard from "./LaunchCard";
import FeelingFinder from "./FeelingFinder";
import CtaBand from "./CtaBand";
import Faqs from "./Faqs";
import Opening from "./home/Opening";
import Glance from "./home/Glance";
import Stays from "./home/Stays";
import Day from "./home/Day";
import Dusk from "./home/Dusk";
import Healing from "./home/Healing";
import { AreaMap } from "./story/Diagrams";
import { homeFaqs } from "@/data/homeFaqs";

export default function HomeView({ content: c }) {
  const { journal, cta, whyBook } = c;
  return (
    <div className="home">
      <Opening hero={c.hero} stay={c.luxuryStay} />
      <Glance {...c.glance} />
      <Stays luxury={c.luxuryStay} stays={c.accommodations.stays} />
      <Day day={c.day} />
      <Dusk fire={c.fire} />
      <Healing intro={c.wellnessPhilosophy} items={c.treatments.items} ask={c.treatments.ask} />
      <FeelingFinder />

      <section className="where">
        <div className="container">
          <h2 className="reveal">Close to the sights, far from the crowds</h2>
          <AreaMap />
          <ul className="where__why">
            {whyBook.cards.map((w) => <li className="reveal" key={w.title}><h3>{w.title}</h3><p>{w.description}.</p></li>)}
          </ul>
        </div>
      </section>

      <section className="tales" id={journal.id}>
        <div className="container">
          <div className="tales__head reveal"><h2>{journal.title}</h2><p>{journal.lead}</p></div>
          <div className="tales__grid">
            {journal.posts.map((post) => (
              <Link className="tale" href={post.href} key={post.href}>
                <div className="tale__pic"><Pic src={post.image} alt={post.alt} sizes="(max-width: 860px) 100vw, 45vw" /></div>
                <h3>{post.title}</h3><p>{post.description}</p>
              </Link>
            ))}
          </div>
          <Link href={journal.ctaHref} className="tales__all">Read the journal <ArrowRight size={18} /></Link>
        </div>
      </section>

      <Faqs faqs={homeFaqs} />
      <CtaBand id={cta.id} image={cta.bgImage} title={cta.title} text={cta.description} quote={cta.quote} />
      <LaunchCard content={c.launchPopup} />
    </div>
  );
}
