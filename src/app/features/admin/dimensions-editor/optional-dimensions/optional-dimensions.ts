import { Component, input, output } from '@angular/core';
import { ImageUploadForm } from 'src/app/core/api/api-requests';
import { Dimension } from 'src/app/core/api/api-responses';
import { DimensionsEditor } from '../dimensions-editor';

/**
 * A gallery collection's or download's dimensions (a name and image each,
 * none required) under their heading, with why they can't be published.
 */
@Component({
	selector: 'app-optional-dimensions',
	templateUrl: './optional-dimensions.html',
	styleUrl: './optional-dimensions.scss',
	imports: [DimensionsEditor]
})
export class OptionalDimensions {
	public readonly dimensions = input.required<readonly Dimension[]>();
	public readonly dimensionsChange = output<Dimension[]>();
	/** The heading's level under the form's own. */
	public readonly headingLevel = input.required<3 | 4>();
	/** Where image uploads go; without one, uploads are off. */
	public readonly album = input<ImageUploadForm>();
	public readonly noAlbumHint = input('');
	/** Shown below the cards. */
	public readonly problem = input<string>();
}
