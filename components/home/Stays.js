import Link from "next/link";
import { ArrowRight, Coffee, Flame, Home, MountainSnow, Sparkles, Trees } from "lucide-react";
import Pic from "@/components/Pic";

const ICONS = { mountain: MountainSnow, tree: Trees, fire: Flame, tea: Coffee, spa: Sparkles, home: Home };

export default function Stays({ luxury, stays }) {
  return (
    <section className="stays" id="stay">
      <div className="container stays__head reveal">
        <h2>{luxury.heading}</h2>
        <div>
          <p>{luxury.description}</p>
          <ul>{luxury.features.map(({ icon, label }) => { const I = ICONS[icon]; return <li key={label}><I size={20} strokeWidth={1.6} />{label}</li>; })}</ul>
        </div>
      </div>
      <div className="stays__deck">
        {stays.map((s) => (
          <article className="room" key={s.title}>
            <div className="room__pic"><Pic src={s.image} alt={`${s.alt} at Ukroots, Mussoorie`} sizes="(max-width: 860px) 150vw, 60vw" /></div>
            <div className="room__text">
              <h3>{s.title}</h3>
              <p>{s.description}.</p>
              <Link href={s.href} className="btn btn--primary">Ask about dates</Link>
              <Link href="/accommodations" className="room__all">All accommodation <ArrowRight size={17} /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
