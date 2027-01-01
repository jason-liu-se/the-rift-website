const SQUARE = 8;
// How much of a square's turn comes from chance rather than distance.
const SCATTER = 0.14;

export interface Point {
	readonly x: number;
	readonly y: number;
}

// The same square always scatters the same way, so a reversed crumble retraces
// its steps.
function noise(x: number, y: number): number {
	return Math.abs(Math.sin(x * 1.7 + y * 3.1) * 43758.5) % 1;
}

/**
 * The `clip-path` that keeps the squares still whole at `progress` (0 to 1) of
 * a crumble spreading from `origin`.
 */
export function wholeSquares(
	width: number,
	height: number,
	origin: Point,
	progress: number
): string {
	const farthest = Math.hypot(
		Math.max(origin.x, width - origin.x),
		Math.max(origin.y, height - origin.y)
	);
	const isBroken = (x: number, y: number): boolean => {
		const distance = Math.hypot(
			x + SQUARE / 2 - origin.x,
			y + SQUARE / 2 - origin.y
		);
		const turn =
			(distance / (farthest || 1)) * (1 - SCATTER) +
			noise(x, y) * SCATTER;
		return progress > 0 && Math.min(1, turn) <= progress;
	};

	// One rectangle for each run of whole squares in a row.
	let path = '';
	for (let y = 0; y < height; y += SQUARE) {
		let start: number | null = null;
		for (let x = 0; x < width + SQUARE; x += SQUARE) {
			const isWhole = x < width && !isBroken(x, y);
			if (isWhole) {
				start ??= x;
			} else if (start !== null) {
				path += `M${start} ${y}h${x - start}v${SQUARE}h${start - x}z`;
				start = null;
			}
		}
	}
	return path ? `path("${path}")` : 'inset(50%)';
}
