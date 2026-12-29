import { Component, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { MatIconButton } from '@angular/material/button';
import {
	MatButtonToggle,
	MatButtonToggleGroup
} from '@angular/material/button-toggle';
import { MatIcon } from '@angular/material/icon';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatTooltip } from '@angular/material/tooltip';
import { ActivatedRoute, Router } from '@angular/router';
import {
	EMPTY,
	Observable,
	Subject,
	catchError,
	finalize,
	map,
	merge,
	switchMap,
	tap
} from 'rxjs';
import { SiteAnalytics } from 'src/app/core/api/api-responses';
import { FallbackPanel } from 'src/app/shared/ui/fallback-panel/fallback-panel';
import { LoadState } from 'src/app/shared/utils/load-state';
import { AnalyticsApi } from '../analytics-api';
import { ANALYTICS_BREAKDOWNS, MEASURE_LABELS } from '../analytics-breakdowns';
import {
	ANALYTICS_PERIODS,
	AnalyticsPeriod,
	toAnalyticsPeriod
} from '../analytics-periods';
import { ANALYTICS_TOOL } from '../analytics-tool';
import { ToolHeader } from '../../tool-header/tool-header';
import { BreakdownCard } from './breakdown-card/breakdown-card';
import { DailyChart } from './daily-chart/daily-chart';
import { TotalTile } from './total-tile/total-tile';

/** The site's visitor analytics, at /admin/analytics?days=<period>. */
@Component({
	selector: 'app-analytics-page',
	templateUrl: './analytics-page.html',
	styleUrl: './analytics-page.scss',
	imports: [
		BreakdownCard,
		DailyChart,
		FallbackPanel,
		MatButtonToggle,
		MatButtonToggleGroup,
		MatIcon,
		MatIconButton,
		MatProgressBar,
		MatTooltip,
		ToolHeader,
		TotalTile
	]
})
export class AnalyticsPage {
	private readonly analyticsApi = inject(AnalyticsApi);
	private readonly route = inject(ActivatedRoute);
	private readonly router = inject(Router);

	/** From the URL. */
	public readonly days = input(toAnalyticsPeriod(undefined), {
		transform: toAnalyticsPeriod
	});

	/** With its own period, which differs from `days` while another loads. */
	protected readonly loaded = signal<
		{ days: AnalyticsPeriod; analytics: SiteAnalytics } | undefined
	>(undefined);
	protected readonly isLoading = signal(false);
	protected readonly loadState = new LoadState(() => this.reload());
	private readonly reloads = new Subject<void>();

	protected readonly tool = ANALYTICS_TOOL;
	protected readonly periods = ANALYTICS_PERIODS;
	protected readonly measureLabels = MEASURE_LABELS;
	protected readonly breakdowns = computed(() => {
		const analytics = this.loaded()?.analytics;
		return analytics
			? ANALYTICS_BREAKDOWNS.map(({ heading, measure, toRows }) => ({
					heading,
					measure,
					rows: toRows(analytics)
				}))
			: [];
	});

	constructor() {
		merge(
			toObservable(this.days),
			this.reloads.pipe(map(() => this.days()))
		)
			.pipe(
				switchMap((days) => this.load(days)),
				takeUntilDestroyed()
			)
			.subscribe();
	}

	protected reload(): void {
		this.reloads.next();
	}

	protected choosePeriod(days: AnalyticsPeriod): void {
		void this.router.navigate([], {
			relativeTo: this.route,
			queryParams: { days },
			replaceUrl: true
		});
	}

	private load(days: AnalyticsPeriod): Observable<SiteAnalytics> {
		this.loadState.start();
		this.isLoading.set(true);
		return this.analyticsApi.fetchAnalytics(days).pipe(
			tap((analytics) => {
				this.loaded.set({ days, analytics });
				this.loadState.succeed();
			}),
			catchError(() => {
				this.loadState.fail();
				return EMPTY;
			}),
			finalize(() => this.isLoading.set(false))
		);
	}
}
