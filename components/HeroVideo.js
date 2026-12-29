"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

const DWELL = 7; // seconds each clip stays before the next one fades in

/**
 * One clip loops; several take turns. Nothing downloads until the page has finished loading,
 * and only the clip after the current one is fetched ahead. Skipped only for data-saver and
 * reduced motion: browsers often rate a good connection as "3g", so that rating is not used.
 */
export default function HeroVideo({ src }) {
  const clips = [].concat(src);
  const many = clips.length > 1;
  const [reel, setReel] = useState(null); // { now, was } positions in `clips`
  const [ahead, setAhead] = useState(false);
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(false);
  const box = useRef(null);
  const films = useRef({});
  const halted = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;
    if (!many && !matchMedia("(min-width: 861px)").matches) return;
    let timer;
    const start = () => { timer = setTimeout(() => setReel({ now: 0, was: null }), innerWidth < 861 ? 2500 : 1200); };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => { clearTimeout(timer); removeEventListener("load", start); };
  }, [many]);

  const now = reel?.now;
  // no decoding while the hero is off screen
  useEffect(() => {
    if (now === undefined) return;
    const eye = new IntersectionObserver(([e]) => {
      const film = films.current[now];
      if (!e.isIntersecting) film?.pause();
      else if (!halted.current) film?.play().catch(() => {});
    });
    eye.observe(box.current);
    return () => eye.disconnect();
  }, [now]);

  if (!reel) return null;
  const next = (now + 1) % clips.length;
  const tick = (e) => {
    if (!many) return;
    const { currentTime, duration } = e.currentTarget;
    if (currentTime > 2 && !ahead) setAhead(true);
    const film = films.current[next];
    // some phones ignore preload; playing the hidden clip makes it download
    if (film && film.readyState < 3 && film.paused) film.play().catch(() => {});
    if (currentTime < Math.min(DWELL, duration - 1.6) || !(film?.readyState >= 3)) return;
    film.currentTime = 0;
    film.play().then(() => { setReel({ now: next, was: now }); setAhead(false); }).catch(() => {});
  };
  const toggle = () => {
    const film = films.current[now];
    halted.current = !film.paused;
    setPaused(halted.current);
    if (halted.current) film.pause();
    else film.play();
  };
  return (
    <>
      <div className="hero__reel" ref={box} aria-hidden="true">
        {clips.map((clip, i) => (i === now || i === reel.was || (ahead && i === next)) && (
          <video
            key={clip} src={clip} muted loop playsInline preload="auto" autoPlay={i === now}
            ref={(el) => { if (el) films.current[i] = el; else delete films.current[i]; }}
            className={(i === now && seen) || i === reel.was ? "on" : undefined} style={{ zIndex: i === now ? 1 : 0 }}
            onPlaying={() => setSeen(true)}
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
