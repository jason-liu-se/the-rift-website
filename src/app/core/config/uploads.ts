// Mirrors the API's upload limits (its src/config/uploads.ts), so a file it
// would refuse is flagged before uploading. The API's are the ones enforced.

/** Files per upload request. */
export const MAX_UPLOAD_FILES = 20;

/** One file's size, in bytes. */
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

/** The image types the API accepts (it checks the file's bytes too). */
export const UPLOAD_IMAGE_TYPES: readonly string[] = [
	'image/png',
	'image/jpeg',
	'image/webp',
	'image/gif'
];

/**
 * Quality (0 to 1) of the WebP that PNG and JPEG uploads are converted to in
 * the browser (convertToWebp), to shrink them for pages and Cloudflare's
 * resizing. 1 is lossless: the uploaded file is also the original users
 * download, so it keeps full quality.
 */
export const UPLOAD_WEBP_QUALITY = 1;
