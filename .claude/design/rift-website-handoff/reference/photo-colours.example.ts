/**
 * EXAMPLE, not code to paste in. It shows one way that passes the colour checks in
 * docs/colour-checks.md. Write your own version, in this repo's style.
 *
 * Colours for news posts and gallery photos.
 *
 * - coloursFromPhoto(): samples a photo and turns it into a set that suits the site.
 * - coloursForPost():   picks one of four fixed sets for a post without a photo.
 *
 * A sampled colour is only used for its hue and strength. The lightness is always ours,
 * so white text is readable on every result, whatever the photo looks like.
 */

export interface ColourSet {
  /** A news post's title block. Also the lighter step beside a photo. */
  bright: string;
  /** A news post's text part, an open photo's panel, a photo's placeholder. */
  deep: string;
  /** The hard edge along the bottom. */
  edge: string;
}

/** For posts without a photo. From DESIGN.md. Changing the order changes existing posts. */
export const FIXED_SETS: readonly ColourSet[] = [
  { bright: '#1d7038', deep: '#12401f', edge: '#0a2612' }, // green
  { bright: '#04707a', deep: '#013a40', edge: '#012327' }, // teal
  { bright: '#3150b5', deep: '#1a2a6c', edge: '#0f1a49' }, // blue
  { bright: '#a82a48', deep: '#5c1226', edge: '#390a17' }, // red
];

/**
 * The same post always gets the same set, however many posts there are and in any order.
 * Pass the post's id and not its title, so fixing a typo doesn't change the colour.
 */
export function coloursForPost(id: string | number): ColourSet {
  let h = 0x811c9dc5; // FNV-1a, then mixed so ids in a row don't follow a pattern
  for (const c of String(id)) h = Math.imul(h ^ c.codePointAt(0)!, 0x01000193);
  h = Math.imul(h ^ (h >>> 16), 0x45d9f3b);
  h ^= h >>> 16;
  return FIXED_SETS[(h >>> 0) % FIXED_SETS.length];
}

// Lightness and the most chroma for each step, in OKLCH.
const STEPS = {
  bright: { l: 0.48, c: 0.15 },
  deep: { l: 0.315, c: 0.1 },
  edge: { l: 0.22, c: 0.07 },
} as const;

const BUCKETS = 24;
/** Below this a pixel is gray, and its hue means nothing. */
const GRAY = 0.02;
/** At least this much of the photo needs a colour worth sampling. */
const ENOUGH = 0.08;
/**
 * Wood, sand and torchlight are in nearly every screenshot, and turn everything brown.
 * Warm hues count for less, so they only win when the photo really is orange.
 */
const WARM = { from: 35, to: 105, weight: 0.35 };

/**
 * Takes RGBA pixels (canvas ImageData.data) and returns a set,
 * or null when the photo has too little colour. Then use coloursForPost().
 */
export function coloursFromPixels(rgba: ArrayLike<number>): ColourSet | null {
  const weight = new Array<number>(BUCKETS).fill(0);
  const a = new Array<number>(BUCKETS).fill(0);
  const b = new Array<number>(BUCKETS).fill(0);
  const chroma = new Array<number>(BUCKETS).fill(0);
  let seen = 0, coloured = 0;

  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] < 128) continue;
    seen++;
    const p = toOklab(rgba[i], rgba[i + 1], rgba[i + 2]);
    const c = Math.hypot(p.a, p.b);
    if (c < GRAY || p.l < 0.1 || p.l > 0.96) continue;
    coloured++;
    const turn = (Math.atan2(p.b, p.a) / (2 * Math.PI) + 1) % 1;
    const k = Math.floor(turn * BUCKETS) % BUCKETS;
    const warm = turn * 360 > WARM.from && turn * 360 < WARM.to ? WARM.weight : 1;
    // Strong colours count for more, but a few neon pixels don't win.
    const w = Math.min(c, 0.15) * warm;
    weight[k] += w;
    a[k] += (p.a / c) * w;
    b[k] += (p.b / c) * w;
    chroma[k] += c * w;
  }
  if (!seen || coloured / seen < ENOUGH) return null;

  // The heaviest hue, counting its neighbours, so a colour on a bucket's border isn't split.
  const near = (v: number[], k: number) =>
    v[(k + BUCKETS - 1) % BUCKETS] + v[k] + v[(k + 1) % BUCKETS];
  let best = 0;
  for (let k = 1; k < BUCKETS; k++) if (near(weight, k) > near(weight, best)) best = k;

  const mean = near(chroma, best) / near(weight, best);
  return setForHue(Math.atan2(near(b, best), near(a, best)), mean);
}

/** Exported for tests: every hue has to give a readable set. */
export function setForHue(hue: number, chroma = 0.2): ColourSet {
  const deg = ((hue * 180) / Math.PI + 360) % 360;
  const safe = (avoidMud(deg) * Math.PI) / 180;
  // A dull photo gets a quieter set, but never a gray one.
  const strength = Math.min(1, Math.max(0.8, chroma / 0.1));
  // Near the brand purple, stay duller, so a post never looks like a button.
  const quiet = deg > 280 && deg < 325 ? 0.72 : 1;
  const step = (s: { l: number; c: number }) => toHex(s.l, s.c * strength * quiet, safe);
  return { bright: step(STEPS.bright), deep: step(STEPS.deep), edge: step(STEPS.edge) };
}

/**
 * Dark yellow is mustard and khaki, which looks earthy. Yellows move to the nearer
 * neighbour: warm ones to burnt orange, greenish ones to green.
 */
function avoidMud(deg: number): number {
  const from = 42, to = 140, split = 100;
  if (deg <= from || deg >= to) return deg;
  return deg < split ? from : to;
}

/**
 * Samples a photo in the browser. Shrinks it first, so it takes a few milliseconds.
 * Returns null when it can't be read: the host has to allow it with CORS headers.
 */
export async function coloursFromPhoto(url: string): Promise<ColourSet | null> {
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = url;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const g = canvas.getContext('2d', { willReadFrequently: true })!;
    g.drawImage(img, 0, 0, 64, 64);
    return coloursFromPixels(g.getImageData(0, 0, 64, 64).data);
  } catch {
    return null;
  }
}

// --- OKLab, from Björn Ottosson's reference (https://bottosson.github.io/posts/oklab/) ---

function toOklab(r: number, g: number, b: number) {
  const lin = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  const R = lin(r), G = lin(g), B = lin(b);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return {
    l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
}

/** Lowers the chroma until the colour fits in sRGB, so the hue and lightness stay put. */
function toHex(L: number, chroma: number, hue: number): string {
  for (let c = chroma; ; c -= 0.002) {
    const a = Math.max(c, 0) * Math.cos(hue), b = Math.max(c, 0) * Math.sin(hue);
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const rgb = [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
    if (c > 0 && rgb.some((v) => v < -0.0005 || v > 1.0005)) continue;
    return '#' + rgb
      .map((v) => Math.min(1, Math.max(0, v)))
      .map((v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055))
      .map((v) => Math.round(v * 255).toString(16).padStart(2, '0'))
      .join('');
  }
}
