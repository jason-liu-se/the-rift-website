import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CardSelection } from 'src/app/shared/ui/card-selection-section/card-selection';
import { RouterLink } from '@angular/router';
import { OptimizedImage } from 'src/app/shared/ui/optimized-image/optimized-image';

@Component({
	selector: 'app-card-selection-section',
	templateUrl: './card-selection-section.html',
	styleUrls: ['./card-selection-section.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [RouterLink, OptimizedImage]
})
export class CardSelectionSection {
	@Input({ required: true })
	public items!: CardSelection[];

	@Input() public alwaysShowDesc = false;
}
