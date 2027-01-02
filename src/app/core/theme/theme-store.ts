import { MediaMatcher } from '@angular/cdk/layout';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
	Injectable,
	PLATFORM_ID,
	computed,
	effect,
	inject,
	signal
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { fromEvent } from 'rxjs';
import {
	BrowserStorage,
	STORAGE_KEYS
} from '../browser-storage/browser-storage';

export type Theme = 'dark' | 'light';

/**
 * The site's theme: the saved choice, or the device setting without one, kept
 * on `<html data-theme>`. The script in index.html applies the same rule before
 * first paint. The server can't know either, so it leaves the attribute off.
 */
@Injectable({ providedIn: 'root' })
export class ThemeStore {
	private readonly storage = inject(BrowserStorage);
	private readonly lightDeviceQuery = inject(MediaMatcher).matchMedia(
		'(prefers-color-scheme: light)'
	);
	private readonly savedTheme = signal(this.readSaved());
	private readonly deviceTheme = signal<Theme>(
		this.lightDeviceQuery.matches ? 'light' : 'dark'
	);

	public readonly theme = computed(
		() => this.savedTheme() ?? this.deviceTheme()
	);

	constructor() {
		if (!isPlatformBrowser(inject(PLATFORM_ID))) {
			return;
		}
		const root = inject(DOCUMENT).documentElement;
		effect(() => (root.dataset['theme'] = this.theme()));
		fromEvent<MediaQueryListEvent>(this.lightDeviceQuery, 'change')
			.pipe(takeUntilDestroyed())
			.subscribe(({ matches }) =>
				this.deviceTheme.set(matches ? 'light' : 'dark')
			);
		this.storage
			.changesFromOtherTabs(STORAGE_KEYS.theme)
			.pipe(takeUntilDestroyed())
			.subscribe(() => this.savedTheme.set(this.readSaved()));
	}

	public toggle(): void {
		const theme: Theme = this.theme() === 'dark' ? 'light' : 'dark';
		this.savedTheme.set(theme);
		this.storage.set('local', STORAGE_KEYS.theme, theme);
	}

	private readSaved(): Theme | null {
		const saved = this.storage.get('local', STORAGE_KEYS.theme);
		return saved === 'dark' || saved === 'light' ? saved : null;
	}
}
