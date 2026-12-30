import {
	Component,
	ElementRef,
	effect,
	inject,
	input,
	output,
	viewChild
} from '@angular/core';
import {
	Turnstile,
	TurnstileState
} from '../../../../../core/turnstile/turnstile';

/** Turnstile's check. Render it in the browser only (`@defer`). */
@Component({
	selector: 'app-turnstile-widget',
	templateUrl: './turnstile-widget.html',
	styleUrl: './turnstile-widget.scss'
})
export class TurnstileWidget {
	private turnstile = inject(Turnstile);

	public readonly action = input.required<string>();
	/** Change it for a new check: each token works once. */
	public readonly attempt = input.required<number>();
	public readonly stateChange = output<TurnstileState>();

	private container =
		viewChild.required<ElementRef<HTMLElement>>('container');

	constructor() {
		effect((onCleanup) => {
			this.attempt();
			onCleanup(
				this.turnstile.showCheck(
					this.container().nativeElement,
					this.action(),
					(state) => this.stateChange.emit(state)
				)
			);
		});
	}
}
