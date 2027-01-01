import { hexToOklch, rgbToOklch } from './oklch';
import { samplePixels } from './sample-pixels';
import { shadesFrom } from './shades-from';

type Rgb = [number, number, number];

const GRAY: Rgb = [128, 128, 128];
const BLUE: Rgb = [60, 110, 200];
const BROWN: Rgb = [140, 100, 60];
const ORANGE: Rgb = [230, 120, 20];
const GREEN: Rgb = [70, 140, 50];
const PURPLE: Rgb = [140, 80, 180];
const RED: Rgb = [170, 40, 50];

/** RGBA pixels of a synthetic photo: how many of each colour, and how opaque. */
function photo(...areas: [Rgb, number, number?][]): number[] {
	return areas.flatMap(([rgb, count, alpha = 255]) =>
		Array.from({ length: count }, () => [...rgb, alpha]).flat()
	);
}

function hueGap(first: number, second: number): number {
	const gap = Math.abs(first - second);
	return Math.min(gap, 360 - gap);
}

describe('samplePixels', () => {
	it.each([
		['a gray photo', photo([GRAY, 100])],
		['a photo with barely any colour', photo([GRAY, 95], [BLUE, 5])],
		['a fully transparent photo', photo([BLUE, 100, 0])],
		['no pixels', []]
	])('gives nothing for %s', (_, pixels) => {
		expect(samplePixels(pixels)).toBeNull();
	});

	it.each([
		['mostly blue with some brown', photo([BLUE, 60], [BROWN, 40]), BLUE],
		['a blue sky over wood', photo([BLUE, 35], [BROWN, 65]), BLUE],
		['orange nearly everywhere', photo([ORANGE, 90], [BLUE, 10]), ORANGE],
		['transparent red over green', photo([RED, 80, 0], [GREEN, 20]), GREEN]
	])('picks the hue of %s', (_, pixels, expected) => {
		const hex = samplePixels(pixels);
		expect(hex).toMatch(/^#[0-9a-f]{6}$/);
		expect(
			hueGap(hexToOklch(hex!).hue, rgbToOklch(...expected).hue)
		).toBeLessThan(5);
	});

	it.each([BLUE, GREEN, PURPLE, RED])(
		'keeps the hue of rgb(%s, %s, %s) through the stored hex to the shades',
		(...rgb) => {
			const { bright } = shadesFrom(samplePixels(photo([rgb, 10]))!);
			expect(
				hueGap(hexToOklch(bright).hue, rgbToOklch(...rgb).hue)
			).toBeLessThan(3);
		}
	);
});
