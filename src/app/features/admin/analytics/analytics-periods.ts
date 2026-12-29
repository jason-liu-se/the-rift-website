import { AnalyticsQuery } from 'src/app/core/api/api-requests';

export type AnalyticsPeriod = NonNullable<AnalyticsQuery['days']>;

/** The periods to choose from, in days: the ones the API answers. */
export const ANALYTICS_PERIODS: readonly AnalyticsPeriod[] = [7, 30, 90];
const DEFAULT_PERIOD: AnalyticsPeriod = 30;

/** The period in the URL's `days`, or the default if it isn't one. */
export function toAnalyticsPeriod(days: unknown): AnalyticsPeriod {
	return (
		ANALYTICS_PERIODS.find((period) => period === Number(days)) ??
		DEFAULT_PERIOD
	);
}
