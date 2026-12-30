"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Pic from "@/components/Pic";
import { still } from "@/lib/follow";

const LEAN = [-9, 7, -4, 11, -12, 5, -7, 9]; // how crooked each photo lies in the pile, in degrees

/**
 * All of Ukroots on one screen. The photos wait in a pile and deal themselves out once, by themselves,
 * when the section comes into view, so nobody has to scroll through it.
 */
export default function Glance({ title, text, prints }) {
  const ref = useRef(null);
  useEffect(() => {
    const wall = ref.current;
    if (still() || wall.getBoundingClientRect().top < innerHeight * 0.6) return;
    const tiles = [...wall.children];
    const piled = (tile, i) => {
      const x = wall.offsetWidth / 2 - tile.offsetLeft - tile.offsetWidth / 2;
      const y = Math.min(wall.offsetHeight / 2, 230) - tile.offsetTop - tile.offsetHeight / 2;
      return `translate(${x}px, ${y}px) rotate(${LEAN[i % 8]}deg) scale(.82)`;
    };
    tiles.forEach((tile, i) => { tile.style.transform = piled(tile, i); });
    const eye = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      eye.disconnect();
      tiles.forEach((tile, i) => {
        const from = piled(tile, i);
        tile.style.transform = "";
        // the top photo leaves the pile first, and each one overshoots a little before it settles
        tile.animate([{ transform: from }, { transform: "none" }], { duration: 720, delay: (tiles.length - 1 - i) * 55, easing: "cubic-bezier(.2, 1.25, .35, 1)", fill: "backwards" });
      });
    }, { rootMargin: "0px 0px -42% 0px" });
    eye.observe(wall);
    return () => { eye.disconnect(); tiles.forEach((tile) => { tile.style.transform = ""; }); };
  }, []);
  return (
    <section className="glance">
      <div className="glance__head"><h2>{title}</h2><p>{text}</p></div>
      <div className="glance__wall" ref={ref}>
        {prints.map((p) => (
          <Link href={p.href} className="tile" key={p.href}>
            <Pic src={p.image} alt={p.alt} quality={60} sizes="(max-width: 860px) 60vw, 48vw" style={p.at && { objectPosition: p.at }} />
            <h3>{p.name}</h3><ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </section>
  );
}
