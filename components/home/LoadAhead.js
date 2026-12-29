"use client";
import { useEffect, useRef } from "react";

/** Photos in a sideways strip only count as "near" once visible, so fetch them all when the section approaches. */
export default function LoadAhead() {
  const ref = useRef(null);
  useEffect(() => {
    const box = ref.current.parentElement;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      box.querySelectorAll("img").forEach((img) => { img.loading = "eager"; });
      io.disconnect();
    }, { rootMargin: "1200px" });
    io.observe(box);
    return () => io.disconnect();
  }, []);
  return <span ref={ref} hidden />;
}
