import { Component, computed, input } from '@angular/core';
import { AnalyticsPeriod } from '../../analytics-periods';
import { describeChange, formatCount } from '../../analytics-format';

/** One total, and how it compares with the period before. */
@Component({
	selector: 'app-total-tile',
	templateUrl: './total-tile.html',
	styleUrl: './total-tile.scss'
})
export class TotalTile {
	public readonly label = input.required<string>();
	public readonly count = input.required<number>();
	public readonly previousCount = input.required<number>();
	public readonly isEstimate = input.required<boolean>();
	public readonly isPreviousEstimate = input.required<boolean>();
	public readonly days = input.required<AnalyticsPeriod>();

	protected readonly formattedCount = computed(() =>
		formatCount(this.count())
	);
	protected readonly change = computed(() =>
		describeChange(
			this.count(),
			this.previousCount(),
			this.isPreviousEstimate(),
			this.days()
		)
	);
}
