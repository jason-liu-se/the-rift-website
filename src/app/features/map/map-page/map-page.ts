import {
	Component,
	inject,
	signal,
	ChangeDetectionStrategy
} from '@angular/core';
import { MapSeason } from 'src/app/core/api/api-responses';
import { CardSelection } from 'src/app/shared/ui/card-selection-section/card-selection';
import { MapsApi } from 'src/app/features/map/maps-api';
import { EditButton } from '../../../shared/ui/edit-button/edit-button';
import { BackgroundImageCard } from '../../../shared/ui/background-image-card/background-image-card';
import { CardSelectionSection } from '../../../shared/ui/card-selection-section/card-selection-section';
import { SectionCard } from '../../../shared/ui/section-card/section-card';
import { FallbackPanel } from '../../../shared/ui/fallback-panel/fallback-panel';
import { LoadState } from '../../../shared/utils/load-state';
import { MAP_VIEWER_PATH } from 'src/app/core/config/site-paths';

interface ISeasonCards {
	id: string;
	title: string;
	cards: CardSelection[];
}

/** Camera mode at the end of every BlueMap URL fragment. */
const BLUEMAP_CAMERA_MODE = 'perspective';

/**
 * One card per dimension, opening the map viewer with the same fragment
 * BlueMap uses (`#s6_overworld:0:0:0:1500:0:0:0:0:perspective`).
 */
function toSeasonCards({
	id,
	season,
	dimensions = []
}: MapSeason): ISeasonCards {
	return {
		id,
		title: `Season ${season}`,
		cards: dimensions.map(({ name, imageUrl, worldId, perspective }) => ({
			imageUrl,
			routerLink: MAP_VIEWER_PATH,
			fragment: `${worldId}${perspective}${BLUEMAP_CAMERA_MODE}`,
			title: name
		}))
	};
}

@Component({
	selector: 'app-page-map',
	templateUrl: './map-page.html',
	styleUrls: ['./map-page.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [
		BackgroundImageCard,
		CardSelectionSection,
		EditButton,
		SectionCard,
		FallbackPanel
	]
})
export class MapPage {
	private mapsApi = inject(MapsApi);

	public readonly seasons = signal<ISeasonCards[]>([]);
	protected readonly loadState = new LoadState(() => this.loadSeasons());

	constructor() {
		this.loadSeasons();
	}

	public loadSeasons(): void {
		this.loadState.start();
		this.mapsApi.getMapSeasons().subscribe({
			next: (seasons) => {
				this.seasons.set(seasons.map(toSeasonCards));
				this.loadState.succeed();
			},
			error: () => this.loadState.fail()
		});
	}
}
