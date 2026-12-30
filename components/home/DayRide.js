"use client";
import { useEffect, useRef, useState } from "react";
import { clamp, ease, follow } from "@/lib/follow";

const PHONE = "(max-width: 860px) and (min-height: 440px) and (prefers-reduced-motion: no-preference)";

/**
 * Phones: one window on the day. It stays still while scrolling changes the view in it, each photo rising
 * over the last, and the words below change with it. Also draws the row of stops (tap to jump).
 */
export default function DayRide({ stops }) {
  const ref = useRef(null);
  const [at, setAt] = useState(0);
  const last = stops.length - 1;

  const go = (i) => {
    const day = ref.current.closest(".day");
    scrollTo({ top: scrollY + day.getBoundingClientRect().top + ((day.offsetHeight - innerHeight) * i) / last, behavior: "smooth" });
  };

  useEffect(() => {
    const phone = matchMedia(PHONE);
    const day = ref.current.closest(".day");
    const cards = [...day.querySelector(".day__strip").children];
    const stop = follow(day, () => {
      if (!phone.matches) { cards.forEach((c) => { c.removeAttribute("style"); c.removeAttribute("data-on"); }); return; }
      const pos = clamp(-day.getBoundingClientRect().top / (day.offsetHeight - innerHeight)) * last;
      setAt(Math.round(pos));
      cards.forEach((card, i) => {
        // each stop is held for a while, then the next view rises
        card.style.setProperty("--rise", i ? ease(clamp((pos - i + 0.72) / 0.5)).toFixed(3) : 1);
        card.style.setProperty("--words", Math.min(i ? clamp((pos - i + 0.45) / 0.22) : 1, i < last ? clamp((i + 0.5 - pos) / 0.22) : 1).toFixed(3));
        card.toggleAttribute("data-on", Math.round(pos) === i);
      });
    });
    // reaching a hidden card with the keyboard brings it into view
    const focus = (e) => { const i = cards.findIndex((c) => c.contains(e.target)); if (phone.matches && i >= 0 && !cards[i].hasAttribute("data-on")) go(i); };
    day.addEventListener("focusin", focus);
    return () => { stop(); day.removeEventListener("focusin", focus); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="day__stops" ref={ref} role="group" aria-label="Jump to a time of day">
      {stops.map((s, i) => (
        <button type="button" key={s} onClick={() => go(i)} aria-label={s} aria-current={i === at ? "step" : undefined} data-past={i < at || undefined}><span>{s}</span></button>
      ))}
    </div>
  );
}
