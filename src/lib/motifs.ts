/* Generated geometry: one idea per subject, one variation per post (seeded by file name).
   Colours come from --plate, --mark and --mark2 in styles/colours.css. */

function rng(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
type R = () => number;
const f = (n: number) => +n.toFixed(1);
const { PI, sin, cos, abs, min, max, floor, atan2 } = Math;

/** Science, Psychology: a Kanizsa figure. The polygon is never drawn; the eye completes it. */
function kanizsa(w: number, h: number, r: R, plain = false) {
  const n = plain ? 3 : 3 + floor(r() * 3), R0 = min(w, h) * 0.33, rad = R0 * (n === 3 ? 0.42 : n === 4 ? 0.4 : 0.34);
  const rot = -PI / 2 + (n === 4 ? PI / 4 : 0) + (plain ? 0 : (r() - 0.5) * 0.5);
  const cx = w / 2, cy = h / 2 + (n === 3 ? R0 * 0.16 : 0);
  const P = Array.from({ length: n }, (_, i) => [cx + R0 * cos(rot + (i * 2 * PI) / n), cy + R0 * sin(rot + (i * 2 * PI) / n)]);
  return P.map(([x, y], i) => {
    const a = P[(i + 1) % n], b = P[(i + n - 1) % n];
    const t1 = atan2(a[1] - y, a[0] - x), t2 = atan2(b[1] - y, b[0] - x);
    return `<path fill="var(--mark)" d="M${f(x)} ${f(y)}L${f(x + rad * cos(t2))} ${f(y + rad * sin(t2))}A${f(rad)} ${f(rad)} 0 1 1 ${f(x + rad * cos(t1))} ${f(y + rad * sin(t1))}Z"/>`;
  }).join('');
}

/** Science, CogSci and Neuroscience: an orientation map of visual cortex. Each bar is the angle a patch of neurons prefers. */
function orientation(w: number, h: number, r: R) {
  const s = min(w, h) / 11, nx = floor(w / s), ny = floor(h / s);
  const pins = Array.from({ length: 4 }, (_, i) => [r() * w, r() * h, i % 2 ? 1 : -1]);
  const ph = r() * PI, hot = r() * PI;
  let a = '', b = '';
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const x = (w - (nx - 1) * s) / 2 + i * s, y = (h - (ny - 1) * s) / 2 + j * s;
    let t = ph; for (const [px, py, q] of pins) t += (q * atan2(y - py, x - px)) / 2;
    const dx = cos(t) * s * 0.36, dy = sin(t) * s * 0.36;
    const d = `M${f(x - dx)} ${f(y - dy)}L${f(x + dx)} ${f(y + dy)}`;
    abs(cos(t - hot)) > 0.93 ? (b += d) : (a += d);
  }
  const k = `fill="none" stroke-width="${f(s * 0.2)}" stroke-linecap="round"`;
  return `<path ${k} stroke="var(--mark)" d="${a}"/><path ${k} stroke="var(--mark2)" d="${b}"/>`;
}

/** AI & ML: a causal attention matrix. Each token sees only itself and what came before it. */
function attention(w: number, h: number, r: R) {
  const n = 9, s = (min(w, h) * 0.78) / n, ox = (w - n * s) / 2, oy = (h - n * s) / 2;
  const head = 1 + floor(r() * 3), hub = floor(r() * 3);
  let o = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = ox + j * s + s / 2, y = oy + i * s + s / 2;
    if (j > i) { o += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s * 0.05)}" fill="var(--mark)"/>`; continue; }
    const v = max(j === i - head ? 0.95 : 0, j === hub ? 0.7 : 0, 0.18 + r() * 0.35);
    const z = s * v * 0.94;
    o += `<rect x="${f(x - z / 2)}" y="${f(y - z / 2)}" width="${f(z)}" height="${f(z)}" fill="var(${j === i - head ? '--mark2' : '--mark'})"/>`;
  }
  return o;
}

/** Music: the harmonics of one string, at 1, 2, 3… times its base frequency. */
function harmonics(w: number, h: number, r: R) {
  const n = 5 + floor(r() * 2), x0 = w * 0.1, L = w * 0.8, gap = (h * 0.8) / n, lit = floor(r() * n);
  let o = '';
  for (let k = 0; k < n; k++) {
    const y = h * 0.1 + gap * (k + 0.5), A = gap * 0.42, c = k === lit ? '--mark2' : '--mark';
    for (const m of [1, 0.5, 0, -0.5, -1]) {
      let d = '';
      for (let i = 0; i <= 72; i++) d += `${i ? 'L' : 'M'}${f(x0 + (L * i) / 72)} ${f(y + A * m * sin(((k + 1) * PI * i) / 72))}`;
      o += `<path fill="none" stroke="var(${c})" stroke-width="${f(min(w, h) / (abs(m) === 1 ? 170 : 300))}" d="${d}"/>`;
    }
  }
  return o;
}

/** Math: a square grid, and the same grid after a linear map. Lines stay straight, parallel and evenly spaced. */
function grid(w: number, h: number, r: R, plain = false) {
  const wide = w > h * 1.6, n = 3, s = (min(w, h) * (wide ? 0.62 : 0.5)) / (2 * n);
  const [a, b, c, d] = plain ? [1.1, 0.55, -0.35, 1.1] : [0.9 + r() * 0.3, (r() < 0.5 ? -1 : 1) * (0.35 + r() * 0.35), (r() - 0.5) * 0.7, 0.9 + r() * 0.3];
  const lines = (cx: number, map: (x: number, y: number) => number[]) => {
    let p = '';
    const seg = (x1: number, y1: number, x2: number, y2: number) => {
      const [u, v] = map(x1, y1), [q, t] = map(x2, y2);
      p += `M${f(cx + u * s)} ${f(h / 2 - v * s)}L${f(cx + q * s)} ${f(h / 2 - t * s)}`;
    };
    for (let i = -n; i <= n; i++) { seg(i, -n, i, n); seg(-n, i, n, i); }
    return p;
  };
  const k = min(w, h), gap = wide ? h * 0.55 : 0;
  return `<path fill="none" stroke="var(--mark2)" stroke-width="${f(k / 170)}" d="${lines(w / 2 - gap, (x, y) => [x, y])}"/>`
    + `<path fill="none" stroke="var(--mark)" stroke-width="${f(k / 75)}" d="${lines(w / 2 + gap, (x, y) => [a * x + b * y, c * x + d * y])}"/>`;
}

/** Library: a row of spines on one shelf. */
function spines(w: number, h: number, r: R) {
  const x0 = w * 0.12, x1 = w * 0.88, base = h / 2 + min(w, h) * 0.32, H = min(w, h) * 0.64, u = min(w, h) / 100;
  let o = '', x = x0, i = 0;
  while (true) {
    const bw = u * (6 + r() * 7), bh = H * (0.68 + r() * 0.32);
    if (x + bw > x1) break;
    const y = base - bh, band = y + bh * (0.14 + r() * 0.1);
    o += `<rect x="${f(x)}" y="${f(y)}" width="${f(bw)}" height="${f(bh)}" fill="var(${i++ % 5 === 2 ? '--mark2' : '--mark'})"/>`
      + `<rect x="${f(x)}" y="${f(band)}" width="${f(bw)}" height="${f(u * 1.2)}" fill="var(--plate)"/>`;
    x += bw + u * 1.2;
  }
  return `${o}<rect x="${f(x0 - u * 3)}" y="${f(base)}" width="${f(x - x0 + u * 5)}" height="${f(u * 1.6)}" fill="var(--mark)"/>`;
}

const MOTIFS = { grid, attention, kanizsa, orientation, harmonics, spines };
export type MotifId = keyof typeof MOTIFS;
export const motif = (id: MotifId, seed: string, w: number, h: number) => MOTIFS[id](w, h, rng(seed), seed === id);

/** The drawing of a blog post or topic. Science has two: Psychology gets the Kanizsa figure, the rest the orientation map. */
export const postMotif = (topic: string, subtopics: string[] = []): MotifId =>
  topic === 'math' ? 'grid' : topic === 'ai-ml' ? 'attention' : subtopics[0] === 'psychology' ? 'kanizsa' : 'orientation';
