import { Component, input } from '@angular/core';
import { Crumble } from '../crumble/crumble';

export type IconButtonVariant = 'filled' | 'plain';

/**
 * A button or link that shows only an icon. Give it an `aria-label`, and one
 * `<svg>` icon as its content.
 */
@Component({
	// An attribute, so links stay links and buttons keep their behaviour.
	// eslint-disable-next-line @angular-eslint/component-selector
	selector: 'button[appIconButton], a[appIconButton]',
	templateUrl: './icon-button.html',
	styleUrl: './icon-button.scss',
	hostDirectives: [Crumble],
	host: { '[attr.data-variant]': 'variant()' }
})
export class IconButton {
	public readonly variant = input<IconButtonVariant>('filled');
}
