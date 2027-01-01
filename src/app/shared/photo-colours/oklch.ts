// OKLab conversions from Björn Ottosson's reference:
// https://bottosson.github.io/posts/oklab/

/** Lightness 0 to 1, chroma from 0 (gray), hue in degrees from 0 to 360. */
export interface Oklch {
	lightness: number;
	chroma: number;
	hue: number;
}

/** Below this chroma a colour reads as gray, and its hue means nothing. */
export const GRAY_CHROMA = 0.02;

/** How far outside 0 to 1 a channel can be from float error alone. */
const GAMUT_TOLERANCE = 0.0005;
const CHROMA_STEP = 0.002;

export function rgbToOklch(red: number, green: number, blue: number): Oklch {
	const r = toLinear(red);
	const g = toLinear(green);
	const b = toLinear(blue);
	const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
	const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
	const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
	const labA = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
	const labB = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
	return {
		lightness: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
		chroma: Math.hypot(labA, labB),
		hue: toHueDegrees(labA, labB)
	};
}

export function toHueDegrees(labA: number, labB: number): number {
	return ((Math.atan2(labB, labA) * 180) / Math.PI + 360) % 360;
}

export function hexToOklch(hex: string): Oklch {
	const [red, green, blue] = [1, 3, 5].map((start) =>
		parseInt(hex.slice(start, start + 2), 16)
	);
	return rgbToOklch(red, green, blue);
}

/** Lowers the chroma until the colour fits in sRGB, so the hue and lightness hold. */
export function oklchToHex({ lightness, chroma, hue }: Oklch): string {
	let fittedChroma = chroma;
	let channels = toLinearRgb(lightness, fittedChroma, hue);
	while (fittedChroma > 0 && !isInGamut(channels)) {
		fittedChroma = Math.max(0, fittedChroma - CHROMA_STEP);
		channels = toLinearRgb(lightness, fittedChroma, hue);
	}
	return `#${channels.map(toHexPair).join('')}`;
}

function toLinearRgb(lightness: number, chroma: number, hue: number): number[] {
	const radians = (hue * Math.PI) / 180;
	const a = chroma * Math.cos(radians);
	const b = chroma * Math.sin(radians);
	const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
	return [
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
	];
}

function isInGamut(channels: number[]): boolean {
	return channels.every(
		(channel) =>
			channel >= -GAMUT_TOLERANCE && channel <= 1 + GAMUT_TOLERANCE
	);
}

function toLinear(channel: number): number {
	const value = channel / 255;
	return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function toHexPair(linear: number): string {
	const clipped = Math.min(1, Math.max(0, linear));
	const value =
		clipped <= 0.0031308
			? 12.92 * clipped
			: 1.055 * clipped ** (1 / 2.4) - 0.055;
	return Math.round(value * 255)
		.toString(16)
		.padStart(2, '0');
}
