import { CdkTextareaAutosize } from '@angular/cdk/text-field';
import {
	Component,
	booleanAttribute,
	computed,
	input,
	model
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { isNearLimit } from '../near-limit';

/**
 * A text box that grows with its text, from `minRows` to `maxRows`, and counts
 * its characters near `maxLength`.
 */
@Component({
	selector: 'app-text-area-field',
	templateUrl: './text-area-field.html',
	styles: ':host { display: block; } mat-form-field { width: 100%; }',
	imports: [
		CdkTextareaAutosize,
		FormsModule,
		MatFormField,
		MatHint,
		MatInput,
		MatLabel
	]
})
export class TextAreaField {
	public readonly text = model('');
	public readonly label = input.required<string>();
	public readonly maxLength = input.required<number>();
	public readonly minRows = input.required<number>();
	public readonly maxRows = input.required<number>();
	public readonly required = input(false, { transform: booleanAttribute });
	public readonly hint = input('');

	protected readonly isCountShown = computed(() =>
		isNearLimit(this.text(), this.maxLength())
	);
}
