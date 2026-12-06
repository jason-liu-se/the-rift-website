import {
	MAX_UPLOAD_BYTES,
	UPLOAD_IMAGE_TYPES,
	UPLOAD_MAX_WIDTH,
	UPLOAD_WEBP_QUALITY
} from '../../../core/config/uploads';

/** Converted before uploading; GIFs aren't, to keep their animation. */
const WEBP_CONVERTIBLE_TYPES: readonly string[] = [
	'image/png',
	'image/jpeg',
	'image/webp'
];

/** Why the API would refuse `file`, or undefined if it's fine to upload. */
export function findImageFileProblem(file: File): string | undefined {
	if (!UPLOAD_IMAGE_TYPES.includes(file.type)) {
		return `${file.name} isn't a PNG, JPEG, WebP, or GIF image.`;
	}
	if (file.size > MAX_UPLOAD_BYTES) {
		const maxMegabytes = MAX_UPLOAD_BYTES / (1024 * 1024);
		return `${file.name} is larger than ${maxMegabytes} MB.`;
	}
	return undefined;
}

/**
 * `file` as lossy WebP, at most UPLOAD_MAX_WIDTH wide. Returns `file` itself
 * when it's a GIF, a WebP narrow enough already (it may be animated, and is
 * already compressed), or when the browser can't encode WebP (Safari makes a
 * PNG) or decode the file, or WebP isn't smaller.
 */
export async function convertToWebp(file: File): Promise<File> {
	if (!WEBP_CONVERTIBLE_TYPES.includes(file.type)) {
		return file;
	}
	try {
		const bitmap = await createImageBitmap(file);
		const scale = Math.min(1, UPLOAD_MAX_WIDTH / bitmap.width);
		if (scale === 1 && file.type === 'image/webp') {
			bitmap.close();
			return file;
		}
		const canvas = new OffscreenCanvas(
			Math.round(bitmap.width * scale),
			Math.round(bitmap.height * scale)
		);
		try {
			const context = canvas.getContext('2d')!;
			context.imageSmoothingQuality = 'high';
			context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
		} finally {
			bitmap.close();
		}
		const webp = await canvas.convertToBlob({
			type: 'image/webp',
			quality: UPLOAD_WEBP_QUALITY
		});
		const isSmallerOrResized = scale < 1 || webp.size < file.size;
		if (webp.type !== 'image/webp' || !isSmallerOrResized) {
			return file;
		}
		const name = file.name.replace(/\.[^.]*$/, '') + '.webp';
		return new File([webp], name, { type: 'image/webp' });
	} catch {
		// The API checks the file itself.
		return file;
	}
}
