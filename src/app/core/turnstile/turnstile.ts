import { DOCUMENT, Injectable, inject, isDevMode } from '@angular/core';
import { TURNSTILE_SITE_KEY, TURNSTILE_TEST_SITE_KEY } from '../config/contact';

// Cloudflare requires this exact URL: a proxied or cached copy breaks.
const SCRIPT_URL =
	'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface TurnstileSdk {
	render(container: HTMLElement, options: Record<string, unknown>): string;
	remove(widgetId: string): void;
}

export type TurnstileState =
	| { status: 'checking' }
	| { status: 'passed'; token: string }
	| { status: 'failed' };

/** Cloudflare's check that a visitor is a person. Browser only. */
@Injectable({ providedIn: 'root' })
export class Turnstile {
	private document = inject(DOCUMENT);

	private sdk?: Promise<TurnstileSdk>;

	/**
	 * Shows the check in `container`, reporting each change of state, and
	 * returns a function that removes it. It renews an expired token itself.
	 */
	public showCheck(
		container: HTMLElement,
		action: string,
		reportState: (state: TurnstileState) => void
	): () => void {
		let isRemoved = false;
		let removeWidget: (() => void) | undefined;

		reportState({ status: 'checking' });
		this.loadSdk()
			.then((sdk) => {
				if (isRemoved) {
					return;
				}
				const widgetId = sdk.render(container, {
					sitekey: isDevMode()
						? TURNSTILE_TEST_SITE_KEY
						: TURNSTILE_SITE_KEY,
					action,
					theme: 'light',
					size: 'flexible',
					'response-field': false,
					callback: (token: string) =>
						reportState({ status: 'passed', token }),
					'expired-callback': () =>
						reportState({ status: 'checking' }),
					'error-callback': () => reportState({ status: 'failed' })
				});
				removeWidget = () => sdk.remove(widgetId);
			})
			.catch(() => {
				if (!isRemoved) {
					reportState({ status: 'failed' });
				}
			});

		return () => {
			isRemoved = true;
			removeWidget?.();
		};
	}

	/** Loads the script once; after a failure, the next call tries again. */
	private loadSdk(): Promise<TurnstileSdk> {
		this.sdk ??= new Promise<TurnstileSdk>((resolve, reject) => {
			const script = this.document.createElement('script');
			script.src = SCRIPT_URL;
			script.onload = () =>
				resolve(
					(window as unknown as { turnstile: TurnstileSdk }).turnstile
				);
			script.onerror = () => {
				script.remove();
				this.sdk = undefined;
				reject(new Error('Turnstile failed to load'));
			};
			this.document.head.append(script);
		});
		return this.sdk;
	}
}
