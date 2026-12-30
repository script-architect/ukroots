import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import Pic from "@/components/Pic";
import LoadAhead from "./LoadAhead";
import DayRide from "./DayRide";
import AskCard from "./AskCard";

/** One day, left to right. Scrolling moves the sun, the sky and the cards. */
export default function Day({ day }) {
  return (
    <section className="day" id="day">
      <LoadAhead />
      <div className="day__stage">
        <div className="day__sun" aria-hidden="true"><i /></div>
        <svg className="day__hills" viewBox="0 0 2880 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 170 190 90l160 60 210-120 190 110 170-50 220 90 190-140 200 110 180-60 210 80 190-110 210 100 180-50 220 60 170-80 190 70v170H0Z" /></svg>
        <div className="day__strip" tabIndex={0} role="group" aria-label="A day at Ukroots, scrolls sideways">
          <header className="day__intro"><h2>{day.title}</h2><p>{day.lead}</p><span className="day__hint"><ArrowDown size={18} /> {day.hint}</span></header>
          {day.hours.map((h, i) => (
            <article className={`hour hour--${i + 1}`} key={h.time}>
              <div className="hour__pic"><Pic src={h.image} alt={h.alt} sizes="(max-width: 860px) 160vw, 44vw" /></div>
              <div className="hour__text">
                <span className="hour__time">{h.time}</span>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
                <Link href={h.href}>{h.link} <ArrowRight size={17} /></Link>
              </div>
            </article>
          ))}
          <AskCard className="day__ask" {...day.ask} />
        </div>
        <DayRide stops={["Start", ...day.hours.map((h) => h.time), "Your turn"]} />
      </div>
    </section>
  );
}
