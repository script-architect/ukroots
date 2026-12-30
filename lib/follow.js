/** Calls `draw` once per frame while the page scrolls, but only when `el` is on or near the screen. Returns a stop function. */
export function follow(el, draw) {
  let raf = 0;
  const run = () => { raf = 0; draw(); };
  const ask = () => { raf ||= requestAnimationFrame(run); };
  const off = () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); };
  const eye = new IntersectionObserver(([e]) => {
    off();
    if (e.isIntersecting) { addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); }
    ask();
  }, { rootMargin: "50% 0px" });
  eye.observe(el);
  return () => { eye.disconnect(); off(); cancelAnimationFrame(raf); };
}

export const clamp = (n) => Math.min(1, Math.max(0, n));
export const ease = (t) => t * t * (3 - 2 * t);
export const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
