import { wholeSquares } from './crumble-path';

// The area the clip-path keeps, in squares.
function squares(clip: string): number {
	return Array.from(
		clip.matchAll(/h(\d+)v8/g),
		(run) => Number(run[1]) / 8
	).reduce((sum, run) => sum + run, 0);
}

describe('wholeSquares', () => {
	const corner = { x: 0, y: 0 };

	it('goes from every square to none', () => {
		expect(squares(wholeSquares(80, 48, corner, 0))).toBe(60);
		expect(wholeSquares(80, 48, corner, 1)).toBe('inset(50%)');
	});

	it('breaks the squares nearest the origin first', () => {
		const half = wholeSquares(160, 48, corner, 0.5);

		expect(half).not.toContain('M0 0');
		expect(half).toContain('M');
		expect(half).toMatch(/M\d+ 40h\d+/);
		expect(squares(half)).toBeLessThan(120);
	});
});
