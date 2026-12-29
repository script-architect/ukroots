"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function Lightbox({ photos }) {
  const box = useRef(null);
  const [at, setAt] = useState(null);
  const step = (d) => setAt((i) => (i + d + photos.length) % photos.length);
  const open = (i) => { setAt(i); box.current.showModal(); };
  const p = photos[at ?? 0];
  return (
    <>
      <ul className="album">
        {photos.map((x, i) => (
          <li key={x.src} style={{ "--r": x.w / x.h }}>
            <button type="button" onClick={() => open(i)} aria-label={`Open photo: ${x.text}`}><Image src={x.src} alt={x.text} width={x.w} height={x.h} sizes="(max-width: 700px) 100vw, 50vw" /><span>{x.text}</span></button>
          </li>
        ))}
      </ul>
      <dialog ref={box} className="viewer" aria-label="Photo viewer" onClose={() => setAt(null)} onClick={(e) => e.target === box.current && box.current.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        {at !== null && (
          <>
            <figure key={p.src}><Image src={p.src} alt={p.text} width={p.w} height={p.h} sizes="90vw" /><figcaption>{p.text} <span>{at + 1} of {photos.length}</span></figcaption></figure>
            <button type="button" className="viewer__x" aria-label="Close" onClick={() => box.current.close()}><X /></button>
            <button type="button" className="viewer__l" aria-label="Previous photo" onClick={() => step(-1)}><ChevronLeft /></button>
            <button type="button" className="viewer__r" aria-label="Next photo" onClick={() => step(1)}><ChevronRight /></button>
          </>
        )}
      </dialog>
    </>
  );
}
