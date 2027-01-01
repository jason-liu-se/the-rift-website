import { FIXED_SHADES } from './fixed-shades';
import { hexToOklch, oklchToHex } from './oklch';
import { PhotoShades } from './photo-shades';
import { shadesFrom } from './shades-from';

const LIGHT_TEXT = '#fbfaf5';
const HONEY_TEXT = '#fddb91';
const BRAND_PURPLE = '#9506f8';

function luminance(hex: string): number {
	const [red, green, blue] = [1, 3, 5].map((start) => {
		const value = parseInt(hex.slice(start, start + 2), 16) / 255;
		return value <= 0.04045
			? value / 12.92
			: ((value + 0.055) / 1.055) ** 2.4;
	});
	return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(text: string, background: string): number {
	return (luminance(text) + 0.05) / (luminance(background) + 0.05);
}

/** Rounding to hex moves a dark shade's hue by a few degrees. */
const HUE_TOLERANCE = 5;

function isSameHue(first: string, second: string): boolean {
	const gap = Math.abs(hexToOklch(first).hue - hexToOklch(second).hue);
	return Math.min(gap, 360 - gap) <= HUE_TOLERANCE;
}

/** The limits in the design's colour checks. */
function findFailures({ bright, deep, edge }: PhotoShades): string[] {
	const isOutside = (hex: string, min: number, max: number) => {
		const { lightness } = hexToOklch(hex);
		return lightness < min || lightness > max;
	};
	const checks = {
		'bright lightness': isOutside(bright, 0.46, 0.5),
		'deep lightness': isOutside(deep, 0.3, 0.33),
		'edge lightness': isOutside(edge, 0.2, 0.24),
		'text on bright': contrast(LIGHT_TEXT, bright) < 4.5,
		'text on deep': contrast(LIGHT_TEXT, deep) < 7,
		'honey on deep': contrast(HONEY_TEXT, deep) < 4.5,
		'one hue': !isSameHue(bright, deep) || !isSameHue(bright, edge),
		'never gray': [bright, deep, edge].some(
			(hex) => hexToOklch(hex).chroma < 0.02
		)
	};
	return Object.entries(checks)
		.filter(([, isFailing]) => isFailing)
		.map(([name]) => `${name} in ${bright} ${deep} ${edge}`);
}

const everyHue = Array.from({ length: 360 }, (_, hue) => hue);

describe('shadesFrom', () => {
	it('keeps text readable for every hue and strength', () => {
		const failures = everyHue.flatMap((hue) =>
			[0.02, 0.05, 0.1, 0.2, 0.4].flatMap((chroma) =>
				[0.3, 0.66, 0.9].flatMap((lightness) =>
					findFailures(
						shadesFrom(oklchToHex({ lightness, chroma, hue }))
					)
				)
			)
		);
		expect(failures).toEqual([]);
	});

	it.each(['#808080', '#000000', '#ffffff', BRAND_PURPLE, '#ffff00'])(
		'keeps text readable for %s',
		(hex) => {
			expect(findFailures(shadesFrom(hex))).toEqual([]);
		}
	);

	it('ignores how light the stored colour is', () => {
		const dark = oklchToHex({ lightness: 0.4, chroma: 0.08, hue: 250 });
		const light = oklchToHex({ lightness: 0.8, chroma: 0.08, hue: 250 });
		const difference =
			hexToOklch(shadesFrom(dark).bright).hue -
			hexToOklch(shadesFrom(light).bright).hue;
		expect(Math.abs(difference)).toBeLessThan(2);
	});

	it('keeps a dull colour from turning grayer', () => {
		const dull = oklchToHex({ lightness: 0.66, chroma: 0.03, hue: 265 });
		expect(hexToOklch(shadesFrom(dull).bright).chroma).toBeGreaterThan(
			0.11
		);
	});

	it('is duller than the brand purple', () => {
		expect(hexToOklch(shadesFrom(BRAND_PURPLE).bright).chroma).toBeLessThan(
			hexToOklch(BRAND_PURPLE).chroma / 2
		);
	});

	it('never shows brown or mustard hues', () => {
		const muddy = everyHue
			.map(
				(hue) =>
					shadesFrom(
						oklchToHex({ lightness: 0.66, chroma: 0.1, hue })
					).bright
			)
			.filter((hex) => {
				const { hue } = hexToOklch(hex);
				return hue > 47 && hue < 135;
			});
		expect(muddy).toEqual([]);
	});

	// The design's own values, some a little outside the lightness ranges.
	it('has fixed sets that keep text readable', () => {
		const failures = Object.values(FIXED_SHADES)
			.flatMap(findFailures)
			.filter((failure) => !failure.includes('lightness'));
		expect(failures).toEqual([]);
	});
});
