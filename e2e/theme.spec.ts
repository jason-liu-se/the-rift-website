// The theme is on <html> before the app boots (the script in index.html), and
// ThemeStore then agrees with it.
import { Page } from '@playwright/test';
import { gotoRoute } from './support/navigation';
import { TAG } from './support/projects';
import { routeFor } from './support/routes';
import { expect, test } from './support/test';

interface ICase {
	name: string;
	saved?: string;
	blocked?: boolean;
	device: 'dark' | 'light';
	theme: 'dark' | 'light';
}

const CASES: readonly ICase[] = [
	{ name: 'a saved choice', saved: 'light', device: 'dark', theme: 'light' },
	{ name: 'no saved choice', device: 'light', theme: 'light' },
	{ name: 'an invalid one', saved: 'sepia', device: 'dark', theme: 'dark' },
	{ name: 'blocked storage', blocked: true, device: 'light', theme: 'light' }
];

/** Each theme's `--page`, so a lost block of tokens fails. */
const PAGE_COLOURS = { dark: '#1f1b27', light: '#fff2d5' } as const;

const html = (page: Page) => page.locator('html');

const pageColour = (page: Page) =>
	html(page).evaluate((root) =>
		getComputedStyle(root).getPropertyValue('--page')
	);

/** Keeps every theme `<html>` is given, to catch one that flashes by. */
async function recordThemes(page: Page, testCase: ICase): Promise<void> {
	await page.addInitScript(({ saved, blocked }) => {
		if (saved) {
			localStorage.setItem('theme', saved);
		}
		if (blocked) {
			Storage.prototype.getItem = () => {
				throw new DOMException('Blocked', 'SecurityError');
			};
		}
		const seen = new Set<string>();
		Object.assign(window, { seenThemes: seen });
		new MutationObserver((changes) => {
			for (const { target } of changes) {
				seen.add((target as HTMLElement).dataset['theme'] ?? 'none');
			}
		}).observe(document, {
			subtree: true,
			attributeFilter: ['data-theme']
		});
	}, testCase);
}

const seenThemes = (page: Page) =>
	page.evaluate(() => [
		...(window as unknown as { seenThemes: Set<string> }).seenThemes
	]);

test.describe('theme', { tag: TAG.desktopOnly }, () => {
	// A prerendered route and a server-rendered one.
	for (const path of ['/about', '/news']) {
		for (const testCase of CASES) {
			test(`${path} with ${testCase.name}`, async ({ page }) => {
				await page.emulateMedia({ colorScheme: testCase.device });
				await recordThemes(page, testCase);
				await page.route('**/*', (route) =>
					route.request().resourceType() === 'script'
						? route.abort()
						: route.fallback()
				);
				await page.goto(path);
				await expect(html(page)).toHaveAttribute(
					'data-theme',
					testCase.theme
				);
				expect(await pageColour(page)).toBe(
					PAGE_COLOURS[testCase.theme]
				);

				await page.unroute('**/*');
				await gotoRoute(page, routeFor(path));

				expect(await seenThemes(page)).toEqual([testCase.theme]);
			});
		}
	}

	test('follows the device setting when it changes', async ({ page }) => {
		await page.emulateMedia({ colorScheme: 'dark' });
		await gotoRoute(page, routeFor('/about'));

		await page.emulateMedia({ colorScheme: 'light' });

		await expect(html(page)).toHaveAttribute('data-theme', 'light');
	});

	test.describe('without scripts', () => {
		test.use({ javaScriptEnabled: false });

		test('colours follow the device setting', async ({ page }) => {
			await page.goto('/about');

			await page.emulateMedia({ colorScheme: 'dark' });
			await expect.poll(() => pageColour(page)).toBe(PAGE_COLOURS.dark);

			await page.emulateMedia({ colorScheme: 'light' });
			await expect.poll(() => pageColour(page)).toBe(PAGE_COLOURS.light);
		});
	});
});
