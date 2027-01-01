import { Component, input } from '@angular/core';
import { Crumble } from '../crumble/crumble';

export type ButtonVariant = 'main' | 'main-outline' | 'second' | 'delete';
export type ButtonSize = 'small' | 'medium' | 'large';

/** The redesign's button, on a real `<button>` or link. */
@Component({
	// An attribute, so links stay links and buttons keep their behaviour.
	// eslint-disable-next-line @angular-eslint/component-selector
	selector: 'button[appButton], a[appButton]',
	templateUrl: './button.html',
	styleUrl: './button.scss',
	hostDirectives: [Crumble],
	host: {
		'[attr.data-variant]': 'variant()',
		'[attr.data-size]': 'size()'
	}
})
export class Button {
	public readonly variant = input<ButtonVariant>('main');
	public readonly size = input<ButtonSize>('medium');
}
