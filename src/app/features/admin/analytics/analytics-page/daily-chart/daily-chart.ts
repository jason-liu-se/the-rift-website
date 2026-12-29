import {
	Component,
	ElementRef,
	afterNextRender,
	computed,
	inject,
	input,
	signal
} from '@angular/core';
import {
	CategoryScale,
	ChartConfiguration,
	Legend,
	LineController,
	LineElement,
	LinearScale,
	PointElement,
	Tooltip
} from 'chart.js';
import { BaseChartDirective, provideCharts } from 'ng2-charts';
import { SiteAnalytics } from 'src/app/core/api/api-responses';
import { AnalyticsMeasure, MEASURE_LABELS } from '../../analytics-breakdowns';
import { formatCount, formatDay } from '../../analytics-format';

/** The colours and font the canvas can't take from the stylesheet itself. */
interface ChartTheme {
	visits: string;
	pageViews: string;
	text: string;
	grid: string;
	surface: string;
	fontFamily: string;
}

/** Visits and page views by day, as a line chart and as a table. */
@Component({
	selector: 'app-daily-chart',
	templateUrl: './daily-chart.html',
	styleUrl: './daily-chart.scss',
	imports: [BaseChartDirective],
	providers: [
		// Only what a line chart needs, not all of Chart.js.
		provideCharts({
			registerables: [
				CategoryScale,
				Legend,
				LineController,
				LineElement,
				LinearScale,
				PointElement,
				Tooltip
			]
		})
	]
})
export class DailyChart {
	private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

	public readonly daily = input.required<SiteAnalytics['daily']>();

	private readonly theme = signal<ChartTheme | undefined>(undefined);

	protected readonly measureLabels = MEASURE_LABELS;
	protected readonly days = computed(() =>
		this.daily().map(({ date, visits, pageViews }) => ({
			date,
			label: formatDay(date),
			visits: formatCount(visits),
			pageViews: formatCount(pageViews)
		}))
	);
	/** Undefined until the stylesheet's colours can be read. */
	protected readonly chart = computed(() => {
		const theme = this.theme();
		return theme && toChart(this.daily(), theme);
	});

	constructor() {
		afterNextRender(() =>
			this.theme.set(readTheme(this.host.nativeElement))
		);
	}
}

function readTheme(host: HTMLElement): ChartTheme {
	const styles = getComputedStyle(host);
	const colour = (name: string) =>
		styles.getPropertyValue(`--chart-${name}`).trim();
	return {
		visits: colour('visits'),
		pageViews: colour('page-views'),
		text: colour('text'),
		grid: colour('grid'),
		surface: colour('surface'),
		fontFamily: styles.fontFamily
	};
}

function toChart(
	daily: SiteAnalytics['daily'],
	theme: ChartTheme
): Pick<ChartConfiguration<'line', number[], string>, 'data' | 'options'> {
	const toLine = (measure: AnalyticsMeasure) => ({
		label: MEASURE_LABELS[measure],
		data: daily.map((day) => day[measure]),
		borderColor: theme[measure],
		backgroundColor: theme[measure],
		borderWidth: 2,
		pointRadius: 0,
		pointHoverRadius: 5,
		pointHoverBorderWidth: 2,
		pointHoverBorderColor: theme.surface
	});
	const font = { family: theme.fontFamily, size: 14 };
	const ticks = { color: theme.text, font };

	return {
		data: {
			labels: daily.map(({ date }) => formatDay(date)),
			datasets: [toLine('pageViews'), toLine('visits')]
		},
		options: {
			animation: false,
			maintainAspectRatio: false,
			// Anywhere over a day shows both of its counts.
			interaction: { mode: 'index', intersect: false },
			scales: {
				x: {
					grid: { display: false },
					ticks: { ...ticks, maxRotation: 0, autoSkipPadding: 24 }
				},
				y: {
					beginAtZero: true,
					border: { display: false },
					grid: { color: theme.grid },
					ticks: { ...ticks, precision: 0, maxTicksLimit: 6 }
				}
			},
			plugins: {
				legend: {
					align: 'start',
					// Hiding a line on click would only work with a mouse.
					onClick: () => undefined,
					labels: {
						color: theme.text,
						font,
						boxWidth: 16,
						boxHeight: 2
					}
				},
				tooltip: { titleFont: font, bodyFont: font }
			}
		}
	};
}
