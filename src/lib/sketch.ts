/**
 * Sketch helpers — deterministic "hand-drawn" path generators.
 * A seeded PRNG keeps wobble stable between renders (no jitter on re-render, SSR-safe).
 */

export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/** A slightly wobbly line from (x1,y1) to (x2,y2) as a quadratic path segment. */
function wobblyLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  rand: () => number,
  amp: number,
  moveTo: boolean,
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const mid = (rand() - 0.5) * 2 * amp;
  const cx = (x1 + x2) / 2 + nx * mid;
  const cy = (y1 + y2) / 2 + ny * mid;
  return `${moveTo ? `M${r1(x1)} ${r1(y1)} ` : ""}Q${r1(cx)} ${r1(cy)} ${r1(x2)} ${r1(y2)}`;
}

/**
 * A sketchy rectangle path. Drawn as two overlapping passes so the corners
 * overshoot slightly, like a real pen.
 */
export function sketchRect(w: number, h: number, seed = 1, amp = 1.6, inset = 2): string {
  const rand = rng(seed);
  const o = () => (rand() - 0.5) * 3;
  const x0 = inset;
  const y0 = inset;
  const x1 = w - inset;
  const y1 = h - inset;
  const pass = (overshoot: boolean) => {
    const k = overshoot ? 4 : 0;
    return [
      wobblyLine(x0 - k + o(), y0 + o(), x1 + k + o(), y0 + o(), rand, amp, true),
      wobblyLine(x1 + o(), y0 - k + o(), x1 + o(), y1 + k + o(), rand, amp, true),
      wobblyLine(x1 + k + o(), y1 + o(), x0 - k + o(), y1 + o(), rand, amp, true),
      wobblyLine(x0 + o(), y1 + k + o(), x0 + o(), y0 - k + o(), rand, amp, true),
    ].join(" ");
  };
  return `${pass(false)} ${pass(true)}`;
}

/** A single wobbly line path. */
export function sketchLine(x1: number, y1: number, x2: number, y2: number, seed = 1, amp = 1.4) {
  const rand = rng(seed);
  return wobblyLine(x1, y1, x2, y2, rand, amp, true);
}

/** A hand-drawn ellipse (two slightly offset loops). */
export function sketchEllipse(cx: number, cy: number, rx: number, ry: number, seed = 1) {
  const rand = rng(seed);
  const loop = (jit: number) => {
    const pts: [number, number][] = [];
    const n = 10;
    const start = rand() * Math.PI * 2;
    for (let i = 0; i <= n; i++) {
      const a = start + (i / n) * Math.PI * 2 * 1.04;
      const j = 1 + (rand() - 0.5) * jit;
      pts.push([cx + Math.cos(a) * rx * j, cy + Math.sin(a) * ry * j]);
    }
    let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
    for (let i = 1; i < pts.length; i++) {
      const [px, py] = pts[i - 1];
      const [x, y] = pts[i];
      d += ` Q${r1(px + (x - px) * 0.5 + (rand() - 0.5) * 2)} ${r1(py + (y - py) * 0.5 + (rand() - 0.5) * 2)} ${r1(x)} ${r1(y)}`;
    }
    return d;
  };
  return `${loop(0.06)} ${loop(0.1)}`;
}
