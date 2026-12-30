"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { getImageProps } from "next/image";
import "./winterfilm.css";

// Seconds in public/videos/loops/winterline-*.mp4: the sunset melts into the winterline at CUT,
// and the last frame matches LOOP, so the sun sets once and the winterline then glows on.
const CUT = 6.2, LOOP = 8, END = 16.5;

/** Sunset turning into the winterline, with `children` over the dark hills below it. */
export default function WinterFilm({ children, className = "", first = false }) {
  const [src, setSrc] = useState(null);
  const [on, setOn] = useState(false);
  const [lit, setLit] = useState(false);
  const [paused, setPaused] = useState(false);
  const stage = useRef(null);
  const film = useRef(null);
  const bar = useRef(null);
  const halted = useRef(false);

  // fetched only when the section is about one screen away; the still photo is enough for data-saver and reduced motion
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      setSrc(`/videos/loops/winterline-${innerWidth > innerHeight ? "wide" : "tall"}.mp4`);
    }, { rootMargin: "120% 0px" });
    // the page itself comes first
    const start = () => stage.current && near.observe(stage.current);
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => { near.disconnect(); removeEventListener("load", start); };
  }, []);

  useEffect(() => {
    if (!src) return;
    const eye = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) film.current?.pause();
      else if (!halted.current) film.current?.play().catch(() => {});
    }, { threshold: 0.3 });
    eye.observe(stage.current);
    return () => eye.disconnect();
  }, [src]);

  const play = () => { halted.current = false; setPaused(false); film.current.play().catch(() => {}); };
  const toggle = () => {
    if (halted.current) return play();
    halted.current = true;
    setPaused(true);
    film.current.pause();
  };
  const jump = (t) => { film.current.currentTime = t; play(); };
  const tick = (e) => {
    const t = e.currentTarget.currentTime;
    setLit(t > CUT);
    bar.current?.style.setProperty("--a", Math.min(1, t / CUT));
    bar.current?.style.setProperty("--b", Math.max(0, Math.min(1, (t - CUT) / (END - CUT - 0.4))));
  };

  // an upright photo for phones and a wide one for screens, matching the two films
  const photo = (name, width, height, sizes) => getImageProps({ src: `/images/home/${name}.webp`, alt: "", width, height, sizes, quality: 75, ...(first ? { loading: "eager", fetchPriority: "high" } : {}) }).props;
  const tall = photo("winterline-valley-tall", 1200, 1600, "75vh");
  const wide = photo("winterline-valley", 2560, 1440, "115vw");

  return (
    <div className={`wstage ${className}`} ref={stage}>
      <div className="wf" data-lit={lit || !src || undefined}>
        <picture>
          <source media="(orientation: portrait)" srcSet={tall.srcSet} sizes="75vh" />
          <img {...wide} alt="The winterline, a glowing red band above the lights of a valley after sunset" />
        </picture>
        {src && (
          <video
            ref={film} src={src} muted playsInline preload="auto" aria-hidden="true" className={on ? "on" : undefined}
            onPlaying={() => setOn(true)} onTimeUpdate={tick}
            onEnded={(e) => { e.currentTarget.currentTime = LOOP; e.currentTarget.play().catch(() => {}); }}
          />
        )}
        <i aria-hidden="true" />
      </div>
      <div className="wstage__in">
        <div className="wstage__text">{children}</div>
        <div className="wbar" ref={bar} data-ready={on || undefined}>
          <button type="button" className="wbar__play" onClick={toggle} aria-label={paused ? "Play the winterline film" : "Pause the winterline film"}>{paused ? <Play size={15} /> : <Pause size={15} />}</button>
          <button type="button" onClick={() => jump(0)} aria-current={!lit || undefined}><span>Sunset</span></button>
          <button type="button" onClick={() => jump(CUT + 0.8)} aria-current={lit || undefined}><span>Winterline</span></button>
        </div>
      </div>
    </div>
  );
}
