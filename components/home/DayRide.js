"use client";
import { useEffect, useRef, useState } from "react";

const PHONE = "(max-width: 860px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)";

/**
 * Phones: scrolling down carries the day along, one card at a time. The movement itself is CSS;
 * this adds the row of stops (tap to jump), sideways swipes, and the movement for browsers
 * without scroll-driven animations.
 */
export default function DayRide({ stops }) {
  const ref = useRef(null);
  const [at, setAt] = useState(0);
  const last = stops.length - 1;

  const where = () => {
    const day = ref.current.closest(".day");
    const top = day.getBoundingClientRect().top;
    const run = day.offsetHeight - innerHeight;
    return { top, run, pos: Math.min(1, Math.max(0, -top / run)) * last };
  };
  const go = (i) => {
    const { top, run } = where();
    scrollTo({ top: scrollY + top + (run * Math.min(last, Math.max(0, i))) / last, behavior: "smooth" });
  };

  useEffect(() => {
    const phone = matchMedia(PHONE);
    const stage = ref.current.parentElement;
    const strip = stage.querySelector(".day__strip");
    const manual = !CSS.supports("(animation-timeline: view()) and (animation-range: contain 0% contain 100%)");
    const onScroll = () => {
      if (!phone.matches) { if (manual) strip.style.transform = ""; return; }
      const { pos } = where();
      setAt(Math.round(pos));
      if (!manual) return;
      const k = Math.floor(pos);
      const slide = k + Math.min(1, Math.max(0, (pos - k - 0.27) / 0.46));
      strip.style.transform = `translateX(calc(var(--step) * ${-slide}))`;
    };
    let from = null;
    const down = (e) => { from = [e.touches[0].clientX, e.touches[0].clientY]; };
    const up = (e) => {
      if (!from || !phone.matches) return;
      const dx = e.changedTouches[0].clientX - from[0];
      const dy = e.changedTouches[0].clientY - from[1];
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.8) go(Math.round(where().pos) + (dx < 0 ? 1 : -1));
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    stage.addEventListener("touchstart", down, { passive: true });
    stage.addEventListener("touchend", up, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      stage.removeEventListener("touchstart", down);
      stage.removeEventListener("touchend", up);
    };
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
