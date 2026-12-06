import { Component, OnInit, Input } from '@angular/core';
import { IMAGE_WIDTHS } from 'src/app/core/config/images';
import { OptimizedImage } from 'src/app/shared/ui/optimized-image/optimized-image';

@Component({
	selector: 'app-caption-card',
	templateUrl: './caption-card.html',
	styleUrls: ['./caption-card.scss'],
	imports: [OptimizedImage]
})
export class CaptionCard implements OnInit {
	@Input({ required: true }) public src!: string;
	@Input() public alt = '';
	@Input() public caption = '';
	@Input() public captionVisibility!: string; // visible, hidden, hover. Default = visible

	public visibilityType!: string;

	/**
	 * Thumbnails needn't be sharp (the slideshow shows the original), so every
	 * screen loads this one width: it covers a desktop tile at 1x, and is soft
	 * on denser screens by design.
	 */
	protected readonly imageWidth = IMAGE_WIDTHS.tablet;

	ngOnInit(): void {
		switch (this.captionVisibility) {
			case 'hidden':
				this.visibilityType = 'hidden';
				break;
			case 'hover':
				this.visibilityType = 'hover';
				break;
			default:
				this.visibilityType = 'visible';
		}
	}
}
