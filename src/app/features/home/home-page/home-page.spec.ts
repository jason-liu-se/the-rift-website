import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { ANY_URL_ROUTES } from 'src/app/testing/render-component';
import { HomePage } from './home-page';

describe('HomePage', () => {
	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [HomePage],
			providers: [provideRouter(ANY_URL_ROUTES)]
		});
	});

	function render() {
		const fixture = TestBed.createComponent(HomePage);
		fixture.detectChanges();
		const element: HTMLElement = fixture.nativeElement;

		return { fixture, element };
	}

	it.each([
		{ selector: '.primary-button', label: 'Join', url: '/join' },
		{ selector: '.secondary-button', label: 'Learn More', url: '/about' }
	])(
		'navigates to $url when $label is clicked',
		async ({ selector, label, url }) => {
			const { fixture, element } = render();
			const button = element.querySelector<HTMLButtonElement>(selector)!;

			expect(button.textContent?.trim()).toBe(label);
			button.click();
			await fixture.whenStable();

			expect(TestBed.inject(Router).url).toBe(url);
		}
	);
});
