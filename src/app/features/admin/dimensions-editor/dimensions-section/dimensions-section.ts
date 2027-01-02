import { Component, booleanAttribute, input, output } from '@angular/core';
import { ImageUploadForm } from 'src/app/core/api/api-requests';
import { Dimension } from 'src/app/core/api/api-responses';
import { DimensionsEditor } from '../dimensions-editor';

/**
 * A gallery collection's or download's dimensions (a name and image each)
 * under their heading, with why they can't be published.
 */
@Component({
	selector: 'app-dimensions-section',
	templateUrl: './dimensions-section.html',
	styleUrl: './dimensions-section.scss',
	imports: [DimensionsEditor]
})
export class DimensionsSection {
	public readonly dimensions = input.required<readonly Dimension[]>();
	public readonly dimensionsChange = output<Dimension[]>();
	/** At least one is needed (publishing checks). */
	public readonly required = input(false, { transform: booleanAttribute });
	/** The heading's level under the form's own. */
	public readonly headingLevel = input.required<3 | 4>();
	/** Where image uploads go; without one, uploads are off. */
	public readonly album = input<ImageUploadForm>();
	public readonly noAlbumHint = input('');
	/** Shown below the cards. */
	public readonly problem = input<string>();
}
