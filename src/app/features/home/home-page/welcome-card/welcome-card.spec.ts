import { TestBed } from '@angular/core/testing';

import { renderComponent } from 'src/app/testing/render-component';
import { WelcomeCard } from './welcome-card';

function render(inputs: Partial<WelcomeCard> = {}): HTMLElement {
	return renderComponent(WelcomeCard, inputs).nativeElement;
}

describe('WelcomeCard', () => {
	beforeEach(() => {
		TestBed.configureTestingModule({ imports: [WelcomeCard] });
	});

	it('shows the header image, as the page heading, and the description', () => {
		const element = render({
			headerUrl: 'assets/logo.png',
			headerAlt: 'The Rift',
			desc: 'Welcome to The Rift'
		});
		const header = element.querySelector('h1.image-header img');

		expect(header?.getAttribute('src')).toBe('assets/logo.png');
		expect(header?.getAttribute('alt')).toBe('The Rift');
		expect(element.querySelector('.description')?.textContent?.trim()).toBe(
			'Welcome to The Rift'
		);
	});
});
