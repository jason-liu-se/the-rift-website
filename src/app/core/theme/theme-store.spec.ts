import { MediaMatcher } from '@angular/cdk/layout';
import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { STORAGE_KEYS } from '../browser-storage/browser-storage';
import { ThemeStore } from './theme-store';

describe('ThemeStore', () => {
	let device: EventTarget & { matches: boolean };

	function setDevice(light: boolean): void {
		device.matches = light;
		device.dispatchEvent(
			Object.assign(new Event('change'), { matches: light })
		);
	}

	function create(): ThemeStore {
		const store = TestBed.inject(ThemeStore);
		TestBed.tick();
		return store;
	}

	const applied = () => document.documentElement.dataset['theme'];

	beforeEach(() => {
		device = Object.assign(new EventTarget(), { matches: false });
		TestBed.configureTestingModule({
			providers: [
				{
					provide: MediaMatcher,
					useValue: { matchMedia: () => device }
				}
			]
		});
	});

	afterEach(() => {
		vi.restoreAllMocks();
		localStorage.clear();
		delete document.documentElement.dataset['theme'];
	});

	it('follows the device until a theme is chosen, then remembers it', () => {
		localStorage.setItem(STORAGE_KEYS.theme, 'sepia');
		const store = create();
		expect(store.theme()).toBe('dark');

		setDevice(true);
		TestBed.tick();
		expect(applied()).toBe('light');

		store.toggle();
		TestBed.tick();
		expect(applied()).toBe('dark');
		expect(localStorage.getItem(STORAGE_KEYS.theme)).toBe('dark');

		setDevice(false);
		setDevice(true);
		expect(store.theme()).toBe('dark');
	});

	it('takes on a choice made or cleared in another tab', () => {
		const store = create();
		const otherTabSaves = (value: string | null) => {
			if (value === null) {
				localStorage.removeItem(STORAGE_KEYS.theme);
			} else {
				localStorage.setItem(STORAGE_KEYS.theme, value);
			}
			window.dispatchEvent(
				new StorageEvent('storage', { key: STORAGE_KEYS.theme })
			);
		};

		otherTabSaves('light');
		expect(store.theme()).toBe('light');

		otherTabSaves(null);
		expect(store.theme()).toBe('dark');
	});

	it('still switches when storage is blocked', () => {
		for (const method of ['getItem', 'setItem'] as const) {
			vi.spyOn(Storage.prototype, method).mockImplementation(() => {
				throw new DOMException('Blocked', 'SecurityError');
			});
		}
		const store = create();

		store.toggle();

		expect(store.theme()).toBe('light');
	});

	it('leaves the theme to the browser when rendering on the server', () => {
		TestBed.overrideProvider(PLATFORM_ID, { useValue: 'server' });

		create();

		expect(applied()).toBeUndefined();
	});
});
