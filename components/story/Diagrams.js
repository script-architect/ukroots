import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./diagrams.css";
import Pic from "@/components/Pic";
import { HOME, PLACES } from "@/data/areaPlaces";
import { STAYS } from "@/data/stays";

/* ---------- Where Ukroots sits ---------- */
const X = (lon) => 70 + ((lon - 78.0) / 0.64) * 860;
const Y = (lat) => 60 + ((30.49 - lat) / 0.19) * 300;
export function AreaMap({ here }) {
  const [hx, hy] = [X(HOME[0]), Y(HOME[1])];
  return (
    <figure className="dgfig areamap">
      <svg className="dg dg--wide" viewBox="0 0 1000 420" role="img" aria-label="Schematic map of Ukroots near Mussoorie with Dehradun, Surkanda Devi, Kanatal, Tehri Lake, Dobra Chanti Bridge and Chandrabadni Temple">
        <path d="M0 330 90 296l80 26 120-70 90 34 110-60 120 52 90-34 120 44 100-30 80 26v136H0Z" fill="#dbe2d3" /><path d="M0 372 130 340l120 26 150-44 130 34 140-30 150 34 180-30v90H0Z" fill="#cbd5c1" />
        <path d="M590 118c26 28 14 52 38 74s52 26 70 58" fill="none" stroke="#8fb3b8" strokeWidth="16" strokeLinecap="round" />
        <g className="routes">{PLACES.map((p) => <path key={p.name} d={`M${hx} ${hy}Q${(hx + X(p.at[0])) / 2} ${Math.min(hy, Y(p.at[1])) - 26} ${X(p.at[0])} ${Y(p.at[1])}`} fill="none" stroke={here && p.href.endsWith(here) ? "#97794d" : "#a5ad99"} strokeWidth={here && p.href.endsWith(here) ? 3 : 1.5} strokeDasharray="5 6" />)}</g>
        {PLACES.map((p) => {
          const [x, y] = [X(p.at[0]), Y(p.at[1])];
          const on = here && p.href.endsWith(here);
          return (
            <a key={p.name} href={p.href}><circle className="pin" cx={x} cy={y} r={on ? 11 : 8} fill={on ? "#97794d" : "#55624f"} />
              <text x={p.side === "l" ? x - 16 : x} y={p.side === "l" ? y + 5 : p.side === "t" ? y - 18 : y + 30} textAnchor={p.side === "l" ? "end" : "middle"} style={{ fontWeight: on ? 600 : 400, fontSize: 17 }}>{p.name}</text></a>
          );
        })}
        <path d={`M${hx} ${hy + 4}c-22-26-26-34-26-46a26 26 0 0 1 52 0c0 12-4 20-26 46Z`} fill="#20271f" /><circle cx={hx} cy={hy - 42} r="9" fill="#efc07c" /><text x={hx} y={hy - 80} textAnchor="middle" className="t-big">Ukroots</text>
      </svg>
      <svg className="dg dg--tall" viewBox="0 0 360 372" role="img" aria-label="Schematic map of places near Ukroots. Tap a name to read about it.">
        <path d="M0 262 44 236l40 24 56-46 50 40 44-24 52 34 40-22 34 20v148H0Z" fill="#dbe2d3" /><path d="M0 318 60 294l54 24 62-32 60 30 58-22 66 24v54H0Z" fill="#cbd5c1" />
        <path d="M274 74c20 34 2 60 16 98s2 54 2 82" fill="none" stroke="#8fb3b8" strokeWidth="12" strokeLinecap="round" />
        <g className="routes">{PLACES.map((p) => <path key={p.name} d={`M110 190Q${(110 + p.tall[0]) / 2} ${Math.min(190, p.tall[1]) - 14} ${p.tall[0]} ${p.tall[1]}`} fill="none" stroke={here && p.href.endsWith(here) ? "#97794d" : "#8f987f"} strokeWidth={here && p.href.endsWith(here) ? 3 : 1.6} strokeDasharray="4 5" />)}</g>
        {PLACES.map((p) => {
          const [x, y] = p.tall;
          const on = here && p.href.endsWith(here);
          return (
            <a key={p.name} href={p.href}><circle cx={x} cy={y} r="24" fill="transparent" /><circle className="pin" cx={x} cy={y} r={on ? 10 : 8} fill={on ? "#97794d" : "#55624f"} />
              <text x={x} y={p.side === "t" || p.side === "l" ? y - 16 : y + 25} textAnchor="middle" style={{ fontWeight: on ? 700 : 500 }}>{p.name}</text></a>
          );
        })}
        <path d="M110 194c-20-24-24-31-24-42a24 24 0 0 1 48 0c0 11-4 18-24 42Z" fill="#20271f" /><circle cx="110" cy="151" r="8" fill="#efc07c" /><text x="110" y="118" textAnchor="middle" className="t-big">Ukroots</text>
      </svg>
      <figcaption>A sketch, not to scale. Ask us for driving directions and times before you travel.</figcaption>
      <ul className="areamap__list">{PLACES.map((p) => <li key={p.name}><Link href={p.href}>{p.name}</Link></li>)}</ul>
    </figure>
  );
}

/* ---------- How the winterline forms ---------- */
export const WinterlineDiagram = () => (
  <figure className="dgfig">
    <svg className="dg" viewBox="0 0 1000 470" role="img" aria-label="After sunset, warm valley air is trapped beneath cold mountain air. Sunlight scatters along the boundary and draws a second, glowing horizon.">
      <defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#39365a" /><stop offset=".5" stopColor="#a7616a" /><stop offset=".66" stopColor="#efc07c" /><stop offset=".68" stopColor="#75607c" /><stop offset="1" stopColor="#4c4a66" /></linearGradient></defs>
      <rect width="1000" height="470" rx="26" fill="url(#wl)" /><rect y="312" width="1000" height="4" fill="#fff1cf" /><circle cx="916" cy="346" r="34" fill="#f6b061" opacity=".55" />
      <path d="M0 470V376l110-52 96 40 104-66 70 58 100 44 150 14 130-30 120 34 120-24v76Z" fill="#20271f" /><path d="M296 312l14-14 18 14v14h-32Z" fill="#efc07c" />
      <g fill="#fff"><text x="46" y="70" className="t-big">Cold mountain air</text><text x="46" y="96">settles above, like a lid</text><text x="590" y="292" className="t-big">The winterline</text><text x="590" y="350" className="t-big" fontSize="18">Warm valley air</text><text x="590" y="374">stays trapped below, hazy and still</text><text x="250" y="284">Ukroots</text></g>
      <g stroke="#fff" strokeWidth="2" fill="none" opacity=".75"><path d="M130 116v60m-9-10 9 12 9-12M190 116v60m-9-10 9 12 9-12" /><path d="M752 285h60m0 0-9-6m9 6-9 6" /></g>
    </svg>
    <figcaption>Sunlight scatters along the boundary between the two layers, so a second horizon glows after the sun has set.</figcaption>
  </figure>
);
const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const Months = ({ on }) => <ol className="months" aria-label={`Best months: ${on.join(", ")}`}>{M.map((m) => <li key={m} className={on.includes(m) ? "on" : ""}><i />{m}</li>)}</ol>;

/* ---------- Food forest, in layers ---------- */
export const ForestLayers = () => (
  <figure className="dgfig">
    <svg className="dg" viewBox="0 0 1000 480" role="img" aria-label="Five layers of the food forest: fruit trees, creepers and vines, shrubs and herbs, groundcover, and root vegetables">
      <rect y="360" width="1000" height="120" fill="#8d6f4c" /><rect y="352" width="1000" height="14" fill="#5f7a4c" />
      <g fill="#5d7a52"><circle cx="190" cy="120" r="84" /><circle cx="258" cy="166" r="58" /><circle cx="122" cy="172" r="56" /></g><path d="M178 180h26v176h-26z" fill="#7a5c3e" />
      <g fill="#c9663f"><circle cx="150" cy="122" r="9" /><circle cx="214" cy="96" r="9" /><circle cx="240" cy="172" r="9" /><circle cx="186" cy="158" r="9" /></g>
      <path d="M330 356V96" stroke="#7a5c3e" strokeWidth="8" /><path d="M330 340c40-28-40-52 0-80s-40-52 0-80 -30-40 0-64" fill="none" stroke="#6f9160" strokeWidth="7" /><g fill="#86a673"><circle cx="350" cy="296" r="13" /><circle cx="312" cy="236" r="13" /><circle cx="350" cy="186" r="13" /><circle cx="316" cy="136" r="13" /></g>
      <g fill="#7d9b68"><ellipse cx="460" cy="306" rx="58" ry="52" /><ellipse cx="530" cy="322" rx="42" ry="36" /></g><g fill="#a17bb0"><circle cx="440" cy="276" r="6" /><circle cx="470" cy="262" r="6" /><circle cx="490" cy="288" r="6" /></g>
      <g fill="#93b07b">{[610, 640, 670, 700, 730].map((x) => <ellipse key={x} cx={x} cy="350" rx="20" ry="11" />)}</g>
      <g fill="#d98341"><path d="M812 362h30l-15 74Z" /><path d="M872 362h30l-15 62Z" /></g><path d="M827 362c-8-30-16-36-20-44m20 44c0-28 2-40 2-50m-2 50c8-30 14-34 20-42M887 362c-6-26-12-30-16-38m16 38c4-26 10-32 16-38" stroke="#6f9160" strokeWidth="5" fill="none" />
      <g textAnchor="middle" fill="#20231c"><text x="190" y="24" className="t-big">Fruit trees</text><text x="352" y="72" className="t-big">Vines</text><text x="490" y="232" className="t-big">Shrubs and herbs</text><text x="670" y="318" className="t-big">Groundcover</text><text x="857" y="292" className="t-big">Root vegetables</text></g>
    </svg>
    <figcaption>Each layer shelters the next, so the garden holds water, feeds itself and needs no chemicals.</figcaption>
  </figure>
);

/** "Food waste → compost" pairs. */
export const Loop = ({ items }) => (
  <ul className="loop">{items.map((x) => { const [a, b] = x.split("→").map((s) => s.trim()); return <li key={x}><span>{a}</span><ArrowRight size={24} aria-label="becomes" /><b>{b}</b></li>; })}</ul>
);

export const Flow = () => (
  <ol className="flow">
    {[["Farm", "Grown on our own land", "/images/pages/ukroots_Harvest-of-fruit.webp"], ["Kitchen", "Sattvic methods, little oil", "/images/pages/UKROOTS_Sattvic-cooking-preparation.webp"], ["Plate", "From soil to your table", "/images/pages/Ukroots_Sattvic_Food-1.webp"]].map(([n, t, src]) => (
      <li key={n}><Pic src={src} alt="" sizes="(max-width: 640px) 100vw, 33vw" /><b>{n}<small>{t}</small></b></li>
    ))}
  </ol>
);

/* ---------- Stays side by side ---------- */
export function Units() {
  const rows = [["Units", "units"], ["Setting", "setting"], ["Inside", "inside"], ["Suits", "suits"]];
  return (
    <table className="units">
      <thead><tr><td />{STAYS.map((s) => <th scope="col" key={s.name}><div><Pic src={s.image} alt={`${s.name} at Ukroots, Mussoorie`} sizes="25vw" /></div>{s.href ? <Link href={s.href}>{s.name}</Link> : s.name}</th>)}</tr></thead>
      <tbody>{rows.map(([label, k]) => <tr key={k}><th scope="row">{label}</th>{STAYS.map((s) => <td key={s.name} data-u={s.name}>{s[k]}</td>)}</tr>)}</tbody>
    </table>
  );
}
