import { MediaMatcher } from '@angular/cdk/layout';
import { DestroyRef, Directive, ElementRef, inject } from '@angular/core';
import { Motion } from '../arrive/motion';
import { Point, wholeSquares } from './crumble-path';

const TIME_IN_MS = 400;
const TIME_OUT_MS = 200;

// Variants without a fill to break, `delete`, and anything disabled.
const NO_CRUMBLE =
	'[data-variant="delete"], [data-variant="plain"], :disabled, [aria-disabled="true"]';

const COVER_STYLE = `position: absolute; inset: 0; box-sizing: border-box; display: flex;
	flex-direction: inherit; align-items: inherit; justify-content: inherit; gap: inherit;
	padding: inherit; border-radius: inherit; pointer-events: none;
	color: var(--warm-white); background: var(--fill-rest);`;

const easeOut = (t: number): number => 1 - (1 - t) ** 3;

/**
 * Breaks a button's fill away in squares while the mouse is on it. The host
 * needs the control styles (`button/_control.scss`).
 *
 * While it runs, `data-crumbling` gives the button its hover look, and a copy of
 * the resting button lies over it, cut to the squares still whole. So each part
 * of the label always has the colour that goes with the fill behind it.
 */
@Directive({
	host: {
		'(pointerenter)': 'crumbleIn($event)',
		'(pointerleave)': 'crumbleOut()'
	}
})
export class Crumble {
	private readonly button =
		inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
	private readonly motion = inject(Motion);
	private readonly media = inject(MediaMatcher);

	private origin: Point = { x: 0, y: 0 };
	private progress = 0;
	private frame = 0;
	private cover: HTMLElement | null = null;

	constructor() {
		// Only if it ran: the server destroys buttons too, and has no frames.
		inject(DestroyRef).onDestroy(() => {
			if (this.frame) {
				cancelAnimationFrame(this.frame);
			}
		});
	}

	protected crumbleIn(event: PointerEvent): void {
		// Keyboard focus already has the hover look.
		if (event.pointerType === 'touch' || !this.canRun()) {
			return;
		}
		if (!this.cover) {
			const box = this.button.getBoundingClientRect();
			this.origin = {
				x: event.clientX - box.left,
				y: event.clientY - box.top
			};
			this.progress = 0;
		}
		this.animateTo(1, TIME_IN_MS);
	}

	protected crumbleOut(): void {
		if (this.progress === 0 && !this.cover) {
			return;
		}
		if (!this.canRun()) {
			this.stop(0);
		} else {
			this.animateTo(0, TIME_OUT_MS);
		}
	}

	private canRun(): boolean {
		return (
			this.motion.allowed() &&
			// The same condition as the hover styles, and colours the visitor chose stay.
			this.media.matchMedia('(hover: hover) and (forced-colors: none)')
				.matches &&
			!this.button.matches(NO_CRUMBLE) &&
			!this.button.matches(':focus-visible')
		);
	}

	// From wherever it is, so turning back halfway doesn't jump.
	private animateTo(target: 0 | 1, fullTime: number): void {
		cancelAnimationFrame(this.frame);
		const from = this.progress;
		const time = fullTime * Math.abs(target - from);
		const start = performance.now();

		const step = (now: number): void => {
			if (!this.canRun()) {
				this.stop(0);
				return;
			}
			const t = time ? Math.min(1, Math.max(0, (now - start) / time)) : 1;
			this.progress = from + (target - from) * easeOut(t);
			if (t === 1) {
				this.stop(target);
				return;
			}
			this.draw();
			this.frame = requestAnimationFrame(step);
		};
		step(start);
	}

	// Measured and copied each time: the size and label can change mid-way.
	private draw(): void {
		if (!this.cover) {
			this.cover = this.button.ownerDocument.createElement('span');
			this.cover.setAttribute('aria-hidden', 'true');
			this.cover.setAttribute('inert', '');
			this.cover.setAttribute('data-crumble-cover', '');
			this.cover.style.cssText = COVER_STYLE;
		}
		const label = Array.from(this.button.childNodes).filter(
			(node) => node !== this.cover
		);
		this.cover.replaceChildren(
			...label.map((node) => node.cloneNode(true))
		);
		this.cover.style.clipPath = wholeSquares(
			this.button.offsetWidth,
			this.button.offsetHeight,
			this.origin,
			this.progress
		);
		this.button.append(this.cover);
		this.button.setAttribute('data-crumbling', '');
	}

	// Leaves nothing behind but the CSS state.
	private stop(progress: 0 | 1): void {
		cancelAnimationFrame(this.frame);
		this.progress = progress;
		this.cover?.remove();
		this.cover = null;
		this.button.removeAttribute('data-crumbling');
	}
}
