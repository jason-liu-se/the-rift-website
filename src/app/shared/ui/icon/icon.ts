import { Component, input } from '@angular/core';
import type { IconNode } from 'lucide';

/**
 * A Lucide icon: `<svg [appIcon]="ArrowRight"></svg>`, with `ArrowRight`
 * imported from `lucide`. Decorative, so name the control or text beside it.
 */
@Component({
	// An attribute on `<svg>`, so the icon stays a single element.
	// eslint-disable-next-line @angular-eslint/component-selector
	selector: 'svg[appIcon]',
	templateUrl: './icon.html',
	// Lucide's defaults. CSS overrides the size.
	host: {
		'aria-hidden': 'true',
		width: '24',
		height: '24',
		viewBox: '0 0 24 24',
		fill: 'none',
		stroke: 'currentColor',
		'stroke-width': '2',
		'stroke-linecap': 'round',
		'stroke-linejoin': 'round'
	}
})
export class Icon {
	public readonly appIcon = input.required<IconNode>();
}
