import Link from "next/link";
import Pic from "@/components/Pic";
import Ridge from "@/components/Ridge";

/** Evening: the sun goes down, the winterline is drawn, the stars appear, the fire is lit. */
export default function Dusk({ fire }) {
  return (
    <>
      <section className="dusk">
        <div className="dusk__stage">
          <div className="dusk__sky" aria-hidden="true"><b /><s /><u /><i /></div>
          <div className="dusk__text">
            <h2>Then the winterline appears</h2>
            <p>From October to January, just after sunset, a second horizon glows above the Doon Valley. It is seen from only a few places in the world, and Ukroots is one of them.</p>
            <Link href="/ukroots-winterline" className="btn btn--light">See when to visit</Link>
          </div>
          <svg className="dusk__hills" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
            <path className="r1" d="M0 170 120 120l90 34 160-84 130 72 100-30 150 60 140-92 130 66 120-40 130 52 170-46v210H0Z" />
            <path className="r2" d="M0 220 150 170l130 40 150-72 170 70 120-34 160 48 150-70 140 58 130-30 140 24v116H0Z" />
            <path className="r3" d="M0 270 180 226l150 34 190-52 160 48 170-30 170 38 180-50 240 44v62H0Z" />
          </svg>
        </div>
      </section>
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
