"use client";
import { useEffect, useRef } from "react";

const W = 90, H = 195, N = 128; // a coarse picture: stretched over the screen it turns soft, like mist
const CALM = "(max-width: 860px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)";

/** Cloudy noise that repeats every N points, so it can drift for ever. */
function cloud() {
  const out = new Float32Array(N * N);
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (const [cells, weight] of [[4, 0.5], [8, 0.28], [16, 0.15], [32, 0.07]]) {
    const dots = Float32Array.from({ length: cells * cells }, rnd);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const u = (x / N) * cells, v = (y / N) * cells, i = Math.floor(u), j = Math.floor(v);
      const a = (u - i) ** 2 * (3 - 2 * (u - i)), b = (v - j) ** 2 * (3 - 2 * (v - j));
      const at = (p, q) => dots[(q % cells) * cells + (p % cells)];
      out[y * N + x] += weight * ((at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b);
    }
  }
  return out;
}

/** Phones: hill mist over the opening view. A finger pushes it aside, and it slowly drifts back. */
export default function Mist() {
  const ref = useRef(null);
  useEffect(() => {
    if (!matchMedia(CALM).matches) return;
    const canvas = ref.current;
    const ink = canvas.getContext("2d");
    const picture = ink.createImageData(W, H);
    const px = picture.data;
    const noise = cloud();
    const open = new Float32Array(W * H), dx = new Float32Array(W * H), dy = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) { px[i * 4] = 236; px[i * 4 + 1] = 234; px[i * 4 + 2] = 232; }
    const read = (x, y) => {
      const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j;
      const p = i & (N - 1), q = (i + 1) & (N - 1), r = (j & (N - 1)) * N, s = ((j + 1) & (N - 1)) * N;
      return (noise[r + p] * (1 - a) + noise[r + q] * a) * (1 - b) + (noise[s + p] * (1 - a) + noise[s + q] * a) * b;
    };
    // thin behind the name, thickest just above the hills
    const depth = Float32Array.from({ length: H }, (_, y) => {
      const t = y / H, low = Math.min(1, Math.max(0, (t - 0.4) / 0.2));
      return 0.24 * Math.max(0, 1 - Math.abs(t - 0.14) / 0.2) + 0.16 + 0.72 * low * low * (3 - 2 * low);
    });
    const push = (x, y, mx, my, size) => {
      for (let j = Math.max(0, Math.floor(y - size)); j < Math.min(H, y + size); j++) for (let i = Math.max(0, Math.floor(x - size)); i < Math.min(W, x + size); i++) {
        const far = ((i - x) ** 2 + (j - y) ** 2) / size ** 2;
        if (far >= 1) continue;
        const g = (1 - far) ** 2, k = j * W + i;
        open[k] = Math.min(1, open[k] + 0.75 * g);
        dx[k] = Math.max(-22, Math.min(22, dx[k] + mx * g));
        dy[k] = Math.max(-22, Math.min(22, dy[k] + my * g));
      }
    };
    const stroke = (from, to, size) => {
      const steps = Math.max(1, Math.ceil(Math.hypot(to[0] - from[0], to[1] - from[1]) / 3));
      for (let s = 1; s <= steps; s++) push(from[0] + ((to[0] - from[0]) * s) / steps, from[1] + ((to[1] - from[1]) * s) / steps, (to[0] - from[0]) / steps, (to[1] - from[1]) / steps, size);
    };

    let raf = 0, last = 0, t = 0, finger = null, gust = 2.6;
    const draw = (ms) => {
      raf = requestAnimationFrame(draw);
      if (ms - last < 30) return;
      const dt = Math.min(0.05, (ms - last) / 1000);
      last = ms; t += dt;
      // now and then a breeze crosses by itself, so the effect is noticed without being explained
      if (t > gust) {
        const p = (t - gust) / 1.5, q = p + dt / 1.5, way = (k) => [W * (-0.1 + 1.2 * k), H * (0.66 - 0.16 * Math.sin(k * Math.PI))];
        stroke(way(p), way(q), 15);
        if (p > 1) gust = t + 7;
      }
      const thick = 1 + 1.5 * Math.exp(-t / 1.3), heal = 0.35 ** dt * 0.9 ** dt, back = 0.45 ** dt;
      for (let y = 0, k = 0; y < H; y++) for (let x = 0; x < W; x++, k++) {
        const u = x - dx[k], v = y - dy[k];
        const n = 0.62 * read(u * 0.8 + t * 3.2 + 900, v * 1.25 + 900) + 0.38 * read(u * 1.7 - t * 4.6 + 900, v * 2.3 + t * 0.9 + 900);
        const a = Math.min(1, Math.max(0, (n - 0.36) / 0.3));
        px[k * 4 + 3] = 235 * Math.min(1, a * a * (3 - 2 * a) * depth[y] * thick * (1 - open[k]));
        open[k] *= heal; dx[k] *= back; dy[k] *= back;
      }
      ink.putImageData(picture, 0, 0);
    };

    const place = (e) => { const r = canvas.getBoundingClientRect(), f = e.touches[0]; return [((f.clientX - r.left) / r.width) * W, ((f.clientY - r.top) / r.height) * H]; };
    const down = (e) => { finger = place(e); push(...finger, 0, 0, 13); gust = t + 7; };
    const move = (e) => { const to = place(e); if (finger) stroke(finger, to, 17); finger = to; gust = t + 7; };
    const scene = canvas.closest(".open");
    scene.addEventListener("touchstart", down, { passive: true });
    scene.addEventListener("touchmove", move, { passive: true });
    const eye = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { last = performance.now(); raf = requestAnimationFrame(draw); } });
    eye.observe(canvas);
    return () => { eye.disconnect(); cancelAnimationFrame(raf); scene.removeEventListener("touchstart", down); scene.removeEventListener("touchmove", move); };
  }, []);
  return <canvas className="mist" ref={ref} width={W} height={H} aria-hidden="true" />;
}
