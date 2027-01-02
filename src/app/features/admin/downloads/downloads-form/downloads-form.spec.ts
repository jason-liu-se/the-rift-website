import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CollectionsStore } from '../../collections-store';
import { DimensionsSection } from '../../dimensions-editor/dimensions-section/dimensions-section';
import { providePublishSettings } from '../../draft-editor/publish-settings';
import { DownloadsForm } from './downloads-form';

describe('DownloadsForm', () => {
	it("sends the first dimension's image as the download's own", () => {
		const session = { fields: signal({}), update: vi.fn() };
		TestBed.configureTestingModule({
			providers: [
				provideHttpClient(),
				provideHttpClientTesting(),
				providePublishSettings(),
				CollectionsStore
			]
		});
		const fixture = TestBed.createComponent(DownloadsForm);
		fixture.componentRef.setInput('session', session);
		fixture.detectChanges();
		const section: DimensionsSection = fixture.debugElement.query(
			By.directive(DimensionsSection)
		).componentInstance;
		const nether = { name: 'Nether', imageUrl: '/nether.webp' };
		const end = { name: 'End', imageUrl: '/end.webp' };

		section.dimensionsChange.emit([nether, end]);
		expect(session.update).toHaveBeenLastCalledWith({
			dimensions: [nether, end],
			imageUrl: '/nether.webp'
		});

		section.dimensionsChange.emit([end, nether]);
		expect(session.update).toHaveBeenLastCalledWith({
			dimensions: [end, nether],
			imageUrl: '/end.webp'
		});
	});
});
