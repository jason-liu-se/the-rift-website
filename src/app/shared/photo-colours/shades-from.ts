import { GRAY_CHROMA, hexToOklch, oklchToHex } from './oklch';
import { PhotoShades } from './photo-shades';

/** Lightness and the most chroma for each shade, in OKLCH. */
const SHADE_STEPS = {
	bright: { lightness: 0.48, chroma: 0.15 },
	deep: { lightness: 0.315, chroma: 0.1 },
	edge: { lightness: 0.22, chroma: 0.07 }
};
/** A colour at least this strong gets the full chroma; a duller one a little less. */
const FULL_STRENGTH_CHROMA = 0.1;
const MIN_STRENGTH = 0.8;
/** Purples near the brand's are shown duller, so a post never looks like a button. */
const BRAND_PURPLE_HUES = { from: 280, to: 325, strength: 0.72 };
/**
 * Dark yellow looks like mustard or khaki, so yellows move to the nearer side: warm ones to burnt
 * orange, greenish ones to green.
 */
const MUDDY_HUES = { from: 42, split: 100, to: 140 };
/** For gray, black or white, which an editor can choose and which have no hue: blue. */
const FALLBACK_HUE = 265;

/** The shades for a stored colour. Only its hue and strength are used. */
export function shadesFrom(hex: string): PhotoShades {
	const stored = hexToOklch(hex);
	const hue = stored.chroma < GRAY_CHROMA ? FALLBACK_HUE : stored.hue;
	const isNearBrandPurple =
		hue > BRAND_PURPLE_HUES.from && hue < BRAND_PURPLE_HUES.to;
	const strength =
		Math.min(
			1,
			Math.max(MIN_STRENGTH, stored.chroma / FULL_STRENGTH_CHROMA)
		) * (isNearBrandPurple ? BRAND_PURPLE_HUES.strength : 1);
	const shadeHue = avoidMuddyHue(hue);
	const toShade = (step: { lightness: number; chroma: number }) =>
		oklchToHex({
			lightness: step.lightness,
			chroma: step.chroma * strength,
			hue: shadeHue
		});

	return {
		bright: toShade(SHADE_STEPS.bright),
		deep: toShade(SHADE_STEPS.deep),
		edge: toShade(SHADE_STEPS.edge)
	};
}

function avoidMuddyHue(hue: number): number {
	const { from, split, to } = MUDDY_HUES;
	if (hue <= from || hue >= to) {
		return hue;
	}
	return hue < split ? from : to;
}
