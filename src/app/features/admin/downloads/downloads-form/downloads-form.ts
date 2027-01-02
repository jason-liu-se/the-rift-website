import { Component, computed, inject, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import {
	MAX_DOWNLOAD_DESCRIPTION_LENGTH,
	MAX_DOWNLOAD_TITLE_LENGTH,
	MAX_URL_LENGTH
} from 'src/app/core/config/content-limits';
import { Dimension } from 'src/app/core/api/api-responses';
import { CollectionSelect } from '../../collection-select/collection-select';
import { findDimensionsProblem } from '../../dimensions-editor/dimensions-problem';
import { DimensionsSection } from '../../dimensions-editor/dimensions-section/dimensions-section';
import { PublishSettings } from '../../draft-editor/publish-settings';
import { DRAFT_FIELDS } from '../../editor-content/editor-content-types';
import { DraftSession } from '../../drafts/draft-session';
import { TextAreaField } from '../../text-area-field/text-area-field';

/**
 * A download's fields: collection, title, description, download link, and
 * dimensions. Its position comes from dragging it in the list.
 */
@Component({
	selector: 'app-downloads-form',
	templateUrl: './downloads-form.html',
	styles: ':host { display: grid; gap: 16px; }',
	imports: [
		CollectionSelect,
		FormsModule,
		MatFormField,
		MatInput,
		MatLabel,
		DimensionsSection,
		TextAreaField
	]
})
export class DownloadsForm {
	private readonly settings = inject(PublishSettings);

	public readonly session = input.required<DraftSession<'downloads'>>();

	protected readonly spec = DRAFT_FIELDS.downloads;
	protected readonly maxTitleLength = MAX_DOWNLOAD_TITLE_LENGTH;
	protected readonly maxDescLength = MAX_DOWNLOAD_DESCRIPTION_LENGTH;
	protected readonly maxUrlLength = MAX_URL_LENGTH;
	protected readonly fields = computed(() => this.session().fields());
	protected readonly dimensionsProblem = computed(() =>
		this.settings.wasAttempted()
			? findDimensionsProblem(this.fields().dimensions ?? [])
			: undefined
	);

	/** The API needs an image of the download's own: its first dimension's. */
	protected setDimensions(dimensions: Dimension[]): void {
		this.update({ dimensions, imageUrl: dimensions[0]?.imageUrl ?? '' });
	}

	protected update(
		changes: Parameters<DraftSession<'downloads'>['update']>[0]
	): void {
		this.session().update(changes);
	}
}
