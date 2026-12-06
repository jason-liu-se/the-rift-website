import { MAX_UPLOAD_BYTES } from '../../../core/config/uploads';
import { convertToWebp, findImageFileProblem } from './image-files';

const file = (name: string, type: string, size = 10) =>
	new File([new Uint8Array(size)], name, { type });

describe('findImageFileProblem', () => {
	it('accepts the image types the API takes', () => {
		for (const type of [
			'image/png',
			'image/jpeg',
			'image/webp',
			'image/gif'
		]) {
			expect(findImageFileProblem(file('a', type))).toBeUndefined();
		}
	});

	it('refuses other types and files that are too large', () => {
		expect(findImageFileProblem(file('a.svg', 'image/svg+xml'))).toBe(
			"a.svg isn't a PNG, JPEG, WebP, or GIF image."
		);
		expect(
			findImageFileProblem(
				file('big.png', 'image/png', MAX_UPLOAD_BYTES + 1)
			)
		).toBe('big.png is larger than 10 MB.');
	});
});

describe('convertToWebp', () => {
	/** Stubs decoding, and encoding as `encoded`. */
	function stubCanvas(encoded: Blob) {
		vi.stubGlobal('createImageBitmap', async () => ({
			width: 800,
			height: 600,
			close: () => undefined
		}));
		vi.stubGlobal(
			'OffscreenCanvas',
			class {
				public getContext = () => ({ drawImage: () => undefined });
				public convertToBlob = async () => encoded;
			}
		);
	}

	const webp = (size: number) =>
		new Blob([new Uint8Array(size)], { type: 'image/webp' });

	afterEach(() => vi.unstubAllGlobals());

	it.each(['image/png', 'image/jpeg'])(
		'converts %s to WebP',
		async (type) => {
			stubCanvas(webp(50));

			const converted = await convertToWebp(
				file('spawn.shot.png', type, 100)
			);

			expect(converted.name).toBe('spawn.shot.webp');
			expect(converted.type).toBe('image/webp');
			expect(converted.size).toBe(50);
		}
	);

	it.each([
		{
			case: 'a GIF',
			original: file('a.gif', 'image/gif', 100),
			encoded: webp(50)
		},
		{
			case: 'a WebP',
			original: file('a.webp', 'image/webp', 100),
			encoded: webp(50)
		},
		{
			case: "WebP isn't smaller",
			original: file('a.jpg', 'image/jpeg', 100),
			encoded: webp(200)
		},
		{
			case: "the browser can't encode WebP",
			original: file('a.png', 'image/png', 100),
			encoded: new Blob([new Uint8Array(50)], { type: 'image/png' })
		}
	])('keeps the original when $case', async ({ original, encoded }) => {
		stubCanvas(encoded);

		expect(await convertToWebp(original)).toBe(original);
	});

	it("keeps the original when the browser can't decode it", async () => {
		vi.stubGlobal('createImageBitmap', () =>
			Promise.reject(new DOMException('', 'InvalidStateError'))
		);
		const original = file('a.png', 'image/png');

		expect(await convertToWebp(original)).toBe(original);
	});
});
