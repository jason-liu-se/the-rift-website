import { MediaMatcher } from '@angular/cdk/layout';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Arrive } from './arrive';

@Component({
	imports: [Arrive],
	template: `<div appArrive><a href="/news">News</a></div>`
})
class Host {}

const SCREEN = 800;

describe('Arrive', () => {
	let report: (top: number) => void;
	let element: HTMLElement;
	let page: HTMLElement;
	let reducedMotion: boolean;
	const state = (): string | null =>
		element.getAttribute('data-arrive-state');

	async function render(): Promise<void> {
		const fixture = TestBed.createComponent(Host);
		page = fixture.nativeElement as HTMLElement;
		document.body.append(page);
		fixture.autoDetectChanges();
		await fixture.whenStable();
		element = page.querySelector('div')!;
	}

	beforeEach(() => {
		reducedMotion = false;
		vi.stubGlobal(
			'IntersectionObserver',
			class {
				constructor(callback: (entries: object[]) => void) {
					report = (top) =>
						callback([
							{
								target: element,
								isIntersecting: top < SCREEN,
								boundingClientRect: { top },
								rootBounds: { height: SCREEN }
							}
						]);
				}
				public observe = vi.fn();
				public unobserve = vi.fn();
			}
		);
		TestBed.configureTestingModule({
			providers: [
				{
					provide: MediaMatcher,
					useValue: {
						matchMedia: (query: string) => ({
							matches:
								query === '(prefers-reduced-motion: reduce)' &&
								reducedMotion
						})
					}
				}
			]
		});
	});

	afterEach(() => {
		vi.unstubAllGlobals();
		page.remove();
		window.location.hash = '';
	});

	it('stays shown until the observer reports it below the screen', async () => {
		await render();
		expect(state()).toBeNull();

		report(900);
		expect(state()).toBe('waiting');
	});

	it('leaves what is on screen alone, for good', async () => {
		await render();

		report(300);
		report(900);

		expect(state()).toBeNull();
	});

	it('arrives when scrolled to, and ends up shown', async () => {
		await render();
		report(900);

		report(760);
		expect(state()).toBe('arriving');

		element.dispatchEvent(new Event('animationend'));
		expect(state()).toBeNull();
	});

	it('shows at once when it holds the anchor', async () => {
		await render();
		report(900);
		element.querySelector('a')!.id = 'latest';
		window.location.hash = '#latest';

		report(760);

		expect(state()).toBeNull();
	});

	it('does not replay an animation that was cancelled', async () => {
		await render();
		report(900);
		report(760);

		element.dispatchEvent(new Event('animationcancel'));

		expect(state()).toBeNull();
	});

	it.each([
		['a jump lands it high on the screen', () => report(100)],
		['focus moves into it', () => element.querySelector('a')!.focus()]
	])('shows at once when %s', async (_name, reach) => {
		await render();
		report(900);

		reach();

		expect(state()).toBeNull();
	});

	it('never hides anything with reduced motion', async () => {
		reducedMotion = true;
		await render();

		expect(state()).toBeNull();
	});
});
