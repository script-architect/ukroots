import Link from "next/link";
import { getImageProps } from "next/image";
import HeroVideo from "@/components/HeroVideo";
import Hills from "./Hills";
import Mist from "./Mist";

const photo = (src, width, height) => getImageProps({ src, alt: "", width, height, sizes: "100vw", quality: 60, loading: "eager", fetchPriority: "high" }).props;

/** First screen: the view opens from an arched window, then closes back into one as you scroll. */
export default function Opening({ hero, stay }) {
  const wide = photo(hero.bgImage, 2400, 1600);
  const tall = photo(hero.bgImageTall, 1000, 1600);
  return (
    <section className="open">
      <div className="open__stage">
        <div className="open__win">
          <div className="open__pic">
            <picture>
              <source media="(orientation: portrait)" srcSet={tall.srcSet} sizes="100vw" />
              <img {...wide} alt="" className="open__still" />
            </picture>
            <HeroVideo src={hero.videos} />
            <Mist />
          </div>
          <h1 className="open__word">
            <span className="sr-only">Ukroots, an eco-boutique Himalayan wellness retreat in Mussoorie</span>
            <span aria-hidden="true">{[...hero.title].map((l, i) => <i key={i} style={{ "--i": i }}>{l}</i>)}</span>
          </h1>
          <Hills />
          <div className="open__foot">
            <p>{hero.subtitle}</p>
            <div>
              <Link href="/booking" className="btn btn--light">Plan your stay</Link>
              <a href="#day" className="btn btn--ghost-light">See a day here</a>
            </div>
          </div>
        </div>
        <div className="open__say">
          <h2>{stay.lead.split(" ").map((w, i) => <span key={i} style={{ "--i": i }}>{w} </span>)}</h2>
          <p>{hero.description}</p>
        </div>
      </div>
    </section>
  );
}
