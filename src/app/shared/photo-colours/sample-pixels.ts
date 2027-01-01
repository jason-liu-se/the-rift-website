import {
	GRAY_CHROMA,
	Oklch,
	oklchToHex,
	rgbToOklch,
	toHueDegrees
} from './oklch';

const HUE_BUCKETS = 24;
const MIN_ALPHA = 128;
/** Near black and near white, a pixel's hue is mostly noise. */
const LIGHTNESS_RANGE = { min: 0.1, max: 0.96 };
/** The share of a photo that needs a colour before it's worth sampling. */
const MIN_COLOURED_SHARE = 0.08;
/** The most one pixel counts for, so a few neon pixels don't win. */
const MAX_PIXEL_WEIGHT = 0.15;
/**
 * Wood, sand and torchlight are in nearly every screenshot, and would turn everything brown. Warm
 * hues count for less, so they only win when the photo really is orange.
 */
const WARM_HUES = { from: 35, to: 105, weight: 0.35 };
/**
 * The stored hex carries only a hue and a strength. At this lightness sRGB holds every hue up to
 * the strongest chroma stored, so neither is clipped away.
 */
const STORED_LIGHTNESS = 0.66;
const STORED_CHROMA_RANGE = { min: 0.05, max: 0.11 };

interface HueBucket {
	weight: number;
	/** Weighted sums, for the average hue and chroma of the bucket's pixels. */
	a: number;
	b: number;
	chroma: number;
}

const EMPTY_BUCKET: HueBucket = { weight: 0, a: 0, b: 0, chroma: 0 };

/**
 * The colour of a photo, from its RGBA pixels (canvas `ImageData.data`), or null when it has too
 * little colour. The shades shown come from `shadesFrom`.
 */
export function samplePixels(rgba: ArrayLike<number>): string | null {
	const buckets = Array.from({ length: HUE_BUCKETS }, () => EMPTY_BUCKET);
	let visibleCount = 0;
	let colouredCount = 0;

	for (let offset = 0; offset < rgba.length; offset += 4) {
		if (rgba[offset + 3] < MIN_ALPHA) {
			continue;
		}
		visibleCount++;
		const pixel = rgbToOklch(
			rgba[offset],
			rgba[offset + 1],
			rgba[offset + 2]
		);
		if (!isColoured(pixel)) {
			continue;
		}
		colouredCount++;
		const index = Math.floor((pixel.hue / 360) * HUE_BUCKETS) % HUE_BUCKETS;
		buckets[index] = sumBuckets(buckets[index], weighPixel(pixel));
	}
	if (
		colouredCount === 0 ||
		colouredCount / visibleCount < MIN_COLOURED_SHARE
	) {
		return null;
	}

	return toStoredHex(findHeaviestHue(buckets));
}

function isColoured({ lightness, chroma }: Oklch): boolean {
	return (
		chroma >= GRAY_CHROMA &&
		lightness >= LIGHTNESS_RANGE.min &&
		lightness <= LIGHTNESS_RANGE.max
	);
}

function weighPixel({ chroma, hue }: Oklch): HueBucket {
	const isWarm = hue > WARM_HUES.from && hue < WARM_HUES.to;
	const weight =
		Math.min(chroma, MAX_PIXEL_WEIGHT) * (isWarm ? WARM_HUES.weight : 1);
	const radians = (hue * Math.PI) / 180;
	return {
		weight,
		a: Math.cos(radians) * weight,
		b: Math.sin(radians) * weight,
		chroma: chroma * weight
	};
}

function sumBuckets(first: HueBucket, second: HueBucket): HueBucket {
	return {
		weight: first.weight + second.weight,
		a: first.a + second.a,
		b: first.b + second.b,
		chroma: first.chroma + second.chroma
	};
}

/** Each bucket counts its neighbours, so a colour on a border between two isn't split. */
function findHeaviestHue(buckets: readonly HueBucket[]): HueBucket {
	const merged = buckets.map((bucket, index) => {
		const previous = buckets[(index + HUE_BUCKETS - 1) % HUE_BUCKETS];
		const next = buckets[(index + 1) % HUE_BUCKETS];
		return sumBuckets(sumBuckets(previous, bucket), next);
	});
	return merged.reduce((heaviest, bucket) =>
		bucket.weight > heaviest.weight ? bucket : heaviest
	);
}

function toStoredHex({ weight, a, b, chroma }: HueBucket): string {
	const meanChroma = chroma / weight;
	return oklchToHex({
		lightness: STORED_LIGHTNESS,
		chroma: Math.min(
			STORED_CHROMA_RANGE.max,
			Math.max(STORED_CHROMA_RANGE.min, meanChroma)
		),
		hue: toHueDegrees(a, b)
	});
}
