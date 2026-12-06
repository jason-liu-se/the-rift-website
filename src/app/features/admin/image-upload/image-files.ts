import {
	MAX_UPLOAD_BYTES,
	UPLOAD_IMAGE_TYPES,
	UPLOAD_WEBP_QUALITY
} from '../../../core/config/uploads';

/** Converted before uploading; GIFs aren't, to keep their animation. */
const WEBP_CONVERTIBLE_TYPES: readonly string[] = ['image/png', 'image/jpeg'];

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
 * `file` as WebP, at UPLOAD_WEBP_QUALITY. Returns `file` itself when it isn't a PNG or JPEG
 * (GIFs keep their animation), when the browser can't decode it or encode WebP
 * (Safari makes a PNG), or when WebP isn't smaller.
 */
export async function convertToWebp(file: File): Promise<File> {
	if (!WEBP_CONVERTIBLE_TYPES.includes(file.type)) {
		return file;
	}
	try {
		const bitmap = await createImageBitmap(file);
		const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
		try {
			canvas.getContext('2d')!.drawImage(bitmap, 0, 0);
		} finally {
			bitmap.close();
		}
		const webp = await canvas.convertToBlob({
			type: 'image/webp',
			quality: UPLOAD_WEBP_QUALITY
		});
		if (webp.type !== 'image/webp' || webp.size >= file.size) {
			return file;
		}
		const name = file.name.replace(/\.[^.]*$/, '') + '.webp';
		return new File([webp], name, { type: 'image/webp' });
	} catch {
		// The API checks the file itself.
		return file;
	}
}
