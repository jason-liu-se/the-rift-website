import {
	describeChange,
	formatBrowser,
	formatCountry
} from './analytics-format';

describe('describeChange', () => {
	it.each([
		[112, 100, false, 'Up 12% from 100 in the previous 7 days'],
		[50, 1240, true, 'Down 96% from about 1,240 in the previous 7 days'],
		[100, 100, false, 'Level with 100 in the previous 7 days'],
		[0, 100, false, 'Down 100% from 100 in the previous 7 days'],
		[5, 0, false, 'No results for the previous 7 days']
	])(
		'%i after %i (estimate: %s) is "%s"',
		(count, previous, isEstimate, text) => {
			expect(describeChange(count, previous, isEstimate, 7)).toBe(text);
		}
	);
});

describe('formatCountry', () => {
	it.each([
		['CA', 'Canada'],
		['XX', 'Unknown'],
		['T1', 'Tor network'],
		['', '']
	])('"%s" is "%s"', (code, name) => {
		expect(formatCountry(code)).toBe(name);
	});
});

describe('formatBrowser', () => {
	it.each([
		['ChromeMobile', 'Chrome Mobile'],
		['Firefox', 'Firefox']
	])('"%s" is "%s"', (browser, name) => {
		expect(formatBrowser(browser)).toBe(name);
	});
});
