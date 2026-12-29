import { Component, computed, input } from '@angular/core';
import {
	AnalyticsMeasure,
	BreakdownRow,
	MEASURE_LABELS
} from '../../analytics-breakdowns';
import { formatCount } from '../../analytics-format';

/** A ranked list of counts, each with a bar relative to the largest. */
@Component({
	selector: 'app-breakdown-card',
	templateUrl: './breakdown-card.html',
	styleUrl: './breakdown-card.scss',
	host: { '[class.page-views]': "measure() === 'pageViews'" }
})
export class BreakdownCard {
	public readonly heading = input.required<string>();
	public readonly measure = input.required<AnalyticsMeasure>();
	public readonly rows = input.required<readonly BreakdownRow[]>();

	protected readonly measureLabel = computed(
		() => MEASURE_LABELS[this.measure()]
	);
	protected readonly bars = computed(() => {
		const largest = Math.max(1, ...this.rows().map(({ count }) => count));
		return this.rows().map(({ name, count }) => ({
			name,
			count: formatCount(count),
			widthPercent: (count / largest) * 100
		}));
	});
}
