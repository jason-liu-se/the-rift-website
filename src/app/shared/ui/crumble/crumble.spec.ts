import { MediaMatcher } from '@angular/cdk/layout';
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Button } from '../button/button';

@Component({
	imports: [Button],
	template: `<button appButton [variant]="variant()" [disabled]="disabled()">
		Join
	</button>`
})
class Host {
	public readonly variant = signal<'main' | 'delete'>('main');
	public readonly disabled = signal(false);
}

describe('Crumble', () => {
	let fixture: ComponentFixture<Host>;
	let button: HTMLButtonElement;
	let reducedMotion: boolean;
	let forcedColours: boolean;

	const point = (type: string, pointerType = 'mouse'): void => {
		button.dispatchEvent(
			Object.assign(new MouseEvent(type), {
				pointerType
			}) as unknown as PointerEvent
		);
	};
	const crumbling = (): boolean => button.hasAttribute('data-crumbling');

	beforeEach(async () => {
		vi.useFakeTimers({
			toFake: [
				'requestAnimationFrame',
				'cancelAnimationFrame',
				'performance'
			]
		});
		reducedMotion = false;
		forcedColours = false;
		const queries = new Map([
			['(prefers-reduced-motion: reduce)', () => reducedMotion],
			['(hover: hover) and (forced-colors: none)', () => !forcedColours]
		]);
		TestBed.configureTestingModule({
			providers: [
				{
					provide: MediaMatcher,
					useValue: {
						matchMedia: (query: string) => ({
							matches: queries.get(query)!()
						})
					}
				}
			]
		});
		fixture = TestBed.createComponent(Host);
		fixture.autoDetectChanges();
		await fixture.whenStable();
		button = (fixture.nativeElement as HTMLElement).querySelector(
			'button'
		)!;
	});

	afterEach(() => vi.useRealTimers());

	it('covers the button only while it runs, in and out', () => {
		point('pointerenter');
		expect(crumbling()).toBe(true);
		vi.advanceTimersByTime(500);
		expect(crumbling()).toBe(false);
		expect(button.textContent!.trim()).toBe('Join');

		point('pointerleave');
		expect(crumbling()).toBe(true);
		vi.advanceTimersByTime(300);
		expect(crumbling()).toBe(false);
		expect(button.textContent!.trim()).toBe('Join');
	});

	it.each([
		['a touch', () => undefined, 'touch'],
		['reduced motion', () => (reducedMotion = true), 'mouse'],
		['forced colours', () => (forcedColours = true), 'mouse'],
		['keyboard focus', () => button.focus(), 'mouse'],
		[
			'a disabled button',
			() => fixture.componentInstance.disabled.set(true),
			'mouse'
		],
		[
			'the delete variant',
			() => fixture.componentInstance.variant.set('delete'),
			'mouse'
		]
	])('does not start for %s', async (_name, arrange, pointerType) => {
		arrange();
		fixture.autoDetectChanges();
		await fixture.whenStable();

		point('pointerenter', pointerType);

		expect(crumbling()).toBe(false);
	});

	it('hides its copy of the label from assistive technology', () => {
		point('pointerenter');

		const copy = button.querySelector('[data-crumble-cover]')!;
		expect(copy.getAttribute('aria-hidden')).toBe('true');
		expect(copy.hasAttribute('inert')).toBe(true);
	});

	it('stops when the button becomes disabled halfway', async () => {
		point('pointerenter');
		vi.advanceTimersByTime(100);

		fixture.componentInstance.disabled.set(true);
		fixture.autoDetectChanges();
		await fixture.whenStable();
		vi.advanceTimersByTime(20);

		expect(crumbling()).toBe(false);
		expect(button.textContent!.trim()).toBe('Join');
	});

	// The server destroys every page it renders, and has no animation frames.
	it('is destroyed without animation frames', () => {
		vi.useRealTimers();
		vi.stubGlobal('cancelAnimationFrame', undefined);

		expect(() => fixture.destroy()).not.toThrow();

		vi.unstubAllGlobals();
	});
});
