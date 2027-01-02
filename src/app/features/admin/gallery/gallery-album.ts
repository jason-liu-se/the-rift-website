import { ImageUploadForm } from 'src/app/core/api/api-requests';
import { findSlugProblem } from '../collection-form/collection-slug';

/** Where a gallery collection's images upload to, once its slug is valid. */
export function toGalleryAlbum(slug: string): ImageUploadForm | undefined {
	return findSlugProblem(slug)
		? undefined
		: { album: 'gallery', collection: slug };
}
