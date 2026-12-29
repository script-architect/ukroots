import Link from "next/link";
import Pic from "./Pic";
import CtaBand from "./CtaBand";
import { FullHero } from "./story/StoryView";
import { IconList, Mosaic, Rows, Section } from "./story/Blocks";
import "./pages.css";

const Quote = ({ children }) => <blockquote className="bigquote reveal"><p>{children}</p></blockquote>;

/** Eat, rest, move: the three things Ayurveda lines up with your body type. */
const Triad = () => (
  <svg className="triad" viewBox="0 0 420 380" role="img" aria-label="Ayurveda brings what you eat, how you rest and how you move into line with your body type">
    <g fill="none" stroke="#97794d" strokeWidth="2"><circle cx="210" cy="118" r="92" /><circle cx="132" cy="248" r="92" /><circle cx="288" cy="248" r="92" /></g>
    <circle cx="210" cy="206" r="44" fill="#55624f" />
    <g textAnchor="middle" className="t-big"><text x="210" y="92">Eat</text><text x="116" y="276">Rest</text><text x="304" y="276">Move</text></g>
    <g textAnchor="middle" fill="#fff"><text x="210" y="202">your</text><text x="210" y="222">body type</text></g>
  </svg>
);

export default function About({ content: c }) {
  const trail = [{ label: "Home", href: "/" }, { label: "About Us", href: "/about-us" }];
  const row = (x) => ({ title: x.title, desc: [x.description], bullets: [], image: x.image });
  return (
    <>
      <FullHero image={c.hero.image} trail={trail} title={c.hero.title} tag={c.hero.subtitle} facts={c.hero.facts} about="Ukroots" cta="Say hello" />
      <Section id="story">
        <div className="say">
          <div className="say__art"><div className="arch"><Pic src={c.story.image} alt={c.story.alt} sizes="(max-width: 860px) 100vw, 45vw" /></div></div>
          <div><h2 className="h-section">{c.story.title}</h2><p className="say__lead">{c.story.lead}</p><p>{c.story.body}</p></div>
        </div>
      </Section>
      <Section id="land" tone="dark">
        <div className="landq"><Quote>{c.philosophy.land.quote}</Quote><div className="landq__pic"><Pic src={c.philosophy.land.image} alt={c.philosophy.land.alt} /></div><p>{c.philosophy.land.p1}</p></div>
      </Section>
      <Section id="people">
        <div className="say say--flip">
          <div className="say__art"><div className="arch"><Pic src={c.philosophy.people.image} alt={c.philosophy.people.alt} sizes="(max-width: 860px) 100vw, 45vw" /></div></div>
          <div><h2 className="h-section">{c.philosophy.people.heading}</h2><p className="say__lead">{c.philosophy.people.p1}</p><p className="handline">{c.philosophy.people.quote}</p></div>
        </div>
      </Section>
      <Section id="different" tone="alt"><h2 className="h-section">{c.differences.title}</h2><div className="gap-sm"><Mosaic items={c.differences.cards.map(row)} alt="Ukroots" /></div></Section>
      <Section id="ayurveda"><div className="duo"><Triad /><div><h2 className="h-section">{c.ayurveda.title}</h2><p className="say__lead">{c.ayurveda.p2}</p><p className="handline">{c.ayurveda.highlight}</p><Link href="/treatments" className="btn btn--outline">See the treatments</Link></div></div></Section>
      <Section id="cafe" tone="alt"><div className="rowsplit"><div className="cafe"><h2 className="h-section">{c.cafe.title}</h2><p className="lead">{c.cafe.lead}</p><div className="cafe__pic"><Pic src={c.cafe.image} alt={c.cafe.alt} /></div></div><div><Rows items={c.cafe.pillars.map(row)} /><p className="handline">{c.cafe.quote}</p></div></div></Section>
      <Section id="beyond" tone="dark"><h2 className="h-section">{c.experiences.title}</h2><div className="gap-sm"><Mosaic items={c.experiences.cards.map(row)} alt="Ukroots" /></div></Section>
      <Section id="for-you"><div className="fit"><div className="fit__pic arch arch--left"><Pic src={c.whoFindsHome.image} alt={c.whoFindsHome.alt} /></div><div><h2 className="h-section">{c.whoFindsHome.title}</h2><IconList items={c.whoFindsHome.items} /></div></div></Section>
      <CtaBand image={c.promise.bgImage} title={c.promise.title} text={c.promise.description} about="Ukroots" />
    </>
  );
}
