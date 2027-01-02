import { EDITOR_TYPES } from './editor-type-configs';

describe('EDITOR_TYPES', () => {
	it('stops a download publishing until each dimension has a name and image', () => {
		const findProblem = EDITOR_TYPES.downloads.findPublishProblem!;
		const overworld = { name: 'Overworld', imageUrl: '/overworld.webp' };

		expect(findProblem({})).toBeUndefined();
		expect(findProblem({ dimensions: [overworld] })).toBeUndefined();
		expect(
			findProblem({ dimensions: [overworld, { name: '', imageUrl: '' }] })
		).toBe('Fix the problems marked above.');
	});
});
