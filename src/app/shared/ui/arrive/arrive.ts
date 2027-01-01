import {
	afterNextRender,
	DestroyRef,
	Directive,
	ElementRef,
	inject,
	input,
	numberAttribute
} from '@angular/core';
import { ArriveObserver } from './arrive-observer';
import { Motion } from '../motion/motion';

export type ArriveFrom = 'up' | 'left' | 'right';

// Something that first appears higher than this share of the screen was jumped
// to (an anchor, find in page, the End key) rather than scrolled to.
const JUMPED_ABOVE = 0.7;

/**
 * Moves its element into place the first time the visitor scrolls to it. The
 * styles are in `src/_redesigned.scss`.
 *
 * Nothing is hidden until the observer has reported the element below the
 * screen, so it stays visible without scripts, before hydration, and if the
 * observer never fires.
 */
@Directive({
	selector: '[appArrive]',
	host: {
		'[attr.data-arrive]': 'appArrive()',
		'[style.--arrive-order]': 'arriveOrder()',
		'(focusin)': 'show()',
		// Cancelled by `display: none` or reduced motion; it mustn't replay.
		'(animationend)': 'onAnimationOver($event)',
		'(animationcancel)': 'onAnimationOver($event)'
	}
})
export class Arrive {
	private readonly element =
		inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
	private readonly observer = inject(ArriveObserver);
	private readonly motion = inject(Motion);
	private isWaiting = false;
	private stopWatching: (() => void) | null = null;

	public readonly appArrive = input('up', {
		transform: (from: ArriveFrom | ''): ArriveFrom => from || 'up'
	});
	/** Each step waits a little longer, for items that arrive together. */
	public readonly arriveOrder = input(0, { transform: numberAttribute });

	constructor() {
		afterNextRender(() => {
			if (
				!this.motion.isAllowed() ||
				typeof IntersectionObserver === 'undefined'
			) {
				return;
			}

			this.stopWatching = this.observer.watch(this.element, (entry) =>
				this.revealOnScroll(entry)
			);
		});
		inject(DestroyRef).onDestroy(() => this.stopWatching?.());
	}

	protected show(): void {
		this.finish(null);
	}

	protected onAnimationOver(event: AnimationEvent): void {
		if (event.target === this.element) {
			this.element.removeAttribute('data-arrive-state');
		}
	}

	private revealOnScroll(entry: IntersectionObserverEntry): void {
		const screenHeight = entry.rootBounds?.height ?? window.innerHeight;
		const { top } = entry.boundingClientRect;

		if (!this.isWaiting) {
			const isBelow = !entry.isIntersecting && top >= screenHeight;
			if (
				!isBelow ||
				!this.motion.isAllowed() ||
				this.element.contains(document.activeElement)
			) {
				this.show();
				return;
			}
			this.isWaiting = true;
			this.element.setAttribute('data-arrive-state', 'waiting');
		} else if (entry.isIntersecting) {
			const isJumped =
				top < screenHeight * JUMPED_ABOVE || this.holdsAnchor();
			this.finish(
				isJumped || !this.motion.isAllowed() ? null : 'arriving'
			);
		}
	}

	private holdsAnchor(): boolean {
		const id = window.location.hash.slice(1);
		return !!id && this.element.contains(document.getElementById(id));
	}

	// It only ever arrives once.
	private finish(state: 'arriving' | null): void {
		this.stopWatching?.();
		this.stopWatching = null;
		if (state) {
			this.element.setAttribute('data-arrive-state', state);
		} else {
			this.element.removeAttribute('data-arrive-state');
		}
	}
}
