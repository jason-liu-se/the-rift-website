import {
	AnalyticsBreakdownEntry,
	AnalyticsCounts,
	SiteAnalytics
} from 'src/app/core/api/api-responses';
import { formatBrowser, formatCountry, formatDevice } from './analytics-format';

export type AnalyticsMeasure = keyof AnalyticsCounts;

/** Each count's name, wherever it's shown. */
export const MEASURE_LABELS: Record<AnalyticsMeasure, string> = {
	visits: 'Visits',
	pageViews: 'Page views'
};

export interface BreakdownRow {
	name: string;
	count: number;
}

export interface AnalyticsBreakdown {
	heading: string;
	/** What the rows count, and are ranked by. */
	measure: AnalyticsMeasure;
	toRows: (analytics: SiteAnalytics) => BreakdownRow[];
}

/** The page's ranked lists, in order. */
export const ANALYTICS_BREAKDOWNS: readonly AnalyticsBreakdown[] = [
	{
		heading: 'Pages',
		measure: 'pageViews',
		toRows: ({ pages }) => toRows(pages, 'pageViews')
	},
	{
		heading: 'Moves between pages',
		measure: 'pageViews',
		toRows: ({ pageFlows }) =>
			pageFlows.map(({ from, to, pageViews }) => ({
				name: `${from} → ${to}`,
				count: pageViews
			}))
	},
	{
		heading: 'Referrers',
		measure: 'visits',
		toRows: ({ referrers }) =>
			toRows(referrers, 'visits', (host) => host || 'Direct visit')
	},
	{
		heading: 'Countries',
		measure: 'visits',
		toRows: ({ countries }) => toRows(countries, 'visits', formatCountry)
	},
	{
		heading: 'Devices',
		measure: 'visits',
		toRows: ({ devices }) => toRows(devices, 'visits', formatDevice)
	},
	{
		heading: 'Browsers',
		measure: 'visits',
		toRows: ({ browsers }) => toRows(browsers, 'visits', formatBrowser)
	},
	{
		heading: 'Operating systems',
		measure: 'visits',
		toRows: ({ operatingSystems }) => toRows(operatingSystems, 'visits')
	}
];

function toRows(
	entries: readonly AnalyticsBreakdownEntry[],
	measure: AnalyticsMeasure,
	formatName: (name: string) => string = (name) => name
): BreakdownRow[] {
	return entries.map((entry) => ({
		name: formatName(entry.name) || 'Unknown',
		count: entry[measure]
	}));
}
