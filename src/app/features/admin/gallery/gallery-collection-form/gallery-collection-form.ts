import { Component, computed, input, output } from '@angular/core';
import { EditorCollection } from 'src/app/core/api/api-responses';
import { CollectionForm } from '../../collection-form/collection-form';
import { findDimensionsProblem } from '../../dimensions-editor/dimensions-problem';
import { OptionalDimensions } from '../../dimensions-editor/optional-dimensions/optional-dimensions';
import { DraftSession } from '../../drafts/draft-session';
import { toGalleryAlbum } from '../gallery-album';

/** A gallery collection's draft: the collection form with its dimensions. */
@Component({
	selector: 'app-gallery-collection-form',
	templateUrl: './gallery-collection-form.html',
	imports: [CollectionForm, OptionalDimensions]
})
export class GalleryCollectionForm {
	public readonly session =
		input.required<DraftSession<'gallery-collections'>>();
	public readonly published = output<EditorCollection>();
	public readonly discarded = output<void>();

	protected readonly dimensions = computed(
		() => this.session().fields().dimensions ?? []
	);
	protected readonly dimensionsProblem = computed(() =>
		findDimensionsProblem(this.dimensions())
	);
	protected readonly album = computed(() =>
		toGalleryAlbum(this.session().fields().slug ?? '')
	);
}
