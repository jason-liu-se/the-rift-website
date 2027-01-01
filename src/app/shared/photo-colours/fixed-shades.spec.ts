import { FIXED_SHADES, fixedShadesFor } from './fixed-shades';

/** IDs as MongoDB makes them: a time, a per-process random value, then a counter. */
const objectIds = Array.from({ length: 1000 }, (_, index) => {
	const toHex = (value: number, length: number) =>
		value.toString(16).padStart(length, '0');
	const time = 0x68000000 + index * 3600;
	return `${toHex(time, 8)}9f3a1c7b2e${toHex(0x4a10f0 + index, 6)}`;
});

describe('fixedShadesFor', () => {
	it('gives an ID the same set forever', () => {
		// Changing these changes the colour of existing posts.
		const pinned = {
			'68a1f0c29f3a1c7b2e4a10f0': FIXED_SHADES.teal,
			'68a1f0c29f3a1c7b2e4a10f1': FIXED_SHADES.red,
			'68a1f0c29f3a1c7b2e4a10f2': FIXED_SHADES.green,
			'68a1f0c29f3a1c7b2e4a10f3': FIXED_SHADES.blue
		};
		for (const [id, shades] of Object.entries(pinned)) {
			expect(fixedShadesFor(id)).toBe(shades);
		}
	});

	it('uses the four sets roughly equally', () => {
		const counts = Object.values(FIXED_SHADES).map(
			(shades) =>
				objectIds.filter((id) => fixedShadesFor(id) === shades).length
		);
		for (const count of counts) {
			expect(count).toBeGreaterThan(200);
			expect(count).toBeLessThan(300);
		}
	});
});
