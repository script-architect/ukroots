"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const DWELL = 7; // seconds each clip stays before the next one fades in

/**
 * `src` is the name of a clip in public/videos/loops, or several that take turns. Each clip has a
 * tall film for upright screens and a wide one for the rest. Nothing downloads until the page has
 * finished loading, and only the clip after the current one is fetched ahead.
 * Phones may refuse to start a film by themselves (low battery, data saver): the still photo stays,
 * the first tap anywhere starts it, and the button always works.
 */
export default function HeroVideo({ src }) {
  const clips = [].concat(src);
  const many = clips.length > 1;
  const [shape, setShape] = useState(null); // "tall" or "wide"; null until the button or film may show
  const [reel, setReel] = useState(null); // { now, was } positions in `clips`
  const [ahead, setAhead] = useState(false);
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(true);
  const box = useRef(null);
  const films = useRef({});
  const halted = useRef(false);

  const roll = (film) => film?.play().catch((e) => { if (e.name === "NotAllowedError") setPaused(true); });

  useEffect(() => {
    let timer;
    const start = () => {
      timer = setTimeout(() => {
        setShape(innerHeight > innerWidth ? "tall" : "wide");
        // reduced motion and data saver: only the play button
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches && !navigator.connection?.saveData) setReel({ now: 0, was: null });
      }, 700);
    };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => { clearTimeout(timer); removeEventListener("load", start); };
  }, []);

  const now = reel?.now;
  useEffect(() => {
    if (now === undefined) return;
    let inView = true;
    // no decoding while the hero is off screen
    const eye = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (!inView) films.current[now]?.pause();
      else if (!halted.current) roll(films.current[now]);
    });
    eye.observe(box.current);
    // a phone that blocked or stopped the film lets it play from a tap, or on coming back to the page
    const wake = (e) => { if (inView && !e.target.closest?.(".hero__toggle") && !halted.current && !document.hidden && films.current[now]?.paused) roll(films.current[now]); };
    const events = ["touchend", "click", "visibilitychange"];
    events.forEach((n) => document.addEventListener(n, wake, { passive: true }));
    return () => { eye.disconnect(); events.forEach((n) => document.removeEventListener(n, wake)); };
  }, [now]);

  if (!shape) return null;
  const next = reel && (now + 1) % clips.length;
  const tick = (e) => {
    if (!many) return;
    const { currentTime, duration } = e.currentTarget;
    if (currentTime > 4 && !ahead) setAhead(true);
    const film = films.current[next];
    // some phones ignore preload; playing the hidden clip makes it download
    if (film && film.readyState < 3 && film.paused) film.play().catch(() => {});
    if (currentTime < Math.min(DWELL, duration - 1) || !(film?.readyState >= 3)) return;
    film.currentTime = 0;
    film.play().then(() => { setReel({ now: next, was: now }); setAhead(false); }).catch(() => {});
  };
  const toggle = () => {
    if (!reel) return setReel({ now: 0, was: null });
    const film = films.current[now];
    halted.current = !film.paused;
    if (halted.current) { film.pause(); setPaused(true); } else roll(film);
  };
  return (
    <>
      <div className="hero__reel" ref={box} aria-hidden="true">
        {reel && clips.map((clip, i) => (i === now || i === reel.was || (ahead && i === next)) && (
          <video
            key={clip} src={`/videos/loops/${clip}-${shape}.mp4`} muted loop playsInline preload="auto" autoPlay={i === now}
            // iPhones look at the attribute, which React does not write
            ref={(el) => { if (el) { el.defaultMuted = true; films.current[i] = el; } else delete films.current[i]; }}
            className={(i === now && seen) || i === reel.was ? "on" : undefined} style={{ zIndex: i === now ? 1 : 0 }}
            onPlaying={i === now ? () => { setSeen(true); setPaused(false); } : undefined}
            onTimeUpdate={i === now ? tick : undefined}
            onTransitionEnd={i === now ? () => setReel((r) => (r.was === null ? r : { ...r, was: null })) : undefined}
          />
        ))}
      </div>
      <button type="button" className="hero__toggle" onClick={toggle} aria-label={paused ? "Play background video" : "Pause background video"}>
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </>
  );
}
