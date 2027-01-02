import { Dimension } from 'src/app/core/api/api-responses';

/** Why the dimensions can't be saved, or undefined if they can. */
export function findDimensionsProblem(
	dimensions: readonly Dimension[]
): string | undefined {
	return dimensions.some(({ name, imageUrl }) => !name.trim() || !imageUrl)
		? 'Give every dimension a name and an image.'
		: undefined;
}
