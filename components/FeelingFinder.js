import Link from "next/link";
import "./finder.css";
import Pic from "./Pic";
import { clip, getPage } from "@/lib/content";

const FEELINGS = [
  ["sleep deeper", ["yoga-nidra", "restorative-yoga", "sound-healing-meditation"]],
  ["ease stiffness", ["manual-therapy", "posture-correction-therapy", "infrared-sauna-therapy"]],
  ["quiet my mind", ["mindfulness-meditation", "forest-bathing-meditation", "tratak-candle-gazing-meditation"]],
  ["feel lighter", ["detox-yoga", "naturopathy-diet-detox-programs", "mud-therapy-full-body-local-packs"]],
  ["build strength", ["power-yoga", "ashtanga-yoga", "sports-physiotherapy"]],
  ["reconnect together", ["couples-partner-yoga", "loving-kindness-meditation", "sunrise-sunset-meditation"]],
];

/** Pick a feeling, see therapies. Pure CSS (radio + :has), so every link is in the HTML for crawlers. */
export default function FeelingFinder() {
  return (
    <section className="finder" id="finder">
      <div className="container finder__in">
        <fieldset className="finder__tabs">
          <legend>I came to the mountains to</legend>
          {FEELINGS.map(([label], i) => (
            <label key={label}><input type="radio" name="feeling" value={i} defaultChecked={i === 0} /><span>{label}</span></label>
          ))}
        </fieldset>
        <div className="finder__panels">
          {FEELINGS.map(([label, slugs], i) => (
            <div className="finder__panel" data-panel={i} key={label}>
              {slugs.map(getPage).map((p) => (
                <Link href={p.path} className="finder__card" key={p.slug}>
                  <span className="finder__pic"><Pic src={p.heroImage} alt={`${p.name} at Ukroots, Mussoorie`} sizes="(max-width: 700px) 40vw, 22vw" /></span>
                  <span className="finder__text"><b>{p.name}</b><span>{clip(p.tagline || p.intro, 80)}</span></span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
