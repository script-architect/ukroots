import { createElement } from "react";
import Link from "next/link";
import Pic from "@/components/Pic";
import { digest, iconFor, parseBlend, splitLabel, splitLead } from "@/lib/visual";
import { Check, Plus } from "lucide-react";

export function Icon({ text, size = 22 }) {
  return createElement(iconFor(text), { size, strokeWidth: 1.6, "aria-hidden": true });
}

/** Keeps "A-Frame" on one line. */
export const keep = (t) => (typeof t === "string" && t.includes("A-Frame") ? t.split(/(A-Frame)/).map((x, i) => (i % 2 ? <span key={i} style={{ whiteSpace: "nowrap" }}>{x}</span> : x)) : t);

/** Longer wording stays on the page, one tap away. */
export function More({ paras, label = "Read more" }) {
  if (!paras?.length) return null;
  return (
    <details className="more">
      <summary><Plus size={16} aria-hidden="true" />{label}</summary>
      <div>{paras.map((p, i) => <p key={i}>{p}</p>)}</div>
    </details>
  );
}

export function Section({ id, tone = "", wide, className = "", children }) {
  return (
    <section className={`st ${tone && `st--${tone}`} ${className}`} id={id || undefined}>
      <div className={`container${wide ? " container--wide" : ""}`}>{children}</div>
    </section>
  );
}

export function Head({ title, paras = [], center, max = 170 }) {
  const { lead, rest } = digest(paras, max);
  return (
    <header className={`st-head${center ? " st-head--center" : ""}`}>
      <h2 className="h-section">{keep(title)}</h2>
      {lead && <p className="lead">{lead}</p>}
      <More paras={rest} />
    </header>
  );
}

/** One idea, set large, with an illustration or photograph beside it. */
export function Statement({ s, art, image, alt, flip, tone }) {
  const { lead, rest } = digest(s.paras, 220);
  return (
    <Section id={s.id} tone={tone}>
      <div className={`say${art || image ? "" : " say--solo"}${flip ? " say--flip" : ""}`}>
        {(art || image) && (
          <div className="say__art">{art || <div className="arch"><Pic src={image} alt={alt} sizes="(max-width: 860px) 100vw, 45vw" /></div>}</div>
        )}
        <div className="say__text">
          <h2 className="h-section">{keep(s.heading)}</h2>
          {lead && <p className="say__lead">{lead}</p>}
          <IconList items={s.list} />
          {s.items.length > 0 && <Rows items={s.items} compact />}
          {s.tags.length > 0 && <IconList items={s.tags} />}
          <More paras={rest} />
        </div>
      </div>
    </Section>
  );
}

export function IconList({ items, cols }) {
  if (!items?.length) return null;
  return (
    <ul className={`ilist${cols ? ` ilist--${cols}` : ""}`}>
      {items.map((x) => {
        const [t, d] = splitLabel(x);
        return <li key={x}><span className="ilist__ic"><Icon text={x} size={20} /></span><span>{d ? <><b>{t}</b>{d}</> : t}</span></li>;
      })}
    </ul>
  );
}

/** Short benefits or features: icon above a few words, separated by hairlines. */
export function Tiles({ items }) {
  return (
    <ul className="tiles">
      {items.map((x) => {
        const [t, d] = typeof x === "string" ? splitLabel(x) : [x.title, splitLead(x.desc.join(" "), 110)[0]];
        return <li key={t + d}><Icon text={`${t} ${d}`} size={28} /><b>{t}</b>{d && <span>{d}</span>}</li>;
      })}
    </ul>
  );
}

/** Editorial rows: name on the left, meaning on the right. */
export function Rows({ items, compact }) {
  return (
    <dl className={`rows${compact ? " rows--compact" : ""}`}>
      {items.map((it) => {
        const [lead, rest] = splitLead(it.desc.join(" "), 170);
        return (
          <div className="rows__row" key={it.title}>
            <dt><Icon text={`${it.title} ${lead}`} size={compact ? 20 : 26} />{it.title}</dt>
            <dd>
              {lead}
              {it.bullets.length > 0 && <ul className={it.bullets.some((b) => b.length > 60) ? "ticks" : "pills"}>{it.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              {rest && <More paras={[rest]} />}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** A real sequence. Steps sit on a climbing trail. */
export function Trail({ items, numbered = true }) {
  return (
    <ol className={`trail trail--${Math.min(items.length, 5)}${numbered ? "" : " trail--plain"}`}>
      {items.map((it, i) => {
        const [lead, rest] = splitLead(it.desc.join(" "), 150);
        return (
          <li key={it.title + i} style={{ "--i": i }}>
            <span className="trail__dot">{numbered ? i + 1 : <Icon text={`${it.title} ${lead}`} size={20} />}</span>
            {it.title && <h3>{it.title}</h3>}
            {lead && <p>{lead}</p>}
            {it.bullets.length > 0 && <ul className="ticks">{it.bullets.map((b) => <li key={b}><Check size={15} aria-hidden="true" />{b}</li>)}</ul>}
            <More paras={rest ? [rest] : []} />
          </li>
        );
      })}
    </ol>
  );
}

/** Photographs of different sizes with the words laid over them. */
export function Mosaic({ items, alt }) {
  return (
    <div className={`mosaic mosaic--${Math.min(items.length, 7)}`} data-rest={items.length > 6 ? items.length % 3 : undefined}>
      {items.map((it) => (
        <figure key={it.key || it.title || it.image}>
          <Pic src={it.image} alt={typeof it.title === "string" ? `${it.title} at Ukroots, Mussoorie` : alt} sizes="(max-width: 700px) 100vw, 50vw" />
          {it.title && (
            <figcaption>
              <h3>{it.title}</h3>
              {it.desc?.[0] && <p>{splitLead(it.desc.join(" "), 120)[0]}</p>}
              {!it.desc?.[0] && it.bullets?.length > 0 && <p>{it.bullets.join(", ")}</p>}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  );
}

/** Many therapies in little space: a picture and a name, with the details one tap away. */
export function Folds({ items, linkOf }) {
  return (
    <div className="folds">
      {items.map((it) => {
        const to = linkOf(it.title);
        return (
          <details className="fold" key={it.title}>
            <summary>{it.image ? <i><Pic src={it.image} alt="" sizes="90px" /></i> : <i className="fold__icon"><Icon text={it.title} size={24} /></i>}<b>{it.title}</b><Plus size={20} aria-hidden="true" /></summary>
            <div>
              {it.desc.map((d) => <p key={d}>{d}</p>)}
              {it.bullets.length > 0 && <ul className="ticks">{it.bullets.map((b) => <li key={b}><Check size={15} aria-hidden="true" />{b}</li>)}</ul>}
              {to && <Link href={to.path}>More about {to.name}</Link>}
            </div>
          </details>
        );
      })}
    </div>
  );
}

/** Lists side by side, such as zones, menus or crops. */
export function Columns({ items }) {
  return (
    <div className="cols">
      {items.map((it) => (
        <div className="cols__col" key={it.title}>
          {it.image && <div className="cols__pic"><Pic src={it.image} alt={`${it.title} at Ukroots, Mussoorie`} sizes="(max-width: 700px) 100vw, 33vw" /></div>}
          <h3>{it.title}</h3>
          {it.desc[0] && <p>{splitLead(it.desc[0], 130)[0]}</p>}
          <ul>{it.bullets.map((b) => { const [t, d] = splitLabel(b); return <li key={b}>{d ? <><b>{t}</b><span>{d}</span></> : t}</li>; })}</ul>
        </div>
      ))}
    </div>
  );
}

/** Radio tabs in plain CSS, so every panel is in the HTML. */
export function Tabs({ id, items }) {
  return (
    <div className="tabs">
      <fieldset>
        <legend className="sr-only">Choose one</legend>
        {items.map((it, i) => (
          <label key={it.title}><input type="radio" name={id} value={i} defaultChecked={!i} /><span>{it.tab || it.title}</span></label>
        ))}
      </fieldset>
      {items.map((it, i) => (
        <div className="tabs__panel" data-tab={i} key={it.title}>
          {it.image && <div className="tabs__pic"><Pic src={it.image} alt={`${it.title}, served at Ukroots`} /></div>}
          <div>
            <h3>{it.title}</h3>
            {it.desc[0] && <p>{splitLead(it.desc.join(" "), 200)[0]}</p>}
            <ul className="menu">{it.bullets.map((b) => { const [t, d] = splitLabel(b); return <li key={b}><b>{t}</b>{d && <span>{d}</span>}</li>; })}</ul>
          </div>
        </div>
      ))}
    </div>
  );
}

/** "A + B + C": what goes into a named ritual. */
export function Blends({ items }) {
  return (
    <div className="blends">
      {items.map((b) => (
        <div className="blend" key={b.name}>
          <h3>{b.name}</h3>
          <ul>{b.parts.map((p) => <li key={p}><span><Icon text={p} size={22} /></span>{p}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
export const blendsOf = (s) => {
  const all = [...s.list, ...s.items.map((i) => `${i.title} — ${i.desc.join(" ")}`)].map(parseBlend);
  return all.length > 1 && all.every(Boolean) ? all : null;
};

/** Programme length drawn to scale. */
export function Programs({ rows }) {
  const top = Math.max(...rows.map((r) => r.days));
  return (
    <ol className="bars">
      {rows.map((r) => (
        <li key={r.name}>
          <div className="bars__track"><i style={{ "--w": `${(r.days / top) * 100}%` }}><b>{r.days} days</b></i></div>
          <p><b>{r.name.replace(/^\d+[\s-]*days?\s*/i, "") || r.text.split(".")[0]}</b>{splitLead(r.text, 140)[0]}</p>
        </li>
      ))}
    </ol>
  );
}

export function PhotoRow({ images, alt }) {
  if (!images?.length) return null;
  return (
    <div className={`photos photos--${Math.min(images.length, 4)}`}>
      {images.slice(0, 4).map((src) => <div key={src}><Pic src={src} alt={alt} sizes="(max-width: 700px) 100vw, 50vw" /></div>)}
    </div>
  );
}
