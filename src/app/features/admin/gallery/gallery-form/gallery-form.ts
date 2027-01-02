import { Component, computed, inject, input } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, of } from 'rxjs';
import { MAX_GALLERY_CAPTION_LENGTH } from 'src/app/core/config/content-limits';
import { EditorContentApi } from 'src/app/features/admin/editor-content/editor-content-api';
import { toGalleryAlbum } from '../gallery-album';
import { CollectionSelect } from '../../collection-select/collection-select';
import { DRAFT_FIELDS } from '../../editor-content/editor-content-types';
import { DraftSession } from '../../drafts/draft-session';
import { ImageField } from '../../image-field/image-field';
import { TextAreaField } from '../../text-area-field/text-area-field';
import { TagInput } from '../../tag-input/tag-input';

/**
 * A gallery image's fields: its collection, image, caption, and tags (with
 * every tag in use as suggestions).
 */
@Component({
	selector: 'app-gallery-form',
	templateUrl: './gallery-form.html',
	styles: ':host { display: grid; gap: 16px; }',
	imports: [CollectionSelect, ImageField, TagInput, TextAreaField]
})
export class GalleryForm {
	public readonly session = input.required<DraftSession<'gallery'>>();

	protected readonly spec = DRAFT_FIELDS.gallery;
	protected readonly maxCaptionLength = MAX_GALLERY_CAPTION_LENGTH;
	protected readonly fields = computed(() => this.session().fields());
	/** Uploads go into the collection's album, so they wait for one. */
	protected readonly album = computed(() =>
		toGalleryAlbum(this.fields().collection ?? '')
	);
	protected readonly tagSuggestions = toSignal(
		inject(EditorContentApi)
			.fetchGalleryTags()
			.pipe(catchError(() => of([]))),
		{ initialValue: [] }
	);

	protected setCollection(collection: string): void {
		this.session().update({ collection });
	}

	protected setCaption(caption: string): void {
		this.session().update({ caption });
	}

	protected setImageUrl(imageUrl: string): void {
		this.session().update({ imageUrl });
	}

	protected setTags(tags: string[]): void {
		this.session().update({ tags });
	}
}
