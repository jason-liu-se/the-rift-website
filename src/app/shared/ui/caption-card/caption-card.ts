import { Component, OnInit, Input } from '@angular/core';
import { IMAGE_WIDTHS } from 'src/app/core/config/images';
import {
	FixedImageWidths,
	OptimizedImage
} from 'src/app/shared/ui/optimized-image/optimized-image';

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
	 * Thumbnails needn't be sharp (the slideshow shows the original), so screen
	 * density is ignored: soft on dense screens by design.
	 */
	protected readonly imageWidths: FixedImageWidths = {
		desktop: IMAGE_WIDTHS.tablet,
		tablet: IMAGE_WIDTHS.tablet,
		mobile: IMAGE_WIDTHS.tablet
	};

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
