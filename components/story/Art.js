import Link from "next/link";
import { getPage } from "@/lib/content";
import { YOGA_ALTITUDE, MEDITATION_ANCHORS, PANCHA_POINTS, NATURE_ELEMENTS, PHYSIO_POINTS } from "@/data/therapyMaps";
import { Figure } from "./BodyMap";
import { Icon } from "./Blocks";

/* ---------- Meditation: a small moving picture of what you attend to ---------- */
const CHAKRAS = ["#b0452f", "#cf7a35", "#d9a93f", "#6d8f5a", "#4f8a99", "#4c5a94", "#7a5a91"];
const ART = {
  breath: <><circle className="art-breath" cx="150" cy="150" r="60" /><circle className="art-breath art-breath--2" cx="150" cy="150" r="60" /><text x="150" y="146" className="art-in">Breathe in</text><text x="150" y="146" className="art-out">Breathe out</text></>,
  present: <><circle className="art-breath" cx="150" cy="150" r="60" /><circle cx="150" cy="150" r="7" className="art-solid" /><text x="150" y="196">Here, now</text></>,
  silence: <><circle cx="150" cy="150" r="96" className="art-line" pathLength="100" strokeDasharray="88 12" /><circle cx="150" cy="150" r="5" className="art-solid" /></>,
  flame: <><path className="art-flame" d="M150 70c30 44 38 62 38 84a38 38 0 0 1-76 0c0-22 14-40 38-84Z" /><path className="art-flame art-flame--in" d="M150 118c14 22 18 30 18 42a18 18 0 0 1-36 0c0-12 7-22 18-42Z" /><path className="art-line" d="M150 192v14" /><path className="art-soft" d="M118 206h64v58h-64z" /></>,
  sound: <>{[40, 66, 92, 118].map((r, i) => <circle key={r} cx="150" cy="150" r={r} className="art-wave" style={{ "--d": `${i * 0.7}s` }} />)}<path className="art-solid" d="M112 142h76c0 26-16 40-38 40s-38-14-38-40Z" /></>,
  mantra: <><g className="art-turn">{Array.from({ length: 27 }, (_, i) => { const a = (i / 27) * 2 * Math.PI; return <circle key={i} cx={(150 + 98 * Math.sin(a)).toFixed(1)} cy={(150 - 98 * Math.cos(a)).toFixed(1)} r={i ? 8 : 12} className={i % 9 ? "art-soft" : "art-solid"} />; })}</g><text x="150" y="156" className="art-big">ॐ</text></>,
  guide: <>{[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={84 + i * 20} y={150 - [18, 38, 62, 78, 56, 34, 16][i]} width="9" height={[36, 76, 124, 156, 112, 68, 32][i]} rx="4.5" className="art-bar" style={{ "--d": `${i * 0.18}s` }} />)}</>,
  forest: <><path className="art-soft" d="m70 220 34-84 34 84Zm92 0 34-84 34 84Z" /><path className="art-solid" d="m108 226 42-124 42 124Z" /><path className="art-line" d="M40 226h220M104 220v16M196 220v16M150 226v22" /></>,
  kindness: <>{[[28, "You"], [58, "Loved ones"], [88, "Others"], [118, "All beings"]].toReversed().map(([r, t], i) => <g key={t}><circle cx="150" cy="150" r={r} className="art-ring" style={{ "--o": 0.16 + i * 0.12 }} /><text x="150" y={r === 28 ? 155 : 150 - r + 20} className="art-small">{t}</text></g>)}</>,
  sun: <><circle cx="150" cy="172" r="44" className="art-flame art-rise" /><path className="art-solid" d="m30 200 50-34 36 20 44-36 40 32 30-18 40 36v44H30Z" /></>,
  chakra: <>{CHAKRAS.map((c, i) => <circle key={c} cx="150" cy={262 - i * 37} r="13" fill={c} className="art-glow" style={{ "--d": `${i * 0.5}s` }} />)}<path className="art-line" d="M150 262V40" opacity=".35" /></>,
};
const ART_ALT = {
  breath: "A circle growing and shrinking at the pace of a slow breath", present: "A still point inside a slow breath", silence: "An open circle around a single point", flame: "A candle flame",
  sound: "Sound waves spreading from a singing bowl", mantra: "A loop of mala beads around the Om symbol", guide: "The rhythm of a guiding voice", forest: "Pine trees",
  kindness: "Kindness widening from you to loved ones, others and all beings", sun: "The sun over a Himalayan ridge", chakra: "Seven energy centres from root to crown",
};
export const MeditationArt = ({ kind }) => (
  <svg className="art" viewBox="0 0 300 300" role="img" aria-label={ART_ALT[kind]}>{ART[kind]}</svg>
);

/* ---------- Panchakarma: the three doshas ---------- */
const DOSHAS = [["Vata", "Air and space", 150, 84], ["Pitta", "Fire and water", 92, 190], ["Kapha", "Earth and water", 208, 190]];
export const DoshaArt = ({ on }) => (
  <svg className="art" viewBox="0 0 300 300" role="img" aria-label={on ? `This therapy works on ${on}, one of the three doshas` : "The three doshas: Vata, Pitta and Kapha"}>
    {DOSHAS.map(([n, what, x, y]) => (
      <g key={n} className={!on || on === n ? "dosha dosha--on" : "dosha"}><circle cx={x} cy={y} r="70" /><text x={x} y={y - 2} className="art-name">{n}</text><text x={x} y={y + 18} className="art-small">{what}</text></g>
    ))}
  </svg>
);

/* ---------- Yoga: styles placed on a climb from still to strong ---------- */
const ridge = (x) => 250 - (x / 100) ** 1.35 * 190 - 8 * Math.sin(x / 6);
const RIDGE = Array.from({ length: 51 }, (_, i) => `${i * 20} ${ridge(i * 2).toFixed(1)}`).join("L");
export function YogaMini({ slug }) {
  const at = YOGA_ALTITUDE.flatMap((b) => b.styles).find(([s]) => s === slug)?.[1];
  if (at == null) return null;
  const band = YOGA_ALTITUDE.find((b) => b.styles.some(([s]) => s === slug));
  return (
    <figure className="mini">
      <svg viewBox="0 0 1000 300" role="img" aria-label={`Pace: ${band.band.toLowerCase()}`}>
        <path className="mini__hill" d={`M0 300L${RIDGE}L1000 300Z`} /><path className="mini__line" d={`M${RIDGE}`} />
        <circle cx={at * 10} cy={ridge(at)} r="34" className="mini__halo" /><circle cx={at * 10} cy={ridge(at)} r="14" className="mini__dot" />
      </svg>
      <div className="mini__scale">{YOGA_ALTITUDE.map((b) => <span key={b.band} className={b === band ? "on" : ""}>{b.band}</span>)}</div>
      <figcaption>{band.note}</figcaption>
    </figure>
  );
}

export function Altitude() {
  return (
    <div className="alt">
      <svg viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true"><path className="mini__hill" d={`M0 300L${RIDGE}L1000 300Z`} /><path className="mini__line" d={`M${RIDGE}`} vectorEffect="non-scaling-stroke" /></svg>
      <div className="alt__bands">
        {YOGA_ALTITUDE.map((b) => (
          <div key={b.band}><h3>{b.band}</h3><p>{b.note}</p><ul>{b.styles.map(([s]) => <li key={s}><Link href={getPage(s).path}>{getPage(s).name}</Link></li>)}</ul></div>
        ))}
      </div>
    </div>
  );
}

export const Anchors = () => (
  <ul className="anchors">
    {MEDITATION_ANCHORS.flatMap(([kind, label, slugs]) => slugs.map((s) => (
      <li key={s}><Link href={getPage(s).path}><MeditationArt kind={kind} /><span><small>{label}</small>{getPage(s).name}</span></Link></li>
    )))}
  </ul>
);

export const Elements = () => (
  <ul className="elements">
    {NATURE_ELEMENTS.map(([n, s, ic]) => (
      <li key={s}><Link href={getPage(s).path}><span className="elements__ic"><Icon text={ic} size={34} /></span><b>{n}</b><span>{getPage(s).name}</span></Link></li>
    ))}
  </ul>
);

/** A figure with therapies listed by the part of the body they work on. */
export function FigureMap({ kind }) {
  const pts = kind === "physio" ? PHYSIO_POINTS : PANCHA_POINTS.map((p) => ({ ...p, slugs: [p.slug] }));
  return (
    <div className="fmap">
      <Figure lit={pts.flatMap((p) => p.spots)} label="Where each therapy works on the body" />
      <ul>
        {pts.map((p) => (
          <li key={p.place} data-r={p.spots[0]}>
            <b>{p.place}</b>{p.how && <span>{p.how}</span>}
            <div>{p.slugs.map((s) => <Link key={s} href={getPage(s).path}>{getPage(s).name}</Link>)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
