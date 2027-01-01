import { hexToOklch, oklchToHex, rgbToOklch } from './oklch';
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
const VIVID_BLUE: Rgb = [0, 0, 255];
const NEAR_BLACK_BLUE: Rgb = [0, 0, 12];
const NEAR_WHITE_CYAN: Rgb = [220, 255, 255];
// Either side of a border between two hue buckets, which is at 150 degrees.
const GREEN_BELOW_BORDER = ofHue(147);
const GREEN_ABOVE_BORDER = ofHue(153);

function ofHue(hue: number): Rgb {
	const hex = oklchToHex({ lightness: 0.6, chroma: 0.1, hue });
	return [1, 3, 5].map((start) =>
		parseInt(hex.slice(start, start + 2), 16)
	) as Rgb;
}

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
		['less blue than orange', photo([ORANGE, 65], [BLUE, 35]), BLUE],
		['a little blue on gray', photo([GRAY, 88], [BLUE, 12]), BLUE],
		[
			'a green split across two buckets',
			photo(
				[GREEN_BELOW_BORDER, 30],
				[GREEN_ABOVE_BORDER, 30],
				[BLUE, 35]
			),
			ofHue(150)
		],
		[
			'green among near-black pixels',
			photo([NEAR_BLACK_BLUE, 90], [GREEN, 10]),
			GREEN
		],
		[
			'green among near-white pixels',
			photo([NEAR_WHITE_CYAN, 90], [GREEN, 10]),
			GREEN
		],
		['a few vivid pixels', photo([VIVID_BLUE, 30], [GREEN, 60]), GREEN],
		['orange nearly everywhere', photo([ORANGE, 90], [BLUE, 10]), ORANGE],
		[
			'transparent red over green',
			photo([RED, 80, 127], [GREEN, 20]),
			GREEN
		]
	])('picks the hue of %s', (_, pixels, expected) => {
		const hex = samplePixels(pixels);
		expect(hex).toMatch(/^#[0-9a-f]{6}$/);
		expect(
			hueGap(hexToOklch(hex!).hue, rgbToOklch(...expected).hue)
		).toBeLessThan(5);
	});

	it.each([VIVID_BLUE, [120, 128, 140] as Rgb])(
		'stores a strength within limits for rgb(%s, %s, %s)',
		(...rgb) => {
			const { chroma } = hexToOklch(samplePixels(photo([rgb, 10]))!);
			expect(chroma).toBeGreaterThan(0.048);
			expect(chroma).toBeLessThan(0.112);
		}
	);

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
