import Link from "next/link";
import Pic from "./Pic";
import { WhatsApp } from "./BrandIcons";
import { waLink } from "@/lib/site";

export default function CtaBand({ image = "/images/home/cta-trail.jpg", title, text, about, quote, id }) {
  return (
    <section className="cta" id={id}>
      <div className="cta__bg"><Pic src={image} sizes="100vw" quality={60} className="drift" /></div>
      <div className="cta__inner reveal">
        <h2 className="h-display">{title}</h2>
        <p>{text}</p>
        <div className="cta__btns">
          <a
            href={waLink(`Hello Ukroots! I'd like to know more about ${about || "a stay"}.`)}
            target="_blank" rel="noopener noreferrer" className="btn btn--primary"
          >
            <WhatsApp /> Book on WhatsApp
          </a>
          <Link href="/booking" className="btn btn--ghost-light">Request Dates</Link>
        </div>
        {quote && <p className="pullquote">{quote}</p>}
      </div>
    </section>
  );
}
