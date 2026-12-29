import { provideHttpClient } from '@angular/common/http';
import {
	HttpTestingController,
	provideHttpClientTesting
} from '@angular/common/http/testing';
import { Component, input } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SiteAnalytics } from 'src/app/core/api/api-responses';
import { siteAnalytics } from 'src/app/testing/api-fixtures';
import { environment } from 'src/environments/environment';
import { AnalyticsPage } from './analytics-page';
import { DailyChart } from './daily-chart/daily-chart';

const ANALYTICS_URL = `${environment.API_URL}/editor/analytics`;

/** jsdom has no canvas to draw the chart on. */
@Component({ selector: 'app-daily-chart', template: '' })
class DailyChartStub {
	public readonly daily = input<SiteAnalytics['daily']>();
}

describe('AnalyticsPage', () => {
	let fixture: ComponentFixture<AnalyticsPage>;
	let http: HttpTestingController;

	function open(days?: string): void {
		TestBed.configureTestingModule({
			providers: [
				provideHttpClient(),
				provideHttpClientTesting(),
				provideRouter([])
			]
		}).overrideComponent(AnalyticsPage, {
			remove: { imports: [DailyChart] },
			add: { imports: [DailyChartStub] }
		});
		fixture = TestBed.createComponent(AnalyticsPage);
		fixture.componentRef.setInput('days', days);
		fixture.detectChanges();
		http = TestBed.inject(HttpTestingController);
	}

	const text = () => {
		fixture.detectChanges();
		return fixture.nativeElement.textContent.replace(/\s+/g, ' ');
	};

	it.each([
		['90', 90],
		['12', 7],
		[undefined, 7]
	])('asks for the period in the URL: %s is %i days', (days, sent) => {
		open(days);

		const { request } = http.expectOne(`${ANALYTICS_URL}?days=${sent}`);
		expect(request.withCredentials).toBe(true);
	});

	it('names direct visits', () => {
		open();
		http.expectOne(`${ANALYTICS_URL}?days=7`).flush(siteAnalytics(7));

		expect(text()).toContain('Direct visit');
	});

	it('says when nobody visited', () => {
		open('7');
		http.expectOne(`${ANALYTICS_URL}?days=7`).flush({
			...siteAnalytics(7),
			totals: { visits: 0, pageViews: 0 }
		});

		expect(text()).toContain('Nobody visited');
	});

	it('loads again after a failure', () => {
		open();
		http.expectOne(`${ANALYTICS_URL}?days=7`).flush(null, {
			status: 500,
			statusText: 'Server Error'
		});
		expect(text()).toContain("Couldn't load");

		fixture.nativeElement
			.querySelector('app-fallback-panel button')
			.click();
		http.expectOne(`${ANALYTICS_URL}?days=7`).flush(siteAnalytics(7));

		expect(text()).not.toContain("Couldn't load");
		expect(text()).toContain('Direct visit');
	});

	it('asks again on refresh', () => {
		open();
		http.expectOne(`${ANALYTICS_URL}?days=7`).flush(siteAnalytics(7));
		fixture.detectChanges();

		fixture.nativeElement
			.querySelector('button[aria-label="Refresh"]')
			.click();

		http.expectOne(`${ANALYTICS_URL}?days=7`);
	});
});
