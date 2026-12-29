import { useId } from "react";
import { Icon } from "./Blocks";
import { REGIONS, regionOf, splitLabel } from "@/lib/visual";

/* Right half of a standing figure; mirrored, then smoothed into one outline. */
const HALF = [[9, 60], [11, 74], [27, 82], [43, 90], [50, 108], [54, 138], [58, 168], [62, 200], [66, 222], [66, 240], [59, 247], [54, 238], [53, 218], [47, 190], [42, 160], [36, 124], [33, 152], [30, 182], [36, 214], [38, 246], [35, 286], [29, 322], [30, 352], [25, 388], [18, 420], [24, 436], [18, 443], [8, 440], [8, 418], [8, 380], [8, 340], [7, 300], [3, 244]];
const pts = [...HALF.map(([x, y]) => [100 + x, y]), ...HALF.toReversed().map(([x, y]) => [100 - x, y])];
const outline = pts.map((p, i) => {
  const at = (k) => pts[(k + pts.length) % pts.length];
  const [a, c, d] = [at(i - 1), at(i + 1), at(i + 2)];
  const f = (n) => n.toFixed(1);
  return `${i ? "" : `M${p[0]} ${p[1]}`}C${f(p[0] + (c[0] - a[0]) / 6)} ${f(p[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (d[0] - p[0]) / 6)} ${f(c[1] - (d[1] - p[1]) / 6)} ${c[0]} ${c[1]}`;
}).join("") + "Z";

const SPOTS = {
  mind: [[100, 26, 15]], eyes: [[93, 37, 5], [107, 37, 5]], head: [[100, 45, 9]], neck: [[100, 72, 10], [66, 92, 13], [134, 92, 13]], chest: [[88, 118, 15], [112, 118, 15]],
  spine: [[100, 100, 7], [100, 122, 7], [100, 144, 7], [100, 166, 7], [100, 188, 7]], belly: [[100, 172, 20]], hips: [[78, 218, 14], [122, 218, 14]], arms: [[45, 162, 11], [155, 162, 11]],
  joints: [[81, 324, 13], [119, 324, 13], [42, 168, 8], [158, 168, 8]], muscles: [[82, 274, 15], [118, 274, 15], [50, 126, 9], [150, 126, 9]],
};

export function Figure({ lit, label }) {
  const id = useId().replace(/\W/g, "");
  return (
    <svg className={`figure${lit.includes("skin") ? " figure--skin" : ""}${lit.includes("body") ? " figure--all" : ""}`} viewBox="20 0 160 456" role="img" aria-label={label}>
      <defs><radialGradient id={`glow-${id}`}><stop offset="0" stopColor="#f6cf8e" /><stop offset=".45" stopColor="#e0a45c" stopOpacity=".75" /><stop offset="1" stopColor="#d9825b" stopOpacity="0" /></radialGradient></defs>
      <path className="figure__body" d={outline} />
      <ellipse className="figure__body" cx="100" cy="36" rx="19" ry="25" />
      {lit.filter((r) => SPOTS[r]).map((r) => (
        <g className="spot" data-r={r} key={r}>{SPOTS[r].map(([x, y, s], i) => <circle key={i} cx={x} cy={y} r={s * 1.5} fill={`url(#glow-${id})`} />)}</g>
      ))}
    </svg>
  );
}

const Item = ({ text, r }) => {
  const [t, d] = splitLabel(text);
  return (
    <li data-r={r}>
      <Icon text={text} size={22} />
      <span>{d ? <><b>{t}</b>{d}</> : t}<em>{REGIONS[r]}</em></span>
    </li>
  );
};

/** Benefits around a figure. Pointing at a benefit lights the part of the body it relates to. */
export default function BodyMap({ items, name }) {
  const rows = items.map((text) => ({ text, r: regionOf(text) }));
  const lit = [...new Set(rows.map((x) => x.r))];
  const half = Math.ceil(rows.length / 2);
  return (
    <div className="bmap">
      <ul className="bmap__side">{rows.slice(0, half).map((x) => <Item key={x.text} {...x} />)}</ul>
      <Figure lit={lit} label={`Areas of the body ${name} focuses on: ${lit.map((r) => REGIONS[r].toLowerCase()).join(", ")}`} />
      <ul className="bmap__side">{rows.slice(half).map((x) => <Item key={x.text} {...x} />)}</ul>
    </div>
  );
}
