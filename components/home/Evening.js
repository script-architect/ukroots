"use client";
import { useEffect, useRef } from "react";
import { clamp, ease, follow, still } from "@/lib/follow";

/**
 * The walk into evening. While the scene is held on screen, scrolling lowers the sun into the haze, the gold
 * drains out of the sky, the winterline spreads from where the sun went down, then stars, village lights and words.
 * Without JavaScript or with reduced motion the finished scene is simply there.
 */
export default function Evening({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (still()) return;
    const scene = ref.current;
    const $ = (q) => scene.querySelector(q);
    const [gold, night, sun, disc, line] = [".eve__gold", ".eve__night", ".eve__sky b", ".eve__sky i", ".wf i"].map($);
    const horizon = $(".eve__sky");
    const lights = [...scene.querySelectorAll(".wlights b")];
    const pines = [...scene.querySelectorAll(".wpine")];
    const words = [...$(".wstage__text").children];
    scene.dataset.live = "";
    return follow(scene, () => {
      const p = -scene.getBoundingClientRect().top / Math.max(200, scene.offsetHeight - innerHeight);
      const part = (from, to) => clamp((p - from) / (to - from));
      const sky = horizon.offsetHeight;
      const down = part(-0.42, 0.36);
      // the sun comes in from above, slows, and slips behind the haze
      disc.style.transform = `translate(-50%, ${((down * 1.55 - 0.5) * sky).toFixed(1)}px) scale(${(0.8 + down * 0.35).toFixed(3)}, ${(0.8 + down * 0.27).toFixed(3)})`;
      sun.style.opacity = (1 - part(0.34, 0.42)).toFixed(3);
      disc.style.setProperty("--red", part(-0.05, 0.3).toFixed(3));
      gold.style.opacity = (1 - ease(part(0.16, 0.46))).toFixed(3);
      night.style.opacity = ease(part(0.46, 0.78)).toFixed(3);
      line.style.transform = `scale(${(0.12 + ease(part(0.3, 0.58)) * 0.88).toFixed(3)}, ${(0.14 + ease(part(0.3, 0.58)) * 0.86).toFixed(3)})`;
      lights.forEach((l, i) => l.toggleAttribute("data-off", p < 0.46 + i * 0.022));
      const open = ease(part(-0.1, 0.5)).toFixed(3);
      pines.forEach((w) => w.style.setProperty("--open", open));
      words.forEach((w, i) => {
        const t = ease(part(0.56 + i * 0.06, 0.7 + i * 0.06));
        w.style.opacity = t.toFixed(3);
        w.style.translate = `0 ${((1 - t) * 34).toFixed(1)}px`;
      });
    });
  }, []);
  return <section className="dusk" ref={ref}>{children}</section>;
}

/** Everything that lies between the film and the pines: golden sky, sun, night. */
export const EveningSky = () => (
  <div className="eve" aria-hidden="true">
    <div className="eve__gold" />
    <div className="eve__sky"><b><i /></b></div>
    <div className="eve__night" />
  </div>
);
