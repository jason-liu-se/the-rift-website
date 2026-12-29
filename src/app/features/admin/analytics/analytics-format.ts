const COUNT_FORMAT = new Intl.NumberFormat('en-GB');
const REGION_NAMES = new Intl.DisplayNames('en', { type: 'region' });
// The API's days are UTC.
const DAY_FORMAT = new Intl.DateTimeFormat('en-GB', {
	day: 'numeric',
	month: 'short',
	timeZone: 'UTC'
});

/** Cloudflare's codes that aren't countries. */
const SPECIAL_COUNTRY_CODES: Record<string, string> = {
	XX: 'Unknown',
	T1: 'Tor network'
};

/** "12,345". */
export function formatCount(count: number): string {
	return COUNT_FORMAT.format(count);
}

/** A YYYY-MM-DD date as "4 Mar". */
export function formatDay(date: string): string {
	return DAY_FORMAT.format(new Date(date));
}

/** A two-letter code as the country's name; any other text as it is. */
export function formatCountry(code: string): string {
	if (code in SPECIAL_COUNTRY_CODES) {
		return SPECIAL_COUNTRY_CODES[code];
	}
	// DisplayNames throws for anything that isn't shaped like a code.
	return /^[A-Z]{2}$/.test(code) ? REGION_NAMES.of(code)! : code;
}

/** `ChromeMobile` as "Chrome Mobile". */
export function formatBrowser(browser: string): string {
	return browser.replace(/(?<=[a-z])Mobile$/, ' Mobile');
}

/** `desktop` as "Desktop". */
export function formatDevice(device: string): string {
	return device.charAt(0).toUpperCase() + device.slice(1);
}

/**
 * How a count compares with the previous period's: "Up 12% from 1,240 in the
 * previous 7 days".
 */
export function describeChange(
	count: number,
	previousCount: number,
	isPreviousEstimate: boolean,
	days: number
): string {
	if (previousCount === 0) {
		return `No results for the previous ${days} days`;
	}
	const percent = Math.round((count / previousCount - 1) * 100);
	const previous = `${isPreviousEstimate ? 'about ' : ''}${formatCount(previousCount)} in the previous ${days} days`;
	if (percent === 0) {
		return `Level with ${previous}`;
	}
	return `${percent > 0 ? 'Up' : 'Down'} ${formatCount(Math.abs(percent))}% from ${previous}`;
}
