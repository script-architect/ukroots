import Link from "next/link";
import Pic from "@/components/Pic";
import Ridge from "@/components/Ridge";
import WinterFilm from "@/components/WinterFilm";
import Evening, { EveningSky } from "./Evening";
import "./evening.css";

/** Evening: the sun goes down, the winterline glows, the fire is lit. */
export default function Dusk({ fire }) {
  return (
    <>
      <Evening>
        <WinterFilm sky={<EveningSky />}>
          <h2>Then the winterline appears</h2>
          <p>From October to January, just after sunset, a second horizon glows above the Doon Valley. It is seen from only a few places in the world, and Ukroots is one of them.</p>
          <Link href="/ukroots-winterline" className="btn btn--light">See when to visit</Link>
        </WinterFilm>
      </Evening>
      <section className="fire">
        <div className="container fire__in">
          <div className="fire__pic">
            <div><Pic src={fire.image} alt={fire.alt} sizes="(max-width: 860px) 90vw, 46vw" /></div>
            {[12, 26, 38, 49, 57, 68, 81].map((x, i) => <i key={x} aria-hidden="true" style={{ "--x": `${x}%`, "--i": i }} />)}
          </div>
          <div className="reveal"><h2>{fire.title}</h2><p>{fire.text}</p><Link href="/experiences" className="btn btn--ghost-light">More experiences</Link></div>
        </div>
        <Ridge />
      </section>
    </>
  );
}
