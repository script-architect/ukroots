"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { getImageProps } from "next/image";
import "./winterfilm.css";

// where the valley lights come on, in % of the picture
const LIGHTS = [[31, 63], [58, 65], [45, 61], [70, 62], [38, 67], [64, 69], [23, 66], [52, 63.5], [78, 66], [48, 69.5], [34, 60.5], [67, 65.5]];

/** The winterline glowing over the valley lights, with `children` over the dark hills below it and `sky` in front of the film. */
export default function WinterFilm({ children, sky, className = "", first = false }) {
  const [src, setSrc] = useState(null);
  const [on, setOn] = useState(false);
  const [paused, setPaused] = useState(false);
  const stage = useRef(null);
  const film = useRef(null);
  const halted = useRef(false);

  // fetched only when the section is about one screen away; the still photo is enough for data-saver and reduced motion
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData) return;
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      setSrc(`/videos/loops/winterline-glow-${innerWidth > innerHeight ? "wide" : "tall"}.mp4`);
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

  const toggle = () => {
    halted.current = !halted.current;
    setPaused(halted.current);
    if (halted.current) film.current.pause();
    else film.current.play().catch(() => {});
  };

  // the view shifts a little with the mouse, near things more than far ones
  const look = (e) => {
    if (e.pointerType !== "mouse") return;
    stage.current.style.setProperty("--px", (e.clientX / innerWidth - 0.5).toFixed(3));
    stage.current.style.setProperty("--py", (e.clientY / innerHeight - 0.5).toFixed(3));
  };

  // an upright photo for phones and a wide one for screens, matching the two films
  const photo = (name, width, height, sizes) => getImageProps({ src: `/images/home/${name}.webp`, alt: "", width, height, sizes, quality: 75, ...(first ? { loading: "eager", fetchPriority: "high" } : {}) }).props;
  const tall = photo("winterline-valley-tall", 1200, 1600, "75vh");
  const wide = photo("winterline-valley", 2560, 1440, "115vw");

  return (
    <div className={`wstage ${className}`} ref={stage} onPointerMove={look}>
      <div className="wf">
        <picture>
          <source media="(orientation: portrait)" srcSet={tall.srcSet} sizes="75vh" />
          <img {...wide} alt="The winterline, a glowing red band above the lights of a valley after sunset" />
        </picture>
        {src && <video ref={film} src={src} muted loop playsInline preload="auto" aria-hidden="true" className={on ? "on" : undefined} onPlaying={() => setOn(true)} />}
        <i aria-hidden="true" />
        <div className="wmist" aria-hidden="true" />
        <div className="wlights" aria-hidden="true">{LIGHTS.map(([x, y], n) => <b key={n} style={{ left: `${x}%`, top: `${y}%`, "--n": n }} />)}</div>
      </div>
      {sky}
      <div className="wpine" aria-hidden="true" /><div className="wpine wpine--r" aria-hidden="true" />
      <div className="wstage__text">{children}</div>
      {on && <button type="button" className="hero__toggle" onClick={toggle} aria-label={paused ? "Play the winterline film" : "Pause the winterline film"}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>}
    </div>
  );
}
