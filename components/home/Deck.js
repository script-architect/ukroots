"use client";
import { useEffect, useRef } from "react";
import { clamp, ease, follow, still } from "@/lib/follow";

/**
 * Cards laid one on top of another by scrolling. The stacking itself is plain CSS (position: sticky), so it
 * works in every browser and at every height; this adds the feel: a card swings in level as it lands,
 * and the pile beneath it settles back.
 */
export default function Deck({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (still()) return;
    const deck = ref.current;
    const slots = [...deck.querySelectorAll(":scope > .card")];
    return follow(deck, () => {
      const top = deck.getBoundingClientRect().top;
      let flow = top;
      const landed = slots.map((slot) => {
        const rest = parseFloat(getComputedStyle(slot).top);
        const t = clamp(1 - (flow - rest) / (innerHeight - rest));
        flow += slot.offsetHeight;
        return t;
      });
      let above = 0; // how many cards lie on this one
      for (let i = slots.length - 1; i >= 0; i--) {
        const t = ease(landed[i]);
        const card = slots[i].firstElementChild;
        const lean = i ? (1 - t) * (i % 2 ? 5 : -5) : 0;
        card.style.transform = `rotate(${lean.toFixed(2)}deg) scale(${(1 - (i ? (1 - t) * 0.06 : 0) - above * 0.014).toFixed(4)})`;
        card.lastElementChild.style.opacity = Math.min(0.2, above * 0.07).toFixed(3);
        above += ease(clamp((landed[i] - 0.45) / 0.55));
      }
    });
  }, []);
  return <div className="deck" ref={ref}>{children}<div className="deck__hold" /></div>;
}
